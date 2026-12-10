/**
 * Review history helpers (DESIGN.md §8.3 / §12 step 4).
 * RR search summaries + lazy gpspings routes with in-memory cache.
 * Search windows longer than 32 days are split (RR API limit).
 */

import * as store from "./store.js";
import * as trimble from "./trimble.js";
import { acquire } from "./limiter.js";
import { fetchRrPingsWithFallback } from "./bridge.js";
import { routePathHasGeometry } from "./planned-route.js";
import { flattenRouteCoords, bearingDegrees } from "../public/js/map.js";
import {
  rrExternalId,
  rrTripId,
  rrStatus,
  combineRrTimestamp,
  deriveOffRoute,
  fetchTmGpsPingsForBreadcrumbs,
  pingsToPointGeoJson,
} from "./join.js";

export const RR_MAX_RANGE_DAYS = 32;

/** Review history only — active trips belong on Execute. */
export function filterReviewListTrips(trips, { status } = {}) {
  let out = Array.isArray(trips) ? trips : [];
  if (status) {
    const want = String(status);
    out = out.filter((t) => String(t.status) === want);
  }
  return out.filter((t) => String(t.status) !== "InProgress");
}

/** @type {Map<string, { at: number, geojson: object, pingCount: number, source?: string, error?: string }>} */
const routeCache = new Map();
const ROUTE_CACHE_TTL_MS = 10 * 60_000;

function pick(obj, ...keys) {
  if (!obj) return undefined;
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && obj[k] !== "") return obj[k];
  }
  return undefined;
}

/** YYYY-MM-DD for RR search bodies. */
export function toRrDate(value) {
  if (!value) return null;
  const s = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const ms = Date.parse(s);
  if (!Number.isFinite(ms)) return null;
  return new Date(ms).toISOString().slice(0, 10);
}

export function defaultReviewWindow(days = 7) {
  const end = new Date();
  const start = new Date(end.getTime() - days * 24 * 60 * 60_000);
  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
}

/**
 * Split [start, end] inclusive YYYY-MM-DD into chunks of at most maxDays.
 */
export function splitDateRange(startDate, endDate, maxDays = RR_MAX_RANGE_DAYS) {
  const start = toRrDate(startDate);
  const end = toRrDate(endDate);
  if (!start || !end) throw Object.assign(new Error("startDate and endDate required"), { status: 400 });
  const startMs = Date.parse(`${start}T00:00:00Z`);
  const endMs = Date.parse(`${end}T00:00:00Z`);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs < startMs) {
    throw Object.assign(new Error("Invalid date range"), { status: 400 });
  }
  const maxSpanMs = Math.max(1, maxDays) * 24 * 60 * 60_000;
  const windows = [];
  let cursor = startMs;
  while (cursor <= endMs) {
    const winEnd = Math.min(cursor + maxSpanMs - 24 * 60 * 60_000, endMs);
    windows.push({
      startDate: new Date(cursor).toISOString().slice(0, 10),
      endDate: new Date(winEnd).toISOString().slice(0, 10),
    });
    cursor = winEnd + 24 * 60 * 60_000;
  }
  return windows;
}

/**
 * Parse embedded "43.017338N,74.802796W" style coords from RR origin addresses.
 */
export function parseEmbeddedCoords(address) {
  if (!address) return null;
  const m = String(address).match(
    /(\d+(?:\.\d+)?)\s*([NS])\s*,\s*(\d+(?:\.\d+)?)\s*([EW])/i
  );
  if (!m) return null;
  let lat = Number(m[1]);
  let lon = Number(m[3]);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (m[2].toUpperCase() === "S") lat = -lat;
  if (m[4].toUpperCase() === "W") lon = -lon;
  return { lat, lon };
}

function originLabel(origin) {
  if (!origin) return null;
  return (
    pick(origin, "originSiteName", "originAddress", "OriginSiteName", "OriginAddress") || null
  );
}

function destinationLabel(destination) {
  if (!destination) return null;
  return (
    pick(
      destination,
      "destinationSiteName",
      "destinationAddress",
      "DestinationSiteName",
      "DestinationAddress"
    ) || null
  );
}

function originCoords(origin) {
  if (!origin) return null;
  const lat = Number(pick(origin, "lat", "latitude", "Lat", "Latitude"));
  const lon = Number(pick(origin, "lon", "longitude", "Lon", "Longitude"));
  if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon };
  return parseEmbeddedCoords(pick(origin, "originAddress", "OriginAddress"));
}

