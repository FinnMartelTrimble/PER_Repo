/**
 * Dump raw Trip Management + Route Reporter responses for one trip (no secrets printed).
 * Usage: node scripts/dump-tm-trip.js <alkTripId> [tmsTripId] [--out file.json]
 * Requires TRIMBLE_API_KEY (env or .env).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

loadEnv({
  path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env"),
});

import * as trimble from "../server/trimble.js";

const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
const outFile = outIdx >= 0 ? args.splice(outIdx, 2)[1] : null;
const [alkTripId, tmsArg] = args;
if (!alkTripId) {
  console.error("usage: node scripts/dump-tm-trip.js <alkTripId> [tmsTripId] [--out file.json]");
  process.exit(2);
}
if (!trimble.hasApiKey()) {
  console.error("TRIMBLE_API_KEY is not set");
  process.exit(2);
}

async function capture(fn) {
  try {
    return { ok: true, body: await fn() };
  } catch (err) {
    return { ok: false, status: err.status ?? null, error: err.message, body: err.body ?? null };
  }
}

const tm = (p, query) => () =>
  fetch(
    `${trimble.endpoints.TM_BASE}${p}${query ? `?${new URLSearchParams(query)}` : ""}`,
    { headers: { Authorization: trimble.getApiKey(), Accept: "application/json" } }
  ).then(async (r) => {
    const text = await r.text();
    let body;
    try { body = JSON.parse(text); } catch { body = text; }
    if (!r.ok) throw Object.assign(new Error(`HTTP ${r.status}`), { status: r.status, body });
    return body;
  });

const out = { capturedAt: new Date().toISOString(), alkTripId, tm: {}, rr: {} };
out.tm.getTrip = await capture(() => trimble.getTrip(alkTripId));
const tmsTripId = tmsArg || out.tm.getTrip.body?.tmsTripId || out.tm.getTrip.body?.name || null;
out.tmsTripId = tmsTripId;
out.tm.stateReport = await capture(tm(`/trip/${alkTripId}/stateReport`));
out.tm.routeToNextStop = await capture(tm(`/trip/${alkTripId}/routeToNextStop`));
out.tm.events = await capture(tm(`/trip/${alkTripId}/events`));
out.tm.routePathLatest = await capture(() => trimble.getRoutePathLatest(alkTripId));
out.tm.gpsCoordsByAlk = await capture(() => trimble.getGpsCoords(alkTripId));
if (tmsTripId) out.tm.gpsCoordsByTms = await capture(() => trimble.getGpsCoordsByTmsTripId(tmsTripId));
if (tmsTripId) {
  out.rr.gpspingsByExternal = await capture(() =>
    trimble.rrGpsPings({ externalTripId: String(tmsTripId), pageNumber: 0 })
  );
  out.rr.gpspingsByExternalPage1 = await capture(() =>
    trimble.rrGpsPings({ externalTripId: String(tmsTripId), pageNumber: 1 })
  );
}

const json = JSON.stringify(out, null, 2);
if (outFile) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, json);
  console.log("wrote", outFile);
} else {
  console.log(json);
}
