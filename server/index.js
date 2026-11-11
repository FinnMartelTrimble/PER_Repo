/**
 * PER local server — Plan UI + RR poller/bridge (DESIGN.md §12 steps 0–2).
 * Listens on 127.0.0.1 only. TRIMBLE_API_KEY from process.env; .env optional.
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

// Optional .env — never required; missing file is fine.
loadEnv({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env") });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const MODUS_DIR = path.join(ROOT, "node_modules", "@trimble-oss", "moduswebcomponents");
const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT || 3000);

const sseClients = new Set();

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
    const key = process.env.TRIMBLE_API_KEY || null;
    return sendJson(res, 200, {
      hasApiKey: Boolean(key),
      mapsApiKey: key,
      defaultAssetId: store.getSettings().defaultAssetId || "Test_PRE",
      refreshIntervalSec: store.getSettings().refreshIntervalSec,
      poll: poller.getPollHealth(),
    });
  }

  if (pathname === "/api/settings" && method === "GET") {
    return sendJson(res, 200, store.getSettings());
  }

  if (pathname === "/api/settings" && method === "PUT") {
    const body = await readJson(req);
    const next = store.updateSettings(body || {});
    // Interval change applies to the next poll schedule (D6).
    const poll = poller.reschedulePoller();
    store.appendChange({
      tripId: null,
      action: "settings",
      source: "per",
      detail: { refreshIntervalSec: next.refreshIntervalSec },
    });
    broadcast("poll", { at: new Date().toISOString(), health: poll, settings: next });
    return sendJson(res, 200, { ...next, poll });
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

  const tripAction = pathname.match(/^\/api\/trips\/([^/]+)\/(dispatch|route-path|recalculate)$/);
  if (tripAction) {
    const tripId = decodeURIComponent(tripAction[1]);
    const action = tripAction[2];

    if (action === "dispatch" && method === "POST") {
      const body = (await readJson(req)) || {};
      const assetId =
        body.assetId || body.tspDriverId || store.getSettings().defaultAssetId || "Test_PRE";
      // Modify often returns { success, message } only — re-fetch for tspDriverId.
      await trimble.modifyTrip({
        tripId: Number(tripId) || tripId,
        tspDriverId: assetId,
      });
      const trip = await trimble.getTrip(tripId);
      const record = store.upsertTrip({
        alkTripId: trip?.alkTripId || tripId,
        tmsTripId: trip?.tmsTripId,
        name: trip?.name,
        assetId: trip?.tspDriverId || assetId,
        dispatchedAt: new Date().toISOString(),
        perCreated: true,
      });
      store.appendChange({
        tripId: record.alkTripId,
        action: "dispatch",
        source: "per",
        detail: { assetId: record.assetId },
      });
      broadcast("trip", { action: "dispatch", trip: record });
      return sendJson(res, 200, { trip, local: record });
    }

    if (action === "route-path" && method === "GET") {
      const pathGeo = await trimble.getRoutePathLatest(tripId);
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
      store.appendChange({
        tripId,
        action: "recalculate",
        source: "per",
        detail: { currentTime },
      });
      broadcast("trip", { action: "recalculate", tripId: String(tripId) });
      return sendJson(res, 200, { trip: result });
    }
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
