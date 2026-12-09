/**
 * Pure join / derivation helpers (DESIGN.md §5–§6).
 * Join key: TM trip name === RR externalTripId (case-sensitive string match).
 * Status comes from RR only — TM tripStatus is never shown as Execute status.
 */

import * as store from "./store.js";
import { routePathHasGeometry } from "./planned-route.js";

const COMPASS_TO_DEG = {
  N: 0,
  NNE: 22,
  NE: 45,
  ENE: 67,
  E: 90,
  ESE: 112,
  SE: 135,
  SSE: 157,
  S: 180,
  SSW: 202,
  SW: 225,
  WSW: 247,
  W: 270,
  WNW: 292,
  NW: 315,
  NNW: 337,
};

function pick(obj, ...keys) {
  if (!obj) return undefined;
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && obj[k] !== "") return obj[k];
  }
  return undefined;
}

export function rrExternalId(rrTrip) {
  return pick(rrTrip, "externalTripID", "externalTripId", "ExternalTripID");
}

export function rrTripId(rrTrip) {
  return pick(rrTrip, "tripID", "tripId", "TripID", "parentTripId", "parentTripID");
}

export function rrStatus(rrTrip) {
  return pick(rrTrip, "status", "Status") || null;
}

export function tmJoinName(tmTrip) {
  // Company-trip summaries sometimes omit name but still carry tmsTripId (== join key).
  return pick(tmTrip, "name", "Name", "tmsTripId", "TmsTripId") || "";
}

/**
 * When several RR trips share an externalTripId, take the one with the latest
 * startTime as current; others are modified / child history.
 */
export function pickCurrentRrTrip(rrTrips) {
  const list = Array.isArray(rrTrips) ? rrTrips.filter(Boolean) : [];
  if (!list.length) return { current: null, others: [] };
  const sorted = [...list].sort((a, b) => {
    const ta = Date.parse(pick(a, "startTime", "StartTime") || 0) || 0;
    const tb = Date.parse(pick(b, "startTime", "StartTime") || 0) || 0;
    return tb - ta;
  });
  return { current: sorted[0], others: sorted.slice(1) };
}

/**
 * Index RR trips by externalTripId. Values are arrays (duplicates allowed).
 */
export function indexRrByExternalId(rrTrips) {
  const map = new Map();
  for (const trip of rrTrips || []) {
    const ext = rrExternalId(trip);
    if (ext == null || ext === "") continue;
    const key = String(ext);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(trip);
  }
  return map;
}

/**
 * Off route when the latest Left/Rejoined road event is "Left Route".
 */
export function deriveOffRoute(roadEvents) {
  const events = normalizeRoadEvents(roadEvents);
  let latest = null;
  for (const ev of events) {
    const type = String(ev.eventType || ev.EventType || "").trim();
    if (type !== "Left Route" && type !== "Rejoined Route") continue;
    const at = Date.parse(combineRrTimestamp(ev.timestamp || ev.Timestamp, ev.utcOffset || ev.UtcOffset) || 0) || 0;
    if (!latest || at >= latest.at) {
      latest = { type, at };
    }
  }
  return latest ? latest.type === "Left Route" : false;
}

function normalizeRoadEvents(roadEvents) {
  if (!roadEvents) return [];
  if (Array.isArray(roadEvents)) {
    // May be flat eventDetails or trip wrappers.
    if (roadEvents.length && (roadEvents[0]?.eventType || roadEvents[0]?.EventType)) {
      return roadEvents;
    }
    const flat = [];
    for (const row of roadEvents) {
      const details = row?.eventDetails || row?.EventDetails || [];
      if (Array.isArray(details)) flat.push(...details);
    }
    return flat;
  }
  return normalizeRoadEvents(roadEvents.results || roadEvents.eventDetails || []);
}

/**
 * No signal / stale when newest ping is older than 3 refresh intervals
 * while status is InProgress.
 */
export function deriveStale({ lastPingAt, status, refreshIntervalSec = 300, now = Date.now() } = {}) {
  if (String(status) !== "InProgress") return false;
  if (!lastPingAt) return true;
  const pingMs = typeof lastPingAt === "number" ? lastPingAt : Date.parse(lastPingAt);
  if (!Number.isFinite(pingMs)) return true;
  const thresholdMs = Math.max(1, Number(refreshIntervalSec) || 300) * 3 * 1000;
  return now - pingMs > thresholdMs;
}

