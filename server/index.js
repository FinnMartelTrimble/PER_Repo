/**
 * PER local server — Plan + Execute + Review UI + RR poller/bridge (DESIGN.md §12 steps 0–4).
 * Listens on 127.0.0.1 only. TRIMBLE_API_KEY from process.env / optional .env, or
 * runtime via POST /api/config/api-key (UI). Never log the key value.
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

import * as store from "./store.js";
import * as trimble from "./trimble.js";
import { TrimbleError } from "./trimble.js";
import * as poller from "./poller.js";
import {
  buildJoinedTripView,
  tmJoinName,
  fetchTmGpsPingsForBreadcrumbs,
  lastPingAtFromPings,
  sanitizeExecuteListTrip,
} from "./join.js";
import * as review from "./review.js";
import {
  stopsForCopilotDispatch,
  runTwoStepCopilotDispatchModifies,
  buildExecuteModifyPayload,
} from "./dispatch.js";
import {
  persistPlannedRoutePath,
  resolvePlannedPathForFocus,
} from "./planned-route.js";

// Optional .env — never required; missing file is fine.
loadEnv({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env") });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const MODUS_DIR = path.join(ROOT, "node_modules", "@trimble-oss", "moduswebcomponents");
const ENV_PATH = path.join(ROOT, ".env");
const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT || 3000);

const sseClients = new Set();

/**
 * Write TRIMBLE_API_KEY into gitignored .env (create or replace the line).
 * Never logs the key or file contents.
 */
function persistApiKeyToEnvFile(key) {
  let content = "";
  if (fs.existsSync(ENV_PATH)) {
    content = fs.readFileSync(ENV_PATH, "utf8");
  }
  const line = `TRIMBLE_API_KEY=${key}`;
  if (/^TRIMBLE_API_KEY=/m.test(content)) {
    content = content.replace(/^TRIMBLE_API_KEY=.*$/m, line);
  } else {
    content = content.trimEnd();
    content = content ? `${content}\n${line}\n` : `${line}\n`;
  }
  fs.writeFileSync(ENV_PATH, content, { encoding: "utf8", mode: 0o600 });
}

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(payload);
}