function destinationCoords(destination) {
  if (!destination) return null;
  const lat = Number(pick(destination, "lat", "latitude", "Lat", "Latitude"));
  const lon = Number(pick(destination, "lon", "longitude", "Lon", "Longitude"));
  if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon };
  return parseEmbeddedCoords(
    pick(destination, "destinationAddress", "DestinationAddress")
  );
}

function straightLineFeature(id, origin, destination) {
  const o = originCoords(origin);
  const d = destinationCoords(destination);
  if (o && d) {
    return {
      type: "Feature",
      properties: { tripId: id, kind: "placeholder", loaded: false },
      geometry: {
        type: "LineString",
        coordinates: [
          [o.lon, o.lat],
          [d.lon, d.lat],
        ],
      },
    };
  }
  // Dest addresses often lack embedded coords — still pin the origin until gpspings load.
  if (o) {
    return {
      type: "Feature",
      properties: { tripId: id, kind: "placeholder", loaded: false },
      geometry: {
        type: "Point",
        coordinates: [o.lon, o.lat],
      },
    };
  }
  return null;
}

/**
 * Match RR externalTripId to a live PER local trip (`data/per.json` only).
 * Cleared/deleted trips are not indexed — Review falls through to TM / RR for those RR rows.
 */
export function findLocalTripByExternalId(externalTripId) {
  if (externalTripId == null || externalTripId === "") return null;
  const ext = String(externalTripId);
  for (const trip of store.listTrips()) {
    if (trip.name === ext || trip.tmsTripId === ext) return trip;
  }
  return null;
}

/** Persisted Plan / Execute planned path → Review map GeoJSON. */
export function plannedPathToReviewGeoJson(routePath, { tripId, kind = "planned" } = {}) {
  const coords = flattenRouteCoords(routePath);
  if (!coords.length) {
    return { type: "FeatureCollection", features: [] };
  }
  if (coords.length < 2) {
    return {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { tripId, kind, loaded: true, pingCount: 0, source: "local-planned" },
          geometry: { type: "Point", coordinates: coords[0] },
        },
      ],
    };
  }
  return {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { tripId, kind, loaded: true, pingCount: 0, source: "local-planned" },
        geometry: { type: "LineString", coordinates: coords },
      },
    ],
  };
}

function stampReviewPingHeadings(features) {
  for (let i = 0; i < features.length; i++) {
    const f = features[i];
    const props = f.properties || {};
    let heading = Number(props.heading);
    if (!Number.isFinite(heading)) {
      const cur = f.geometry?.coordinates;
      const next = features[i + 1]?.geometry?.coordinates;
      const prev = features[i - 1]?.geometry?.coordinates;
      if (cur && next) {
        heading = bearingDegrees(cur[0], cur[1], next[0], next[1]);
      } else if (cur && prev) {
        heading = bearingDegrees(prev[0], prev[1], cur[0], cur[1]);
      }
    }
    if (Number.isFinite(heading)) {
      props.heading = String(heading);
    }
    f.properties = props;
  }
}

/** One Point feature per GPS ping (Review map chevrons), with heading when available. */
export function pingsToReviewGeoJson(pings, { tripId, kind = "actual", source = "rr" } = {}) {
  const raw = pingsToPointGeoJson(pings, { tripId, dedupeCollocated: false });
  const pingCount = raw.features.length;
  const routeKind = pingCount < 2 ? "partial" : kind;
  const features = raw.features.map((f) => {
    const props = { ...(f.properties || {}) };
    delete props.isLatest;
    delete props.historyFade;
    delete props.kind;
    return {
      ...f,
      properties: {
        ...props,
        tripId: tripId != null ? String(tripId) : props.tripId,
        kind: routeKind,
        loaded: true,
        pingCount,
        source,
      },
    };
  });
  stampReviewPingHeadings(features);
  return { type: "FeatureCollection", features };
}

/** @deprecated Prefer {@link pingsToReviewGeoJson}; kept for older imports. */
export function pingsToLineGeoJson(pings, options) {
  return pingsToReviewGeoJson(pings, options);
}