/**
 * Combine RR local Timestamp + utcOffset (e.g. -0400) into ISO-8601 with offset.
 */
export function combineRrTimestamp(timestamp, utcOffset) {
  if (!timestamp) return null;
  const raw = String(timestamp).trim();
  // Already has zone.
  if (/[zZ]|[+-]\d{2}:?\d{2}$/.test(raw)) return raw;
  let offset = utcOffset != null ? String(utcOffset).trim() : "";
  if (!offset) return raw; // pass through; TM may still accept
  // Normalize -0400 / +0530 → -04:00 / +05:30
  const m = offset.match(/^([+-])?(\d{2}):?(\d{2})$/);
  if (m) {
    offset = `${m[1] || "+"}${m[2]}:${m[3]}`;
  } else if (/^[+-]\d{2}$/.test(offset)) {
    offset = `${offset}:00`;
  }
  // Timestamp may be "2024-09-30T10:45:08" or with space.
  const local = raw.includes("T") ? raw : raw.replace(" ", "T");
  return `${local}${offset}`;
}

/** Compass string (NE) → degrees, or null if unknown. */
export function compassToDegrees(direction) {
  if (direction == null || direction === "") return null;
  if (typeof direction === "number" && Number.isFinite(direction)) {
    return Math.round(direction);
  }
  const key = String(direction).trim().toUpperCase();
  if (Object.prototype.hasOwnProperty.call(COMPASS_TO_DEG, key)) {
    return COMPASS_TO_DEG[key];
  }
  const asNum = Number(direction);
  return Number.isFinite(asNum) ? Math.round(asNum) : null;
}

/** Format lat/lon to ≥4 and ideally 6 decimal places (string). */
export function formatCoord(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  let s = n.toFixed(6);
  // Trim trailing zeros but keep at least 4 decimals.
  s = s.replace(/(\.\d{4,}?)0+$/, "$1");
  const decimals = (s.split(".")[1] || "").length;
  if (decimals < 4) s = n.toFixed(4);
  return s;
}

/**
 * Convert one RR GPS ping into a TM Update Positions location.
 * Accepts PascalCase or camelCase field names from RR.
 */
export function convertRrPingToTmLocation(ping) {
  const lat = pick(ping, "Latitude", "latitude");
  const lon = pick(ping, "Longitude", "longitude");
  const latStr = formatCoord(lat);
  const lonStr = formatCoord(lon);
  if (latStr == null || lonStr == null) {
    throw new Error("RR ping missing lat/lon");
  }
  const deviceDT = combineRrTimestamp(
    pick(ping, "Timestamp", "timestamp"),
    pick(ping, "utcOffset", "UtcOffset")
  );
  const heading = compassToDegrees(pick(ping, "Direction", "direction", "Heading", "heading"));
  const speedRaw = pick(ping, "Speed", "speed");
  const altitudeRaw = pick(ping, "Altitude", "altitude");
  const location = {
    coords: { lat: latStr, lon: lonStr },
  };
  if (deviceDT) location.deviceDT = deviceDT;
  if (heading != null) location.heading = heading;
  if (speedRaw != null && Number.isFinite(Number(speedRaw))) {
    location.speed = Math.round(Number(speedRaw));
  }
  if (altitudeRaw != null && Number.isFinite(Number(altitudeRaw))) {
    location.altitude = Math.round(Number(altitudeRaw));
  }
  return location;
}

export function pingNumberOf(ping) {
  const n = pick(ping, "PingNumber", "pingNumber");
  const num = Number(n);
  return Number.isFinite(num) ? num : null;
}

/**
 * Normalize TM Get GPS Coords rows into RR-shaped pings for map helpers.
 * TM uses coords.lat/lon strings and deviceDT; output uses latitude/longitude/timestamp.
 */