function sendError(res, err) {
  if (err instanceof TrimbleError) {
    return sendJson(res, err.status || 502, {
      error: err.message,
      service: err.service,
      detail: err.body,
    });
  }
  console.error("[per]", err);
  return sendJson(res, 500, { error: err?.message || "Internal error" });
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      if (!chunks.length) return resolve(undefined);
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch (e) {
        reject(Object.assign(new Error("Invalid JSON body"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function broadcast(event, data) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

function isPerCreatedTrip(tripLike) {
  const tms = tripLike?.tmsTripId || "";
  const name = tripLike?.name || "";
  const flagged = tripLike?.perCreated === true;
  return flagged || String(tms).startsWith("PER-") || String(name).startsWith("PER-");
}

function stopCompleted(stop) {
  const st = String(stop?.stopStatus || stop?.StopStatus || stop?.status || "").toLowerCase();
  return st === "completed" || st === "arrived" || st === "departed";
}

function coordsOfStop(stop) {
  const coords =
    stop?.location?.coords ||
    stop?.Location?.Coords ||
    stop?.coords ||
    {};
  const lat = coords.lat ?? coords.Lat ?? stop?.lat ?? stop?.Lat;
  const lon = coords.lon ?? coords.Lon ?? stop?.lon ?? stop?.Lon;
  return {
    lat: lat != null ? Number(lat) : null,
    lon: lon != null ? Number(lon) : null,
  };
}

function labelOfStop(stop) {
  return (
    stop?.location?.label ||
    stop?.Location?.Label ||
    stop?.stopName ||
    stop?.StopName ||
    stop?.location?.address?.streetAddress ||
    stop?.Location?.Address?.StreetAddress ||
    null
  );
}

function addressOfStop(stop) {
  return stop?.location?.address || stop?.Location?.Address || null;
}

/** True when a stop is a TM via/shape waypoint (not a work stop). */
function isWaypointStop(stop) {
  if (!stop || typeof stop !== "object") return false;
  if (stop.waypoint === true || stop.isViaPoint === true) return true;
  const t = String(stop.stopType || stop.StopType || "").toLowerCase();
  return t === "waypoint";
}

/** Build TM modify/plan stop payload; first = Origin, last = Destination. */
function toModifyStop(stop, index, total) {
  const { lat, lon } = coordsOfStop(stop);
  const label = labelOfStop(stop);
  const address = addressOfStop(stop);
  const plannedDuration =
    stop.plannedDuration ?? stop.PlannedDuration ?? stop.dwellMinutes ?? 0;
  const rawType = stop.stopType || stop.StopType;
  let stopType;
  if (index === 0) stopType = "Origin";
  else if (index === total - 1) stopType = "Destination";
  else if (isWaypointStop(stop)) stopType = "Waypoint";
  else if (rawType && !/^(origin|destination)$/i.test(String(rawType))) stopType = rawType;
  else stopType = "Work";
  const out = {
    stopType,
    stopSequence: index,
    plannedDuration: Number(plannedDuration) || 0,
    location: {
      label: label || undefined,
      coords: {
        lat: lat != null ? String(lat) : undefined,
        lon: lon != null ? String(lon) : undefined,
      },
      address: address || undefined,
    },
  };
  if (stopType === "Waypoint") out.waypoint = true;
  const status = stop.stopStatus || stop.StopStatus;
  if (status) out.stopStatus = status;
  return out;
}

function pingsToLine(pings) {
  const coords = [];
  for (const p of pings || []) {
    const nested = p.coords || p.Coords;
    const lat = Number(
      p.Latitude ?? p.latitude ?? nested?.lat ?? nested?.Lat
    );
    const lon = Number(
      p.Longitude ?? p.longitude ?? nested?.lon ?? nested?.Lon
    );
    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      coords.push([lon, lat]);
    }
  }
  if (coords.length < 2) {
    return {
      type: "FeatureCollection",
      features: coords.length
        ? [
            {
              type: "Feature",
              properties: {},
              geometry: { type: "Point", coordinates: coords[0] },
            },
          ]
        : [],
    };
  }
  return {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {},
        geometry: { type: "LineString", coordinates: coords },
      },
    ],
  };
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return (
    {
      ".html": "text/html; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".mjs": "text/javascript; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".json": "application/json; charset=utf-8",
      ".map": "application/json; charset=utf-8",
      ".svg": "image/svg+xml",
      ".png": "image/png",
      ".woff": "font/woff",
      ".woff2": "font/woff2",
      ".ttf": "font/ttf",
      ".ico": "image/x-icon",
    }[ext] || "application/octet-stream"
  );
}

function serveFile(res, filePath, rootDir) {
  const normalized = path.normalize(filePath);
  if (!normalized.startsWith(rootDir)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  if (!fs.existsSync(normalized) || fs.statSync(normalized).isDirectory()) {
    res.writeHead(404).end("Not found");
    return;
  }
  res.writeHead(200, {
    "Content-Type": contentType(normalized),
    "Cache-Control": normalized.includes("node_modules") ? "public, max-age=3600" : "no-store",
  });
  fs.createReadStream(normalized).pipe(res);
}

function serveStatic(req, res, urlPath) {
  let rel = decodeURIComponent(urlPath.split("?")[0]);
  if (rel.startsWith("/vendor/modus/")) {
    const vendorRel = rel.slice("/vendor/modus/".length);
    return serveFile(res, path.join(MODUS_DIR, vendorRel), MODUS_DIR);
  }
  if (rel === "/" || rel === "") rel = "/index.html";
  return serveFile(res, path.join(PUBLIC_DIR, rel), PUBLIC_DIR);
}

function defaultDateWindow() {
  const end = new Date();
  const start = new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000);
  return { startDate: start.toISOString(), endDate: end.toISOString() };
}

async function handleApi(req, res, url) {
  const { pathname, searchParams } = url;
  const method = req.method || "GET";

  if (pathname === "/api/health" && method === "GET") {
    return sendJson(res, 200, {
      ok: true,
      hasApiKey: trimble.hasApiKey(),
      store: store.storePath(),
      poll: poller.getPollHealth(),
    });
  }

  if (pathname === "/api/config" && method === "GET") {
    // Maps SDK needs a key in the browser (DESIGN §10). Same demo key for now.
    // Never log mapsApiKey / the raw key.
    const key = trimble.getApiKey();
    const settings = store.getSettings();
    return sendJson(res, 200, {
      hasApiKey: Boolean(key),
      mapsApiKey: key,
      defaultAssetId: settings.defaultAssetId || "Test_PRE",
      refreshIntervalSec: settings.refreshIntervalSec,
      mapStyle: settings.mapStyle,
      gpsPingSource: settings.gpsPingSource || "copilot",
      poll: poller.getPollHealth(),
    });
  }

  if (pathname === "/api/config/api-key" && method === "POST") {
    // Runtime set for this process. Optional persistToEnv writes gitignored .env.
    // Response never echoes the key; errors never include the submitted value.
    const body = await readJson(req);
    const apiKey = typeof body?.apiKey === "string" ? body.apiKey : "";
    const persistToEnv = body?.persistToEnv === true;
    try {
      trimble.setApiKey(apiKey);
    } catch (err) {
      return sendError(res, err);
    }
    let persisted = false;
    if (persistToEnv) {
      try {
        persistApiKeyToEnvFile(apiKey.trim());
        persisted = true;
      } catch (err) {
        console.error("[per] failed to write .env (key was set in memory)");
        return sendJson(res, 500, {
          error: "API key set for this process, but saving to .env failed",
          hasApiKey: true,
          persisted: false,
        });
      }
    }
    return sendJson(res, 200, {
      hasApiKey: true,
      persisted,
      mapsApiKey: trimble.getApiKey(),
    });
  }

  if (pathname === "/api/settings" && method === "GET") {
    return sendJson(res, 200, store.getSettings());
  }

  if (pathname === "/api/settings" && method === "PUT") {
    try {
      const body = await readJson(req);
      const next = store.updateSettings(body || {});
      // Interval change applies to the next poll schedule (D6).
      const poll = poller.reschedulePoller();
      store.appendChange({
        tripId: null,
        action: "settings",
        source: "per",
        detail: {
          refreshIntervalSec: next.refreshIntervalSec,
          gpsPingSource: next.gpsPingSource,
        },
      });
      broadcast("poll", { at: new Date().toISOString(), health: poll, settings: next });
      return sendJson(res, 200, { ...next, poll });
    } catch (err) {
      return sendError(res, err);
    }
  }

  if (pathname === "/api/refresh" && method === "POST") {
    const result = await poller.refreshNow();
    return sendJson(res, result.ok === false ? 502 : 200, result);
  }

  if (pathname === "/api/poll" && method === "GET") {
    return sendJson(res, 200, {
      health: poller.getPollHealth(),
      settings: store.getSettings(),
    });
  }

  if (pathname === "/api/events" && method === "GET") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    });
    res.write(
      `event: hello\ndata: ${JSON.stringify({
        at: new Date().toISOString(),
        health: poller.getPollHealth(),
      })}\n\n`
    );
    sseClients.add(res);
    req.on("close", () => sseClients.delete(res));
    return;
  }

  if (pathname === "/api/reverse" && method === "GET") {
    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");
    if (lat == null || lon == null) {
      return sendJson(res, 400, { error: "lat and lon are required" });
    }
    const region = searchParams.get("region") || "NA";
    const result = await trimble.reverseGeocode(lat, lon, { region });
    const location = (result?.Locations && result.Locations[0]) || null;
    return sendJson(res, 200, {
      label: trimble.formatReverseLabel(location),
      location,
      raw: result,
    });
  }

  // --- Trip Management proxies (foundation smoke) ---

  if (pathname === "/api/trips" && method === "GET") {
    const { startDate, endDate } = defaultDateWindow();
    const start = searchParams.get("startDate") || startDate;
    const end = searchParams.get("endDate") || endDate;
    const pageNumber = Number(searchParams.get("pageNumber") || 1);
    const pageSize = Number(searchParams.get("pageSize") || 50);
    const remote = await trimble.listCompanyTrips({
      startDate: start,
      endDate: end,
      pageNumber,
      pageSize,
    });
    const local = store.listTrips();
    return sendJson(res, 200, {
      trips: remote,
      local,
      window: { startDate: start, endDate: end, pageNumber, pageSize },
    });
  }

  if (pathname === "/api/trips/local" && method === "GET") {
    return sendJson(res, 200, { trips: store.listTrips() });
  }

  // Import / clear before /api/trips/:id so names are not treated as alkTripIds.
  if (pathname === "/api/trips/import-candidates" && method === "GET") {
    const { startDate, endDate } = defaultDateWindow();
    const start = searchParams.get("startDate") || startDate;
    const end = searchParams.get("endDate") || endDate;
    const remote = await trimble.listCompanyTrips({
      startDate: start,
      endDate: end,
      pageNumber: 1,
      pageSize: Number(searchParams.get("pageSize") || 100),
    });
    const list = Array.isArray(remote) ? remote : [];
    const localIds = new Set(store.listTrips().map((t) => String(t.alkTripId)));
    const candidates = list
      .filter((t) => t?.alkTripId != null && !localIds.has(String(t.alkTripId)))
      .map((t) => ({
        alkTripId: String(t.alkTripId),
        name: t.name || null,
        tmsTripId: t.tmsTripId || null,
        assetId: t.tspDriverId || null,
        tripStatus: t.tripStatus || t.status || null,
      }));
    return sendJson(res, 200, {
      candidates,
      window: { startDate: start, endDate: end },
      companyCount: list.length,
    });
  }

  if (pathname === "/api/trips/import" && method === "POST") {
    const body = (await readJson(req)) || {};
    const { startDate, endDate } = defaultDateWindow();
    const remote = await trimble.listCompanyTrips({
      startDate: body.startDate || startDate,
      endDate: body.endDate || endDate,
      pageNumber: 1,
      pageSize: 100,
    });
    const list = Array.isArray(remote) ? remote : [];
    const localIds = new Set(store.listTrips().map((t) => String(t.alkTripId)));
    let selected = list.filter((t) => t?.alkTripId != null && !localIds.has(String(t.alkTripId)));
    if (Array.isArray(body.tripIds) && body.tripIds.length) {
      const want = new Set(body.tripIds.map(String));
      selected = selected.filter((t) => want.has(String(t.alkTripId)));
    } else if (!body.all) {
      return sendJson(res, 400, {
        error: "Pass { all: true } or { tripIds: [...] }",
        available: selected.map((t) => String(t.alkTripId)),
      });
    }
    const imported = [];
    for (const t of selected) {
      const record = store.upsertTrip({
        alkTripId: t.alkTripId,
        tmsTripId: t.tmsTripId || t.name,
        name: t.name,
        assetId: t.tspDriverId || null,
        createdAt: new Date().toISOString(),
        perCreated: false,
        importedAt: new Date().toISOString(),
        importedFrom: "company-trips",
      });
      store.appendChange({
        tripId: record.alkTripId,
        action: "import",
        source: "per",
        detail: { name: record.name, tmsTripId: record.tmsTripId },
      });
      imported.push(record);
    }
    broadcast("trip", { action: "import", count: imported.length });
    return sendJson(res, 200, { imported, count: imported.length });
  }

  if (pathname === "/api/trips/clear" && method === "POST") {
    const body = (await readJson(req)) || {};
    if (!body.confirm) {
      return sendJson(res, 400, {
        error: "Pass { confirm: true } to clear PER-created trips only.",
      });
    }
    const local = store.listTrips();
    const targets = local.filter((t) => isPerCreatedTrip(t));
    const deleted = [];
    const skipped = [];
    const errors = [];
    for (const t of targets) {
      try {
        await trimble.deleteTrip(t.alkTripId);
        store.removeTrip(t.alkTripId);
        store.appendChange({
          tripId: t.alkTripId,
          action: "delete",
          source: "per",
          detail: { tmsTripId: t.tmsTripId, name: t.name, bulk: true },
        });
        deleted.push(String(t.alkTripId));
      } catch (err) {
        errors.push({ tripId: t.alkTripId, error: err.message });
      }
    }
    for (const t of local) {
      if (!isPerCreatedTrip(t)) skipped.push(String(t.alkTripId));
    }
    broadcast("trip", { action: "clear", deleted, skipped });
    return sendJson(res, 200, {
      deleted,
      skipped,
      errors,
      note: "Only trips with tmsTripId/name starting with PER- (or perCreated) were deleted.",
    });
  }

  if (pathname === "/api/trips/plan" && method === "POST") {
    const body = await readJson(req);
    if (!body || !Array.isArray(body.stops) || body.stops.length < 2) {
      return sendJson(res, 400, { error: "Body must include at least two stops" });
    }
    const stamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
    const name = body.name || `PER-${stamp}`;
    const tmsTripId = body.tmsTripId || name;
    const proposed = {
      storeTrip: true,
      region: body.region || "NA",
      name,
      tmsTripId,
      plannedStartTime: body.plannedStartTime || new Date().toISOString(),
      stops: body.stops,
      ...(body.routingProfile ? { routingProfile: body.routingProfile } : {}),
      ...(body.oocThreshold != null ? { oocThreshold: body.oocThreshold } : {}),
      ...(body.tspDriverId ? { tspDriverId: body.tspDriverId } : {}),
    };
    const trip = await trimble.planTrip(proposed);
    const record = store.upsertTrip({
      alkTripId: trip.alkTripId,
      tmsTripId: trip.tmsTripId || tmsTripId,
      name: trip.name || name,
      assetId: trip.tspDriverId || body.tspDriverId || null,
      createdAt: new Date().toISOString(),
      perCreated: true,
    });
    store.appendChange({
      tripId: trip.alkTripId,
      action: "plan",
      source: "per",
      detail: { name: record.name, tmsTripId: record.tmsTripId },
    });
    broadcast("trip", { action: "plan", trip: record });
    return sendJson(res, 201, { trip, local: record });
  }

  const tripMatch = pathname.match(/^\/api\/trips\/([^/]+)$/);
  if (tripMatch && method === "GET") {
    const tripId = decodeURIComponent(tripMatch[1]);
    const trip = await trimble.getTrip(tripId);
    return sendJson(res, 200, { trip, local: store.getTrip(trip.alkTripId || tripId) });
  }

  if (tripMatch && method === "DELETE") {
    const tripId = decodeURIComponent(tripMatch[1]);
    let local = store.getTrip(tripId);
    let remote = null;
    try {
      remote = await trimble.getTrip(tripId);
    } catch (err) {
      if (!(err instanceof TrimbleError) || err.status !== 404) throw err;
    }
    const candidate = local || remote;
    if (!candidate) {
      return sendJson(res, 404, { error: `Trip ${tripId} not found` });
    }
    if (!isPerCreatedTrip(candidate)) {
      return sendJson(res, 403, {
        error: "Clear/delete is limited to PER-created trips (tmsTripId/name starts with PER-).",
      });
    }
    const alkTripId = remote?.alkTripId || local?.alkTripId || tripId;
    const result = await trimble.deleteTrip(alkTripId);
    store.removeTrip(alkTripId);
    store.appendChange({
      tripId: alkTripId,
      action: "delete",
      source: "per",
      detail: { tmsTripId: candidate.tmsTripId, name: candidate.name },
    });
    broadcast("trip", { action: "delete", tripId: String(alkTripId) });
    return sendJson(res, 200, { result, deleted: alkTripId });
  }

  const tripAction = pathname.match(
    /^\/api\/trips\/([^/]+)\/(dispatch|route-path|recalculate|modify)$/
  );
  if (tripAction) {
    const tripId = decodeURIComponent(tripAction[1]);
    const action = tripAction[2];

    if (action === "dispatch" && method === "POST") {
      const body = (await readJson(req)) || {};
      const assetId =
        body.assetId || body.tspDriverId || store.getSettings().defaultAssetId || "Test_PRE";
      try {
        const prePath = await trimble.getRoutePathLatest(tripId);
        const snapshot = persistPlannedRoutePath(tripId, prePath);
        if (snapshot) store.upsertTrip(snapshot);
      } catch {
        /* keep prior local.plannedRoutePath if TM path unavailable */
      }
      // CoPilot uses device GPS as origin (D15): drop planned Origin; keep dest + intermediates.
      const current = await trimble.getTrip(tripId);
      const plannedOriginStop =
        (current?.stops || []).find((s) => String(s.stopType).toLowerCase() === "origin") || null;
      const shaped = stopsForCopilotDispatch(current?.stops || []);
      if (shaped.error) {
        return sendJson(res, 400, { error: shaped.error });
      }
      // Two Modify calls so TM driver-added notification is not overridden by origin drop.
      const localBefore = store.getTrip(tripId);
      await runTwoStepCopilotDispatchModifies({
        tripId,
        assetId,
        stops: shaped.stops,
        tmTrip: current,
        localTrip: localBefore,
        modifyTrip: (body) => trimble.modifyTrip(body),
      });
      const trip = await trimble.getTrip(tripId);
      const record = store.upsertTrip({
        alkTripId: trip?.alkTripId || tripId,
        tmsTripId: trip?.tmsTripId,
        name: trip?.name,
        assetId: trip?.tspDriverId || assetId,
        ...(plannedOriginStop?.location ? { plannedOrigin: plannedOriginStop.location } : {}),
        dispatchedAt: new Date().toISOString(),
        perCreated: true,
      });
      store.appendChange({
        tripId: record.alkTripId,
        action: "dispatch",
        source: "per",
        detail: {
          assetId: record.assetId,
          droppedOrigin: true,
          stopCount: shaped.stops.length,
          twoStepDispatch: true,
        },
      });
      broadcast("trip", { action: "dispatch", trip: record });
      return sendJson(res, 200, {
        trip,
        local: record,
        dispatch: {
          droppedOrigin: true,
          stopCount: shaped.stops.length,
          twoStepDispatch: true,
        },
      });
    }

    if (action === "route-path" && method === "GET") {
      const pathGeo = await trimble.getRoutePathLatest(tripId);
      const snapshot = persistPlannedRoutePath(tripId, pathGeo);
      if (snapshot) store.upsertTrip(snapshot);
      return sendJson(res, 200, { routePath: pathGeo });
    }

    if (action === "recalculate" && method === "PUT") {
      const body = (await readJson(req)) || {};
      let currentLocation = body.currentLocation;
      let currentTime = body.currentTime || new Date().toISOString();
      if (!currentLocation) {
        const trip = await trimble.getTrip(tripId);
        const origin = (trip?.stops || []).find(
          (s) => String(s.stopType).toLowerCase() === "origin"
        ) || trip?.stops?.[0];
        const coords = origin?.location?.coords || origin?.Location?.Coords || origin?.coords;
        const lat = coords?.lat ?? coords?.Lat;
        const lon = coords?.lon ?? coords?.Lon;
        if (lat == null || lon == null) {
          return sendJson(res, 400, {
            error: "Could not derive origin as currentLocation for recalculate",
          });
        }
        currentLocation = {
          coords: { lat: String(lat), lon: String(lon) },
        };
      }
      const result = await trimble.recalculateTrip({
        tripId: Number(tripId) || tripId,
        currentLocation,
        currentTime,
      });
      try {
        const pathGeo = await trimble.getRoutePathLatest(tripId);
        const snapshot = persistPlannedRoutePath(tripId, pathGeo);
        if (snapshot) store.upsertTrip(snapshot);
      } catch {
        /* ignore */
      }
      store.appendChange({
        tripId,
        action: "recalculate",
        source: "per",
        detail: { currentTime },
      });
      broadcast("trip", { action: "recalculate", tripId: String(tripId) });
      return sendJson(res, 200, { trip: result });
    }

    // Insert / replace stops via TM Modify (Execute). Last write wins (D8).
    if (action === "modify" && method === "PUT") {
      const body = (await readJson(req)) || {};
      const current = await trimble.getTrip(tripId);
      const existing = Array.isArray(current?.stops) ? current.stops : [];
      let nextStops;

      if (Array.isArray(body.stops) && body.stops.length >= 2) {
        nextStops = body.stops;
      } else if (body.insert) {
        const insertAt = Number(body.insertAt ?? body.insert.index);
        const newStop = body.insert.stop || body.insert;
        if (!Number.isFinite(insertAt) || insertAt < 0) {
          return sendJson(res, 400, { error: "insertAt must be a non-negative index" });
        }
        const { lat, lon } = coordsOfStop(newStop);
        if (lat == null || lon == null) {
          return sendJson(res, 400, { error: "Inserted stop needs lat/lon" });
        }
        // TM forbids changing completed stops on InProgress trips.
        let lastCompleted = -1;
        for (let i = 0; i < existing.length; i++) {
          if (stopCompleted(existing[i])) lastCompleted = i;
        }
        if (insertAt <= lastCompleted) {
          return sendJson(res, 400, {
            error: `Cannot insert at or before completed stop index ${lastCompleted}. Use index > ${lastCompleted}.`,
            minInsertAt: lastCompleted + 1,
          });
        }
        if (insertAt > existing.length) {
          return sendJson(res, 400, {
            error: `insertAt ${insertAt} is past end (length ${existing.length})`,
          });
        }
        const via =
          isWaypointStop(newStop) ||
          newStop.stopType === "Waypoint" ||
          body.insert?.asWaypoint === true ||
          body.asWaypoint === true;
        nextStops = [...existing];
        nextStops.splice(insertAt, 0, {
          stopType: via ? "Waypoint" : "Work",
          waypoint: via || undefined,
          location: {
            label: labelOfStop(newStop) || newStop.label,
            coords: { lat: String(lat), lon: String(lon) },
            address: addressOfStop(newStop) || newStop.address || undefined,
          },
          plannedDuration: Number(newStop.plannedDuration ?? newStop.dwellMinutes) || 0,
        });
      } else {
        return sendJson(res, 400, {
          error: "Provide stops[] (≥2) or insert: { insertAt, stop: { lat, lon, label } }",
        });
      }

      const payloadStops = nextStops.map((s, i) => toModifyStop(s, i, nextStops.length));
      await trimble.modifyTrip(
        buildExecuteModifyPayload({
          tripId,
          stops: payloadStops,
          tmTrip: current,
          localTrip: store.getTrip(tripId),
        })
      );
      const trip = await trimble.getTrip(tripId);
      store.appendChange({
        tripId: trip?.alkTripId || tripId,
        action: "modify",
        source: "per",
        detail: {
          stopCount: payloadStops.length,
          insertAt: body.insertAt ?? body.insert?.index ?? null,
        },
      });
      broadcast("trip", { action: "modify", tripId: String(trip?.alkTripId || tripId) });

      let recalculated = null;
      if (body.recalculate !== false) {
        try {
          const origin =
            (trip?.stops || []).find((s) => String(s.stopType).toLowerCase() === "origin") ||
            trip?.stops?.[0];
          const c = origin?.location?.coords || origin?.Location?.Coords || {};
          const lat = c.lat ?? c.Lat;
          const lon = c.lon ?? c.Lon;
          if (lat != null && lon != null) {
            recalculated = await trimble.recalculateTrip({
              tripId: Number(tripId) || tripId,
              currentLocation: { coords: { lat: String(lat), lon: String(lon) } },
              currentTime: new Date().toISOString(),
            });
            store.appendChange({
              tripId: trip?.alkTripId || tripId,
              action: "recalculate",
              source: "per",
              detail: { after: "modify" },
            });
          }
        } catch (err) {
          // Modify succeeded; surface recalc failure without failing the write.
          recalculated = { error: err.message };
        }
      }
      return sendJson(res, 200, {
        trip: recalculated && !recalculated.error ? recalculated : trip,
        modify: trip,
        recalculate: recalculated,
      });
    }
  }

  // --- Execute: joined trips, focus, import, clear (DESIGN §8.2 / §12 step 3) ---

  if (pathname === "/api/execute/trips" && method === "GET") {
    let trips = poller.getLastJoinedTrips().map((t) => sanitizeExecuteListTrip(t));
    if (searchParams.get("refresh") === "1") {
      // refreshNow always enqueues a real poll (waits out in-flight work) so
      // Execute never paints a stale "Awaiting CoPilot" from a deferred no-op.
      const result = await poller.refreshNow();
      if (result.ok === false) {
        return sendJson(res, 502, { error: result.error, summary: result.summary, trips });
      }
      trips = (result.trips || poller.getLastJoinedTrips()).map((t) => sanitizeExecuteListTrip(t));
      return sendJson(res, 200, {
        trips,
        summary: result.summary,
        health: result.health,
        from: "refresh",
      });
    }
    return sendJson(res, 200, {
      trips,
      summary: poller.getPollHealth().lastSummary,
      health: poller.getPollHealth(),
      from: "cache",
    });
  }

  const execFocus = pathname.match(/^\/api\/execute\/trips\/([^/]+)$/);
  if (execFocus && method === "GET") {
    const tripId = decodeURIComponent(execFocus[1]);
    const local = store.getTrip(tripId);
    const tmTrip = await trimble.getTrip(tripId);
    const cached = poller.findJoinedTrip(tripId);
    const refreshSec = store.getSettings().refreshIntervalSec || 300;

    let tmPlannedPath = null;
    let tmPlannedPathError = null;
    try {
      tmPlannedPath = await trimble.getRoutePathLatest(tripId);
    } catch (err) {
      tmPlannedPathError = err.message;
    }
    const {
      plannedPath,
      error: plannedPathError,
      fromLocalSnapshot,
    } = resolvePlannedPathForFocus({
      tmPath: tmPlannedPath,
      localTrip: local,
      tmError: tmPlannedPathError,
    });

    let pings = [];
    let actualPath = null;
    let pingFetchWarning = null;
    let lastPingAt = null;
    const alkTripId = tmTrip?.alkTripId || tripId;
    const tmsTripId =
      tmJoinName(tmTrip) || store.getTrip(tripId)?.tmsTripId || store.getTrip(tripId)?.name || null;
    try {
      const gps = await fetchTmGpsPingsForBreadcrumbs({
        alkTripId,
        tmsTripId,
        getGpsCoords: trimble.getGpsCoords,
        getGpsCoordsByTmsTripId: trimble.getGpsCoordsByTmsTripId,
      });
      pings = gps.pings || [];
      pingFetchWarning = gps.warning || null;
      actualPath = pingsToLine(pings);
      lastPingAt = lastPingAtFromPings(pings);
    } catch (err) {
      actualPath = { error: err.message };
      pingFetchWarning = err.message;
    }

    // TM schedule (ETA/stops) always from live getTrip; RR join fields from poll cache.
    const rrTrip = cached?.rr
      ? {
          tripID: cached.rr.copilotTripId,
          externalTripID: cached.rr.externalTripId,
          status: cached.status === "Awaiting CoPilot" ? null : cached.status,
          startTime: cached.rr.startTime,
          oorDistance: cached.oorMiles,
        }
      : null;
    const rrSiblings = (cached?.rr?.siblings || []).map((s) => ({
      tripID: s.copilotTripId,
      status: s.status,
      startTime: s.startTime,
    }));

    const joined = buildJoinedTripView({
      tmTrip,
      localTrip: local,
      rrTrip,
      rrSiblings,
      offRoute: cached?.offRoute ?? false,
      lastPingAt,
      refreshIntervalSec: refreshSec,
      plannedPath,
      actualPath: actualPath?.error ? null : actualPath,
    });

    const view = {
      ...joined,
      plannedPath,
      actualPath: actualPath?.error ? null : actualPath,
      lastPingAt,
      signalFromTm: pings.length > 0,
      plannedPathFromSnapshot: fromLocalSnapshot,
    };

    const changelog = store.getChangelog({ tripId: tmTrip?.alkTripId || tripId, limit: 100 });
    const stops = Array.isArray(tmTrip?.stops) ? tmTrip.stops : [];
    let lastCompleted = -1;
    for (let i = 0; i < stops.length; i++) {
      if (stopCompleted(stops[i])) lastCompleted = i;
    }

    return sendJson(res, 200, {
      trip: view,
      tm: tmTrip,
      local,
      changelog,
      pingCount: pings.length,
      modify: {
        minInsertAt: lastCompleted + 1,
        stopCount: stops.length,
        perCreated: isPerCreatedTrip(local || tmTrip),
      },
      errors: {
        plannedPath: plannedPath ? null : plannedPathError,
        actualPath: actualPath?.error || pingFetchWarning,
        pingFetch: pingFetchWarning,
      },
    });
  }

  // --- Review: RR search history + lazy gpspings (DESIGN §8.3 / §12 step 4) ---

  if (pathname === "/api/review/trips" && method === "GET") {
    const result = await review.searchReviewTrips({
      startDate: searchParams.get("startDate"),
      endDate: searchParams.get("endDate"),
      status: searchParams.get("status") || "",
      vehicle: searchParams.get("vehicle") || searchParams.get("asset") || "",
      hasEvents: searchParams.get("hasEvents"),
    });
    return sendJson(res, 200, result);
  }

  if (pathname === "/api/review/routes" && method === "POST") {
    const body = await readJson(req);
    const mode = body?.mode === "lines" ? "lines" : "full";
    const result = await review.loadReviewRoutesBatch({
      trips: body?.trips,
      force: body?.force === true,
      mode,
    });
    return sendJson(res, 200, result);
  }

  const reviewRoute = pathname.match(/^\/api\/review\/trips\/([^/]+)\/route$/);
  if (reviewRoute && method === "GET") {
    const copilotTripId = decodeURIComponent(reviewRoute[1]);
    const externalTripId = searchParams.get("externalTripId") || null;
    const force = searchParams.get("force") === "1";
    const result = await review.loadReviewRoute({
      copilotTripId,
      externalTripId,
      force,
    });
    return sendJson(res, 200, {
      tripId: copilotTripId,
      ...result,
    });
  }

  const reviewDetail = pathname.match(/^\/api\/review\/trips\/([^/]+)$/);
  if (reviewDetail && method === "GET") {
    const copilotTripId = decodeURIComponent(reviewDetail[1]);
    const externalTripId = searchParams.get("externalTripId") || null;
    const includeActual =
      searchParams.get("includeActual") === "1" || searchParams.get("force") === "1";
    let detail = null;
    let detailError = null;
    try {
      detail = await trimble.rrGetTrip(copilotTripId);
    } catch (err) {
      detailError = err.message;
    }
    const events = await review.loadReviewEvents({
      copilotTripId,
      externalTripId,
    });
    const route = await review.loadReviewRoute({
      copilotTripId,
      externalTripId,
      force: includeActual,
    });
    const summary = detail ? review.normalizeReviewTrip(detail) : null;
    return sendJson(res, 200, {
      tripId: copilotTripId,
      trip: summary,
      raw: detail,
      events: events.events,
      offRoute: events.offRoute,
      route: route.geojson,
      pingCount: route.pingCount,
      routeCached: route.cached,
      errors: {
        detail: detailError,
        route: route.error,
      },
    });
  }

  // Custom routing profiles and assets for Plan UI.
  if (pathname === "/api/profiles" && method === "GET") {
    const data = await trimble.listCustomRoutingProfiles();
    return sendJson(res, 200, data);
  }

  if (pathname === "/api/assets" && method === "GET") {
    const data = await trimble.listAssets();
    return sendJson(res, 200, data);
  }

  if (pathname === "/api/changelog" && method === "GET") {
    const tripId = searchParams.get("tripId");
    const limit = Number(searchParams.get("limit") || 100);
    return sendJson(res, 200, { entries: store.getChangelog({ tripId, limit }) });
  }

  return sendJson(res, 404, { error: `No route ${method} ${pathname}` });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${HOST}:${PORT}`);
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    serveStatic(req, res, url.pathname);
  } catch (err) {
    if (err?.status === 400) return sendJson(res, 400, { error: err.message });
    sendError(res, err);
  }
});

server.listen(PORT, HOST, () => {
  const keyState = trimble.hasApiKey() ? "set" : "missing (server will start; API calls return 503)";
  console.log(`[per] listening on http://${HOST}:${PORT}`);
  console.log(`[per] TRIMBLE_API_KEY: ${keyState}`);
  console.log(`[per] store: ${store.storePath()}`);
  poller.startPoller({ broadcast });
  // Kick an initial poll so the refresh chip has real health quickly.
  poller.refreshNow().catch((err) => console.error("[per] initial poll", err.message));
});

export { server, broadcast };