export function normalizeReviewTrip(rrTrip) {
  const id = rrTripId(rrTrip);
  const externalTripId = rrExternalId(rrTrip);
  const origin = rrTrip?.origin || rrTrip?.Origin || null;
  const destination = rrTrip?.destination || rrTrip?.Destination || null;
  const oCoords = originCoords(origin);
  const dCoords = destinationCoords(destination);
  const placeholder = straightLineFeature(id, origin, destination);
  const routingEvents = Number(
    pick(rrTrip, "numberOfRoutingEvents", "NumberOfRoutingEvents") ?? 0
  );
  const safetyEvents = Number(
    pick(rrTrip, "numberOfSafetyEvents", "NumberOfSafetyEvents") ?? 0
  );
  return {
    id: id != null ? String(id) : null,
    externalTripId: externalTripId != null ? String(externalTripId) : null,
    vehicleId: pick(rrTrip, "vehicleID", "vehicleId", "VehicleID") || null,
    vehicleName: pick(rrTrip, "vehicleName", "VehicleName") || null,
    driverId: pick(rrTrip, "driverID", "driverId", "DriverID") || null,
    driverName: pick(rrTrip, "driverName", "DriverName") || null,
    status: rrStatus(rrTrip),
    routeSource: pick(rrTrip, "routeSource", "RouteSource") || null,
    plannedDistance: numOrNull(pick(rrTrip, "plannedDistance", "PlannedDistance")),
    actualDistance: numOrNull(pick(rrTrip, "actualDistance", "ActualDistance")),
    distanceDifference: numOrNull(pick(rrTrip, "distanceDifference", "DistanceDifference")),
    plannedDuration: numOrNull(pick(rrTrip, "plannedDuration", "PlannedDuration")),
    actualDuration: numOrNull(pick(rrTrip, "actualDuration", "ActualDuration")),
    timeDifference: numOrNull(pick(rrTrip, "timeDifference", "TimeDifference")),
    oorMiles: numOrNull(pick(rrTrip, "oorDistance", "OorDistance")),
    plannedTollCost: numOrNull(pick(rrTrip, "plannedTollCost", "PlannedTollCost")),
    actualTollCost: numOrNull(pick(rrTrip, "actualTollCost", "ActualTollCost")),
    numberOfRoutingEvents: Number.isFinite(routingEvents) ? routingEvents : 0,
    numberOfSafetyEvents: Number.isFinite(safetyEvents) ? safetyEvents : 0,
    hasEvents: routingEvents > 0 || safetyEvents > 0,
    numberOfStops: numOrNull(pick(rrTrip, "numberOfStops", "NumberOfStops")),
    startTime: pick(rrTrip, "startTime", "StartTime") || null,
    endTime: pick(rrTrip, "endTime", "EndTime") || null,
    origin: {
      label: originLabel(origin),
      address: pick(origin, "originAddress", "OriginAddress") || null,
      lat: oCoords?.lat ?? null,
      lon: oCoords?.lon ?? null,
    },
    destination: {
      label: destinationLabel(destination),
      address: pick(destination, "destinationAddress", "DestinationAddress") || null,
      lat: dCoords?.lat ?? null,
      lon: dCoords?.lon ?? null,
    },
    placeholderPath: placeholder,
    routeLoaded: false,
  };
}