export function normalizeTmGpsCoordsToPings(tmCoords) {
  const list = Array.isArray(tmCoords) ? tmCoords : [];
  const pings = [];
  for (const row of list) {
    if (!row || typeof row !== "object") continue;
    const coords = row.coords || row.Coords || {};
    const latRaw = pick(coords, "lat", "Lat", "latitude", "Latitude") ?? pick(row, "lat", "Lat");
    const lonRaw = pick(coords, "lon", "Lon", "longitude", "Longitude") ?? pick(row, "lon", "Lon");
    const lat = Number(latRaw);
    const lon = Number(lonRaw);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const deviceDT = pick(row, "deviceDT", "DeviceDT", "timestamp", "Timestamp");
    const headingRaw =
      pick(row, "heading", "Heading") ?? pick(coords, "heading", "Heading");
    const headingNum = Number(headingRaw);
    const compass = pick(row, "Direction", "direction");
    const heading =
      Number.isFinite(headingNum) ? headingNum : compassToDegrees(compass);
    pings.push({
      latitude: lat,
      longitude: lon,
      timestamp: deviceDT || null,
      deviceDT: deviceDT || null,
      heading: heading != null && Number.isFinite(heading) ? heading : null,
      _tmGpsId: pick(row, "id", "Id") ?? null,
    });
  }
  pings.sort((a, b) => {
    const ta = Date.parse(a.timestamp || "") || 0;
    const tb = Date.parse(b.timestamp || "") || 0;
    if (ta !== tb) return ta - tb;
    const ia = Number(a._tmGpsId);
    const ib = Number(b._tmGpsId);
    if (Number.isFinite(ia) && Number.isFinite(ib)) return ia - ib;
    return 0;
  });
  return pings;
}

/**
 * Live Execute breadcrumbs: TM Get GPS Coords (alkTripId, then tmsTripId fallback).
 */
export async function fetchTmGpsPingsForBreadcrumbs({
  alkTripId,
  tmsTripId,
  getGpsCoords,
  getGpsCoordsByTmsTripId,
}) {
  let raw = [];
  let warning = null;
  const id = alkTripId != null && alkTripId !== "" ? String(alkTripId) : null;
  const integratorId = tmsTripId != null && tmsTripId !== "" ? String(tmsTripId) : null;

  if (id && getGpsCoords) {
    try {
      raw = await getGpsCoords(id);
    } catch (err) {
      warning = err?.message || String(err);
    }
  }

  if ((!raw || !raw.length) && integratorId && getGpsCoordsByTmsTripId) {
    try {
      const byName = await getGpsCoordsByTmsTripId(integratorId);
      if (byName?.length) {
        raw = byName;
        warning = null;
      }
    } catch (err) {
      if (!warning) warning = err?.message || String(err);
    }
  }

  const pings = normalizeTmGpsCoordsToPings(raw);
  if (!pings.length && (id || integratorId)) {
    const parts = [];
    if (id) parts.push(`alkTripId=${id}`);
    if (integratorId) parts.push(`tmsTripId=${integratorId}`);
    warning = warning || `No Trip Management GPS coords for ${parts.join(", ")}.`;
  }

  return { pings, warning, coordCount: pings.length };
}

/**
 * Newest ping timestamp for Execute signal (TM-normalized or RR-shaped pings).
 */
export function lastPingAtFromPings(pings) {
  if (!pings?.length) return null;
  const last = pings[pings.length - 1];
  const ts = pick(last, "timestamp", "Timestamp", "deviceDT", "DeviceDT");
  if (!ts) return null;
  const offset = pick(last, "utcOffset", "UtcOffset");
  if (!offset) return String(ts);
  return combineRrTimestamp(ts, offset) || String(ts);
}

/**
 * Execute focus map: one Point feature per GPS ping (not a chord polyline between samples).
 */
const MAP_PING_LOC_PRECISION = 5;

export function pingCapturedAtFromRow(p) {
  return (
    pick(p, "deviceDT", "DeviceDT", "timestamp", "Timestamp") ??
    null
  );
}

export function pingsToPointGeoJson(pings, { tripId, dedupeCollocated = true } = {}) {
  const features = [];
  const collocatedIndex = dedupeCollocated ? new Map() : null;
  for (const p of pings || []) {
    const nested = p.coords || p.Coords;
    const lat = Number(
      p.Latitude ?? p.latitude ?? nested?.lat ?? nested?.Lat
    );
    const lon = Number(
      p.Longitude ?? p.longitude ?? nested?.lon ?? nested?.Lon
    );
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const pingNumber = pick(p, "PingNumber", "pingNumber");
    const capturedAt = pingCapturedAtFromRow(p);
    const headingRaw = pick(p, "heading", "Heading", "direction", "Direction");
    const headingNum = Number(headingRaw);
    const heading =
      Number.isFinite(headingNum) ? headingNum : compassToDegrees(headingRaw);
    const feature = {
      type: "Feature",
      properties: {
        ...(tripId != null && tripId !== "" ? { tripId: String(tripId) } : {}),
        ...(pingNumber != null ? { pingNumber } : {}),
        latitude: String(lat),
        longitude: String(lon),
        ...(capturedAt != null && capturedAt !== ""
          ? { capturedAt: String(capturedAt) }
          : {}),
        ...(heading != null && Number.isFinite(heading)
          ? { heading: String(heading) }
          : {}),
        kind: "gps-ping",
      },
      geometry: { type: "Point", coordinates: [lon, lat] },
    };
    if (collocatedIndex) {
      const key = `${lon.toFixed(MAP_PING_LOC_PRECISION)}|${lat.toFixed(MAP_PING_LOC_PRECISION)}`;
      if (collocatedIndex.has(key)) {
        features[collocatedIndex.get(key)] = feature;
      } else {
        collocatedIndex.set(key, features.length);
        features.push(feature);
      }
    } else {
      features.push(feature);
    }
  }
  const last = features.length - 1;
  for (let i = 0; i < features.length; i++) {
    const props = features[i].properties;
    if (i === last) {
      props.isLatest = 1;
      continue;
    }
    props.isLatest = 0;
    props.historyFade = i / Math.max(1, last);
  }
  return { type: "FeatureCollection", features };
}

