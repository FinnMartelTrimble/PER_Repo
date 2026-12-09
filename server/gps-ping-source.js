/**
 * ELD GPS ping source settings and dev simulation (PER Known Issues: no live Samsara/PS/Geotab yet).
 *
 * When gpsPingSource is Samsara, Platform Science, or Geotab, PER does not call those APIs.
 * Instead it samples the Trip Management route path: every 300th coordinate becomes one RR-shaped ping
 * that the bridge forwards into TM POST /trip/gpsposition (OpenAPI: locations[].coords.lat/lon, deviceDT).
 */

import { flattenRouteCoords } from "../public/js/map.js";
import { TrimbleError } from "./trimble.js";

/** Index step along flattened route coordinates (assumption documented in Known Issues). */
export const SIMULATED_ROUTE_COORD_STEP = 300;

/** Forward at most this many simulated pings per bridge cycle (progressive truck motion). */
export const SIMULATED_PINGS_PER_BRIDGE_CYCLE = 1;

export function sliceSimulatedForwardBatch(
  freshPings,
  { perCycle = SIMULATED_PINGS_PER_BRIDGE_CYCLE } = {}
) {
  if (!freshPings?.length) return [];
  const n = Math.max(1, Number(perCycle) || 1);
  return freshPings.slice(0, n);
}

export const GPS_PING_SOURCE_COPILOT = "copilot";
export const GPS_PING_SOURCE_SAMSARA = "samsara";
export const GPS_PING_SOURCE_PLATFORM_SCIENCE = "platform_science";
export const GPS_PING_SOURCE_GEOTAB = "geotab";

export const GPS_PING_SOURCE_IDS = [
  GPS_PING_SOURCE_COPILOT,
  GPS_PING_SOURCE_SAMSARA,
  GPS_PING_SOURCE_PLATFORM_SCIENCE,
  GPS_PING_SOURCE_GEOTAB,
];

/** UI labels for the Settings dropdown. */
export const GPS_PING_SOURCE_OPTIONS = [
  { id: GPS_PING_SOURCE_COPILOT, label: "CoPilot" },
  { id: GPS_PING_SOURCE_SAMSARA, label: "Samsara" },
  { id: GPS_PING_SOURCE_PLATFORM_SCIENCE, label: "Platform Science" },
  { id: GPS_PING_SOURCE_GEOTAB, label: "Geotab" },
];

export const DEFAULT_ELD_API_KEYS = {
  [GPS_PING_SOURCE_SAMSARA]: "",
  [GPS_PING_SOURCE_PLATFORM_SCIENCE]: "",
  [GPS_PING_SOURCE_GEOTAB]: "",
};

export function resolveGpsPingSource(id) {
  const key = String(id || GPS_PING_SOURCE_COPILOT).trim().toLowerCase();
  return GPS_PING_SOURCE_IDS.includes(key) ? key : GPS_PING_SOURCE_COPILOT;
}

export function isSimulatedEldSource(source) {
  const s = resolveGpsPingSource(source);
  return (
    s === GPS_PING_SOURCE_SAMSARA ||
    s === GPS_PING_SOURCE_PLATFORM_SCIENCE ||
    s === GPS_PING_SOURCE_GEOTAB
  );
}

export function eldApiKeyForSource(settings, source = settings?.gpsPingSource) {
  const s = resolveGpsPingSource(source);
  const keys = settings?.eldApiKeys || {};
  const val = keys[s];
  return typeof val === "string" && val.trim() ? val.trim() : "";
}

export function mergeEldApiKeys(existing = {}, patch) {
  const base = { ...DEFAULT_ELD_API_KEYS, ...(existing || {}) };
  if (!patch || typeof patch !== "object") return base;
  const next = { ...base };
  for (const id of [
    GPS_PING_SOURCE_SAMSARA,
    GPS_PING_SOURCE_PLATFORM_SCIENCE,
    GPS_PING_SOURCE_GEOTAB,
  ]) {
    if (patch[id] === undefined) continue;
    const v = typeof patch[id] === "string" ? patch[id].trim() : "";
    if (v) next[id] = v;
  }
  return next;
}

/**
 * Require a stored provider API key when the active source is a simulated ELD.
 * Empty patch values preserve keys already in `priorSettings`.
 */
export function validateGpsPingSettings(next, priorSettings = {}) {
  const source = resolveGpsPingSource(next.gpsPingSource);
  if (!isSimulatedEldSource(source)) return;
  const mergedKeys = mergeEldApiKeys(priorSettings.eldApiKeys, next.eldApiKeys);
  const effective = { ...next, eldApiKeys: mergedKeys, gpsPingSource: source };
  if (!eldApiKeyForSource(effective, source)) {
    const label =
      GPS_PING_SOURCE_OPTIONS.find((o) => o.id === source)?.label || source;
    throw new TrimbleError(`${label} API key is required when GPS Ping Source is ${label}`, {
      status: 400,
      service: "config",
    });
  }
}

function formatRrLocalTimestamp(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
}

export function coordSampleIndices(coordCount, step = SIMULATED_ROUTE_COORD_STEP) {
  if (!coordCount) return [];
  const indices = [];
  for (let i = 0; i < coordCount; i += step) indices.push(i);
  if (indices[indices.length - 1] !== coordCount - 1) {
    indices.push(coordCount - 1);
  }
  return indices;
}

/**
 * Build RR gpspings-shaped rows from a TM route path GeoJSON (flattened coordinates).
 */
export function deriveSimulatedRrPingsFromRoutePath(
  routePath,
  { baseTime = Date.now(), step = SIMULATED_ROUTE_COORD_STEP, provider = null } = {}
) {
  const coords = flattenRouteCoords(routePath);
  if (!coords.length) return [];
  const indices = coordSampleIndices(coords.length, step);
  const baseMs = typeof baseTime === "number" ? baseTime : Date.parse(baseTime);
  const t0 = Number.isFinite(baseMs) ? baseMs : Date.now();
  const pings = [];
  let pingNumber = 1;
  for (const idx of indices) {
    const [lon, lat] = coords[idx];
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const deviceMs = t0 + (pingNumber - 1) * 60_000;
    const ts = formatRrLocalTimestamp(new Date(deviceMs).toISOString());
    pings.push({
      PingNumber: pingNumber,
      Latitude: lat,
      Longitude: lon,
      Timestamp: ts,
      utcOffset: "+0000",
      Speed: 55,
      _simulatedEld: provider || true,
    });
    pingNumber += 1;
  }
  return pings;
}