function numOrNull(v) {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/**
 * Paginate one RR search window.
 * Live account currently returns results on page 0 (0-based). Older notes and
 * docs samples disagree (KnownIssues #8 / #14) — try startPage, then fall back.
 */
async function searchWindow(
  window,
  { hasEvents, vehicleIds, maxPages = 20, startPage = 0 } = {}
) {
  const trips = [];
  let pageNumber = startPage;
  let totalPages = 1;
  let totalTrips = null;
  let usedStart = startPage;
  let softError = null;

  for (let i = 0; i < maxPages; i++) {
    await acquire("search");
    const body = {
      startDate: window.startDate,
      endDate: window.endDate,
      pageNumber,
    };
    if (hasEvents === true || hasEvents === false) body.hasEvents = hasEvents;
    if (Array.isArray(vehicleIds) && vehicleIds.length) body.vehicleIds = vehicleIds;

    const resp = await trimble.rrSearch(body);
    const msg = String(resp?.responseMessage || "");
    if (/error fetching trips from database/i.test(msg)) {
      if (pageNumber === startPage && startPage === 0) {
        // Fall back to 1-based paging (historical KnownIssues #8 path).
        pageNumber = 1;
        usedStart = 1;
        softError = msg;
        continue;
      }
      softError = msg;
      break;
    }
    const page = Array.isArray(resp?.results)
      ? resp.results
      : Array.isArray(resp)
        ? resp
        : [];
    trips.push(...page);
    const reportedPages = Number(resp?.totalPages);
    // When 0-based, totalPages is count of pages; last index is totalPages-1.
    totalPages = Number.isFinite(reportedPages) ? reportedPages : 1;
    if (resp?.totalTrips != null) totalTrips = Number(resp.totalTrips);

    const next = pageNumber + 1;
    // Stop when next page index is past the last page.
    if (usedStart === 0) {
      if (next >= totalPages) break;
    } else if (pageNumber >= totalPages) {
      break;
    }
    if (!page.length && i > 0) break;
    pageNumber = next;
  }
  return { trips, totalPages, totalTrips, startPage: usedStart, softError };
}

/**
 * Search RR across a date range (split into ≤32-day windows), normalize, filter.
 */
export async function searchReviewTrips({
  startDate,
  endDate,
  status,
  vehicle,
  hasEvents,
  maxPagesPerWindow = 20,
} = {}) {
  const defaults = defaultReviewWindow(7);
  const start = toRrDate(startDate) || defaults.startDate;
  const end = toRrDate(endDate) || defaults.endDate;
  const windows = splitDateRange(start, end);

  const eventsFlag =
    hasEvents === true || hasEvents === "true" || hasEvents === "1"
      ? true
      : hasEvents === false || hasEvents === "false" || hasEvents === "0"
        ? false
        : undefined;

  const vehicleIds =
    vehicle && /^\d+$/.test(String(vehicle).trim())
      ? [String(vehicle).trim()]
      : undefined;

  const raw = [];
  const windowMeta = [];
  for (const win of windows) {
    const result = await searchWindow(win, {
      hasEvents: eventsFlag,
      vehicleIds,
      maxPages: maxPagesPerWindow,
    });
    windowMeta.push({
      ...win,
      count: result.trips.length,
      totalTrips: result.totalTrips,
      startPage: result.startPage,
      softError: result.softError || null,
    });
    raw.push(...result.trips);
  }

  // Dedupe by copilot trip id (overlapping window edges / re-search).
  const byId = new Map();
  for (const t of raw) {
    const id = rrTripId(t);
    if (!id) continue;
    const key = String(id);
    if (!byId.has(key)) byId.set(key, t);
  }

  let trips = filterReviewListTrips([...byId.values()].map(normalizeReviewTrip), {
    status,
  });

  if (vehicle && !vehicleIds) {
    const q = String(vehicle).toLowerCase();
    trips = trips.filter((t) => {
      const hay = [t.vehicleName, t.vehicleId, t.driverName, t.driverId, t.externalTripId]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  trips.sort((a, b) => {
    const ta = Date.parse(a.startTime || 0) || 0;
    const tb = Date.parse(b.startTime || 0) || 0;
    return tb - ta;
  });

  return {
    trips,
    window: { startDate: start, endDate: end },
    windows: windowMeta,
    total: trips.length,
  };
}

function cacheKey(copilotTripId, externalTripId) {
  return `c:${copilotTripId || ""}|e:${externalTripId || ""}`;
}

export function getCachedRoute(copilotTripId, externalTripId) {
  const key = cacheKey(copilotTripId, externalTripId);
  const hit = routeCache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > ROUTE_CACHE_TTL_MS) {
    routeCache.delete(key);
    return null;
  }
  return hit;
}

function routeResultFromEntry(entry, { cached = false } = {}) {
  return {
    geojson: entry.geojson,
    pingCount: entry.pingCount ?? 0,
    source: entry.source || null,
    cached,
    error: entry.error || null,
  };
}

function putRouteCache(copilotTripId, externalTripId, entry) {
  routeCache.set(cacheKey(copilotTripId, externalTripId), {
    at: Date.now(),
    ...entry,
  });
}

/**
 * Overview lines only: optional local-planned cache hit → live local `plannedRoutePath` (no TM / RR).
 * @returns {{ mapKey: string, tripId: string, result: object } | null}
 */
export function resolveReviewOverviewLine({
  copilotTripId,
  externalTripId,
  force = false,
} = {}) {
  const mapKey = copilotTripId || externalTripId;
  if (!mapKey) return null;
  const mapKeyStr = String(mapKey);

  if (!force) {
    const cached = getCachedRoute(copilotTripId, externalTripId);
    if (cached?.source === "local-planned") {
      return {
        mapKey: mapKeyStr,
        tripId: mapKeyStr,
        ...routeResultFromEntry(cached, { cached: true }),
      };
    }
  }

  const local = findLocalTripByExternalId(externalTripId);
  if (local && routePathHasGeometry(local.plannedRoutePath)) {
    const geojson = plannedPathToReviewGeoJson(local.plannedRoutePath, {
      tripId: mapKeyStr,
      kind: "planned",
    });
    const entry = {
      geojson,
      pingCount: 0,
      source: "local-planned",
      error: null,
    };
    putRouteCache(copilotTripId, externalTripId, entry);
    return {
      mapKey: mapKeyStr,
      tripId: mapKeyStr,
      ...routeResultFromEntry(entry, { cached: false }),
    };
  }

  return null;
}

/**
 * Resolve Review route geometry: in-memory cache → local planned snapshot → TM GPS → RR gpspings.
 */
export async function loadReviewRoute({ copilotTripId, externalTripId, force = false } = {}) {
  if (!copilotTripId && !externalTripId) {
    throw Object.assign(new Error("copilotTripId or externalTripId required"), { status: 400 });
  }
  if (!force) {
    const cached = getCachedRoute(copilotTripId, externalTripId);
    if (cached) {
      return routeResultFromEntry(cached, { cached: true });
    }
  }

  const tripId = String(copilotTripId || externalTripId);
  const local = findLocalTripByExternalId(externalTripId);

  if (local && routePathHasGeometry(local.plannedRoutePath)) {
    const geojson = plannedPathToReviewGeoJson(local.plannedRoutePath, { tripId, kind: "planned" });
    const entry = {
      geojson,
      pingCount: 0,
      source: "local-planned",
      error: null,
    };
    putRouteCache(copilotTripId, externalTripId, entry);
    return routeResultFromEntry(entry, { cached: false });
  }

  const alkTripId = local?.alkTripId || null;
  const tmsTripId = local?.tmsTripId || local?.name || externalTripId || null;
  if (alkTripId || tmsTripId) {
    try {
      const tm = await fetchTmGpsPingsForBreadcrumbs({
        alkTripId,
        tmsTripId,
        getGpsCoords: trimble.getGpsCoords,
        getGpsCoordsByTmsTripId: trimble.getGpsCoordsByTmsTripId,
      });
      const pings = tm.pings || [];
      if (pings.length) {
        const geojson = pingsToLineGeoJson(pings, {
          tripId,
          kind: "actual",
          source: "tm",
        });
        const entry = {
          geojson,
          pingCount: pings.length,
          source: "tm",
          error: null,
        };
        putRouteCache(copilotTripId, externalTripId, entry);
        return routeResultFromEntry(entry, { cached: false });
      }
    } catch (err) {
      console.warn("[review] TM gps coords failed for", tripId, err?.message || err);
    }
  }

  try {
    const fetched = await fetchRrPingsWithFallback({
      copilotTripId: copilotTripId || null,
      externalTripId: externalTripId || null,
    });
    const pings = fetched.pings || [];
    const geojson = pingsToLineGeoJson(pings, {
      tripId,
      kind: "actual",
      source: "rr",
    });
    const entry = {
      geojson,
      pingCount: pings.length,
      source: "rr",
      error: null,
    };
    putRouteCache(copilotTripId, externalTripId, entry);
    return routeResultFromEntry(entry, { cached: false });
  } catch (err) {
    const empty = { type: "FeatureCollection", features: [] };
    const entry = {
      geojson: empty,
      pingCount: 0,
      source: "rr",
      error: err?.message || String(err),
    };
    putRouteCache(copilotTripId, externalTripId, entry);
    return routeResultFromEntry(entry, { cached: false });
  }
}

/**
 * Batch route load for Review map — one client round trip; server respects RR gpspings 1/s.
 * `mode: "lines"` resolves overview shapes only (local planned + planned cache); skips TM / RR.
 */
export async function loadReviewRoutesBatch({ trips, force = false, mode = "full" } = {}) {
  if (!Array.isArray(trips) || !trips.length) {
    throw Object.assign(new Error("trips array required"), { status: 400 });
  }
  const linesOnly = mode === "lines";
  const routes = {};
  const pending = [];

  for (const row of trips) {
    const copilotTripId = row?.copilotTripId != null ? String(row.copilotTripId) : null;
    const externalTripId = row?.externalTripId != null ? String(row.externalTripId) : null;
    const mapKey = copilotTripId || externalTripId;
    if (!mapKey) continue;

    if (!force && !linesOnly) {
      const cached = getCachedRoute(copilotTripId, externalTripId);
      if (cached) {
        routes[mapKey] = { tripId: mapKey, ...routeResultFromEntry(cached, { cached: true }) };
        continue;
      }
    }

    const overview = resolveReviewOverviewLine({ copilotTripId, externalTripId, force });
    if (overview) {
      const { mapKey: key, tripId, ...result } = overview;
      routes[key] = { tripId, ...result };
      continue;
    }

    if (linesOnly) continue;

    const local = findLocalTripByExternalId(externalTripId);
    pending.push({ copilotTripId, externalTripId, mapKey, local });
  }

  if (linesOnly) {
    return {
      routes,
      total: Object.keys(routes).length,
      requested: trips.length,
      mode: "lines",
    };
  }

  await Promise.all(
    pending.map(async (item) => {
      const { copilotTripId, externalTripId, mapKey, local } = item;
      const alkTripId = local?.alkTripId || null;
      const tmsTripId = local?.tmsTripId || local?.name || externalTripId || null;
      if (!alkTripId && !tmsTripId) return;

      try {
        const tm = await fetchTmGpsPingsForBreadcrumbs({
          alkTripId,
          tmsTripId,
          getGpsCoords: trimble.getGpsCoords,
          getGpsCoordsByTmsTripId: trimble.getGpsCoordsByTmsTripId,
        });
        const pings = tm.pings || [];
        if (!pings.length) return;
        const geojson = pingsToLineGeoJson(pings, {
          tripId: mapKey,
          kind: "actual",
          source: "tm",
        });
        const entry = {
          geojson,
          pingCount: pings.length,
          source: "tm",
          error: null,
        };
        putRouteCache(copilotTripId, externalTripId, entry);
        routes[mapKey] = { tripId: mapKey, ...routeResultFromEntry(entry, { cached: false }) };
        item.resolved = true;
      } catch (err) {
        console.warn("[review] batch TM gps failed for", mapKey, err?.message || err);
      }
    })
  );

  const needRr = pending.filter((p) => !p.resolved && !routes[p.mapKey]);
  await Promise.all(
    needRr.map(async (item) => {
      const result = await loadReviewRoute({
        copilotTripId: item.copilotTripId,
        externalTripId: item.externalTripId,
        force,
      });
      routes[item.mapKey] = { tripId: item.mapKey, ...result };
    })
  );

  return {
    routes,
    total: Object.keys(routes).length,
    requested: trips.length,
  };
}

/**
 * Road events for a Review detail panel (off-route / safety mileage cues).
 */
export async function loadReviewEvents({ copilotTripId, externalTripId } = {}) {
  if (!copilotTripId && !externalTripId) {
    throw Object.assign(new Error("copilotTripId or externalTripId required"), { status: 400 });
  }
  await acquire("road_events");
  const body = { pageNumber: 0 };
  if (copilotTripId) {
    body.copilotTripId = String(copilotTripId);
    body.externalTripId = "";
  } else {
    body.externalTripId = String(externalTripId);
    body.copilotTripId = "";
  }
  let resp = await trimble.rrRoadEvents(body);
  if (/error fetching/i.test(String(resp?.responseMessage || ""))) {
    body.pageNumber = 1;
    await acquire("road_events");
    resp = await trimble.rrRoadEvents(body);
  }
  const results = Array.isArray(resp?.results) ? resp.results : Array.isArray(resp) ? resp : [];
  const events = [];
  for (const row of results) {
    const details = row?.eventDetails || row?.EventDetails || [];
    if (Array.isArray(details)) {
      for (const ev of details) {
        events.push({
          eventType: ev.eventType || ev.EventType || null,
          latitude: ev.latitude ?? ev.Latitude ?? null,
          longitude: ev.longitude ?? ev.Longitude ?? null,
          timestamp: combineRrTimestamp(
            ev.timestamp || ev.Timestamp,
            ev.utcOffset || ev.UtcOffset
          ),
          oorMileage: ev.oorMileage ?? ev.OorMileage ?? null,
          speed: ev.speed ?? ev.Speed ?? null,
        });
      }
    }
  }
  events.sort((a, b) => (Date.parse(a.timestamp || 0) || 0) - (Date.parse(b.timestamp || 0) || 0));
  return {
    events,
    offRoute: deriveOffRoute(results),
  };
}

/** Test helper — clear route cache between tests. */
export function clearReviewRouteCache() {
  routeCache.clear();
}