/** Map-visible ping markers (collocated TM rows collapse to one dot). */
export function mapVisiblePingCount(pings, options = {}) {
  return pingsToPointGeoJson(pings, options).features.length;
}

/**
 * Execute list/focus signal: Trip Management Get GPS Coords only (never RR cache).
 */
export async function fetchExecuteSignalLastPingAt({
  alkTripId,
  tmsTripId,
  getGpsCoords,
  getGpsCoordsByTmsTripId,
} = {}) {
  const { pings } = await fetchTmGpsPingsForBreadcrumbs({
    alkTripId,
    tmsTripId,
    getGpsCoords,
    getGpsCoordsByTmsTripId,
  });
  return lastPingAtFromPings(pings);
}

/**
 * Build the joined trip view model the UI receives (DESIGN.md §5).
 * TM status is intentionally omitted from `status`.
 */
export function buildJoinedTripView({
  tmTrip,
  localTrip,
  rrTrip,
  rrSiblings = [],
  offRoute = false,
  lastPingAt = null,
  refreshIntervalSec = 300,
  plannedPath = null,
  actualPath = null,
  now = Date.now(),
} = {}) {
  const name = tmJoinName(tmTrip) || localTrip?.name || rrExternalId(rrTrip) || "";
  const alkTripId = pick(tmTrip, "alkTripId", "AlkTripId") ?? localTrip?.alkTripId ?? null;
  const assetId =
    pick(tmTrip, "tspDriverId", "TspDriverId") ||
    localTrip?.assetId ||
    pick(rrTrip, "vehicleName", "vehicleID", "vehicleId") ||
    null;

  const stops = normalizeTmStops(tmTrip?.stops || tmTrip?.Stops);
  const origin = resolveOrigin(stops, tmTrip, localTrip);
  const destination = stops.length ? stops[stops.length - 1] : null;
  const { eta, remainingMinutes } = computeEtaFromTmStops(stops, now);

  const status = rrTrip ? rrStatus(rrTrip) || "Awaiting CoPilot" : "Awaiting CoPilot";
  const oorMiles = rrTrip
    ? Number(pick(rrTrip, "oorDistance", "OorDistance") ?? 0)
    : null;
  const stale = deriveStale({ lastPingAt, status, refreshIntervalSec, now });

  return {
    id: alkTripId != null ? String(alkTripId) : null,
    name,
    assetId,
    origin,
    destination,
    stops,
    status,
    offRoute: Boolean(offRoute),
    oorMiles,
    eta,
    remainingMinutes,
    plannedPath,
    actualPath,
    lastPingAt,
    stale,
    rr: rrTrip
      ? {
          copilotTripId: rrTripId(rrTrip),
          externalTripId: rrExternalId(rrTrip),
          startTime: pick(rrTrip, "startTime", "StartTime") || null,
          siblings: rrSiblings.map((s) => ({
            copilotTripId: rrTripId(s),
            status: rrStatus(s),
            startTime: pick(s, "startTime", "StartTime") || null,
          })),
        }
      : null,
    // TM tripStatus kept only for debugging / later — not for Execute display.
    _tmTripStatus: pick(tmTrip, "tripStatus", "status") || null,
  };
}

/**
 * Execute list payload: overview planned lines from local store only; never TM GPS breadcrumbs.
 */
