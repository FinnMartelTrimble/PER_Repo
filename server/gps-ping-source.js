/**
 * ELD GPS ping source settings and dev simulation (PER Known Issues: no live Samsara/PS/Geotab yet).
 *
 * **CoPilot (default):** the tablet posts positions to Trip Management directly. Execute live
 * map reads TM Get GPS Coords; the RR → TM bridge must not fetch Route Reporter gpspings.
 * Review still lazy-loads RR for historical routes.
 *
 * **Simulated ELD (Samsara / Platform Science / Geotab):** PER does not call those APIs yet.
 * Instead it samples the full Trip Management / local planned route path at evenly spaced
 * arc-length fractions (~25 slots) and the bridge forwards one TM-shaped location per
 * cycle via POST /trip/gpsposition (OpenAPI: locations[].coords.lat/lon, deviceDT).
 * Route Reporter is not used for simulation (RR remains CoPilot ingest / review only).
 */

import { flattenRouteCoords } from "../public/js/map.js";
import { TrimbleError } from "./trimble.js";

/** Match TM OpenAPI coord string precision (see join.formatCoord). */
function formatCoord(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  let s = n.toFixed(6);
  s = s.replace(/(\.\d{4,}?)0+$/, "$1");
  const decimals = (s.split(".")[1] || "").length;
  if (decimals < 4) s = n.toFixed(4);
  return s;
}

/** Target simulated ping slots spread along route arc length (not a hard cap at runtime). */
export const SIMULATED_ROUTE_PING_TARGET = 25;

/** Forward at most this many simulated pings per bridge cycle (progressive truck motion). */
export const SIMULATED_PINGS_PER_BRIDGE_CYCLE = 1;

/** @deprecated Fixed index step; replaced by arc-length sampling for short routes. */
export const SIMULATED_ROUTE_COORD_STEP = 300;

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

/** CoPilot mode: TM is the live GPS source of truth (no RR bridge ingest). */
export function isCopilotTmDirectSource(source) {
  return resolveGpsPingSource(source) === GPS_PING_SOURCE_COPILOT;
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

function haversineMeters(lon1, lat1, lon2, lat2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(Math.min(1, a)));
}

/** Initial bearing from (lon1,lat1) to (lon2,lat2), degrees 0–359. */
function bearingDegrees(lon1, lat1, lon2, lat2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const toDeg = (rad) => (rad * 180) / Math.PI;
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δλ = toRad(lon2 - lon1);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

/** Vertex index at or after `targetMeters` along cumulative segment lengths. */
function indexAtArcMeters(segLen, targetMeters) {
  if (!segLen.length) return 0;
  let along = 0;
  for (let i = 0; i < segLen.length; i++) {
    const next = along + segLen[i];
    if (next >= targetMeters || i === segLen.length - 1) {
      return targetMeters <= along ? i : i + 1;
    }
    along = next;
  }
  return segLen.length;
}

/**
 * Evenly spaced samples by driven distance: index j uses arc fraction j/(k-1).
 * Short routes get ~targetCount pings spread across the whole path instead of every 300th vertex.
 */
export function routePathEvenSampleIndices(
  coords,
  targetCount = SIMULATED_ROUTE_PING_TARGET
) {
  if (!coords?.length) return [];
  if (coords.length === 1) return [0];
  const segLen = [];
  let total = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const [lon1, lat1] = coords[i];
    const [lon2, lat2] = coords[i + 1];
    const len = haversineMeters(lon1, lat1, lon2, lat2);
    segLen.push(len);
    total += len;
  }
  const k = Math.max(2, Math.min(targetCount, coords.length));
  const indices = [];
  for (let j = 0; j < k; j++) {
    const target =
      total <= 0
        ? 0
        : k === 1
          ? 0
          : (total * j) / (k - 1);
    indices.push(indexAtArcMeters(segLen, target));
  }
  const out = [];
  for (const idx of indices) {
  if (out[out.length - 1] !== idx) out.push(idx);
  }
  return out;
}

/** @deprecated Use {@link routePathEvenSampleIndices} for simulation. */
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
 * Build TM POST /trip/gpsposition location slots from a planned route path GeoJSON.
 * Each slot carries `pingNumber` for bridge cursor progress (one slot forwarded per cycle).
 */
export function deriveSimulatedTmLocationsFromRoutePath(
  routePath,
  {
    baseTime = Date.now(),
    pingTarget = SIMULATED_ROUTE_PING_TARGET,
    provider = null,
  } = {}
) {
  const coords = flattenRouteCoords(routePath);
  if (!coords.length) return [];
  const indices = routePathEvenSampleIndices(coords, pingTarget);
  const baseMs = typeof baseTime === "number" ? baseTime : Date.parse(baseTime);
  const t0 = Number.isFinite(baseMs) ? baseMs : Date.now();
  const slots = [];
  let pingNumber = 1;
  let prevLon = null;
  let prevLat = null;
  for (const idx of indices) {
    const [lon, lat] = coords[idx];
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    const latStr = formatCoord(lat);
    const lonStr = formatCoord(lon);
    if (latStr == null || lonStr == null) continue;
    const deviceMs = t0 + (pingNumber - 1) * 60_000;
    const location = {
      coords: { lat: latStr, lon: lonStr },
      deviceDT: new Date(deviceMs).toISOString(),
      speed: 55,
    };
    if (prevLon != null && prevLat != null) {
      location.heading = Math.round(bearingDegrees(prevLon, prevLat, lon, lat));
    }
    slots.push({
      pingNumber,
      location,
      _simulatedEld: provider || true,
    });
    prevLon = lon;
    prevLat = lat;
    pingNumber += 1;
  }
  return slots;
}