export function sanitizeExecuteListTrip(trip) {
  if (!trip || typeof trip !== "object") return trip;
  const id = trip.id != null ? String(trip.id) : null;
  const local = id ? store.getTrip(id) : null;
  let plannedPath = trip.plannedPath || null;
  if (local && routePathHasGeometry(local.plannedRoutePath)) {
    plannedPath = local.plannedRoutePath;
  }
  return {
    ...trip,
    plannedPath,
    actualPath: null,
  };
}

/**
 * TM OptimizedTrip.stops[] arrival fields (trip-management-openapi-spec.json):
 * actualArrivalTime once stopStatus is Arrived/Completed, currentETA (live prediction),
 * plannedETA (as dispatched). earliest/latestArrivalTime are appointment windows, not ETAs.
 */
function tmStopEta(s) {
  const status = String(s.stopStatus || s.StopStatus || s.status || "").toLowerCase();
  const arrived = status === "arrived" || status === "completed";
  return (
    (arrived ? s.actualArrivalTime || s.ActualArrivalTime : null) ||
    s.currentETA ||
    s.CurrentETA ||
    s.plannedETA ||
    s.PlannedETA ||
    s.eta ||
    s.ETA ||
    null
  );
}

function normalizeTmStops(stops) {
  if (!Array.isArray(stops)) return [];
  return stops.map((s, index) => {
    const coords = s?.location?.coords || s?.Location?.Coords || s?.coords || {};
    // Accept already-normalized joined stops (lat/lon on the stop itself) as well as TM shapes.
    const lat = coords.lat ?? coords.Lat ?? s.lat ?? s.Lat;
    const lon = coords.lon ?? coords.Lon ?? s.lon ?? s.Lon;
    return {
      index,
      stopType: s.stopType || s.StopType || null,
      label:
        s.stopName ||
        s.StopName ||
        s.label ||
        s.location?.label ||
        s.Location?.Label ||
        s.location?.address?.streetAddress ||
        s.location?.address?.StreetAddress ||
        s.Location?.Address?.StreetAddress ||
        null,
      lat: lat != null ? Number(lat) : null,
      lon: lon != null ? Number(lon) : null,
      eta: tmStopEta(s),
      status: s.stopStatus || s.StopStatus || s.status || null,
    };
  });
}

/**
 * PER dispatch drops the planned Origin (D15), so an in-progress TM trip's stops[]
 * starts at the next stop. Rebuild the origin from the snapshot saved at dispatch,
 * else TM `plannedStartLocation` (returned by live Get Trip, not in the OpenAPI schema).
 */
function resolveOrigin(stops, tmTrip, localTrip) {
  const first = stops[0] || null;
  if (first && String(first.stopType || "").toLowerCase() === "origin") return first;
  const fallback = localTrip?.plannedOrigin || tmTrip?.plannedStartLocation || null;
  if (!fallback) return first;
  const [o] = normalizeTmStops([{ stopType: "Origin", location: fallback }]);
  return {
    ...o,
    index: null,
    status: "Completed",
    eta: pick(tmTrip, "actualStartDate") || null,
    departed: true,
  };
}

/**
 * ETA from TM: next open stop (or destination) arrival, plus remaining minutes.
 */
export function computeEtaFromTmStops(stops, now = Date.now()) {
  if (!Array.isArray(stops) || !stops.length) {
    return { eta: null, remainingMinutes: null };
  }
  const open = stops.find((s) => {
    const st = String(s.status || "").toLowerCase();
    return (
      !st ||
      st === "open" ||
      st === "pending" ||
      st === "planned" ||
      st === "inprogress" ||
      st === "in progress"
    );
  });
  const target = open || stops[stops.length - 1];
  const eta = target?.eta || null;
  const etaMs = eta ? Date.parse(eta) : NaN;
  const remainingMinutes = Number.isFinite(etaMs)
    ? Math.max(0, Math.round((etaMs - now) / 60_000))
    : null;
  return { eta, remainingMinutes };
}

/**
 * Join a list of TM (or local) trips with an RR index.
 */
export function joinTrips(tmTrips, rrIndex, { refreshIntervalSec = 300, now = Date.now() } = {}) {
  return (tmTrips || []).map((tm) => {
    const name = tmJoinName(tm);
    const matches = name ? rrIndex.get(String(name)) || [] : [];
    const { current, others } = pickCurrentRrTrip(matches);
    return buildJoinedTripView({
      tmTrip: tm,
      rrTrip: current,
      rrSiblings: others,
      refreshIntervalSec,
      now,
    });
  });
}
