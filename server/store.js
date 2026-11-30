import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveMapStyleId } from "./map-style.js";
import {
  DEFAULT_ELD_API_KEYS,
  mergeEldApiKeys,
  resolveGpsPingSource,
  validateGpsPingSettings,
} from "./gps-ping-source.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "..", "data");
const STORE_PATH = path.join(DATA_DIR, "per.json");
const CHANGELOG_CAP = 5000;

const DEFAULT_STORE = {
  settings: {
    refreshIntervalSec: 300,
    units: "miles",
    defaultAssetId: "Test_PRE",
    mapStyle: "TRANSPORTATION",
    gpsPingSource: "copilot",
    eldApiKeys: { ...DEFAULT_ELD_API_KEYS },
  },
  trips: {},
  cursors: {},
  changelog: [],
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function writeStore(store) {
  ensureDataDir();
  const tmp = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmp, `${JSON.stringify(store, null, 2)}\n`, "utf8");
  fs.renameSync(tmp, STORE_PATH);
}

function ensureStore() {
  ensureDataDir();
  if (!fs.existsSync(STORE_PATH)) {
    writeStore(structuredClone(DEFAULT_STORE));
  }
}

function readStore() {
  ensureStore();
  const raw = fs.readFileSync(STORE_PATH, "utf8");
  try {
    const parsed = JSON.parse(raw);
    const settings = { ...DEFAULT_STORE.settings, ...(parsed.settings || {}) };
    settings.gpsPingSource = resolveGpsPingSource(settings.gpsPingSource);
    settings.eldApiKeys = mergeEldApiKeys(DEFAULT_STORE.settings.eldApiKeys, settings.eldApiKeys);
    return {
      settings,
      trips: parsed.trips || {},
      cursors: parsed.cursors || {},
      changelog: Array.isArray(parsed.changelog) ? parsed.changelog : [],
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

export function getSettings() {
  return readStore().settings;
}

export function updateSettings(patch) {
  const store = readStore();
  const prior = store.settings;
  const next = { ...patch };
  if (next.mapStyle != null) {
    next.mapStyle = resolveMapStyleId(next.mapStyle);
  }
  if (next.gpsPingSource != null) {
    next.gpsPingSource = resolveGpsPingSource(next.gpsPingSource);
  }
  const mergedKeys = mergeEldApiKeys(prior.eldApiKeys, next.eldApiKeys);
  const candidate = { ...prior, ...next, eldApiKeys: mergedKeys };
  validateGpsPingSettings(candidate, prior);
  store.settings = {
    ...prior,
    ...next,
    eldApiKeys: mergedKeys,
    gpsPingSource: resolveGpsPingSource(candidate.gpsPingSource),
  };
  writeStore(store);
  return store.settings;
}

export function getTrip(alkTripId) {
  return readStore().trips[String(alkTripId)] || null;
}

export function listTrips() {
  return Object.values(readStore().trips);
}

export function upsertTrip(trip) {
  const store = readStore();
  const id = String(trip.alkTripId);
  store.trips[id] = {
    ...(store.trips[id] || {}),
    ...trip,
    alkTripId: id,
  };
  writeStore(store);
  return store.trips[id];
}

export function removeTrip(alkTripId) {
  const store = readStore();
  const id = String(alkTripId);
  const removed = store.trips[id] || null;
  delete store.trips[id];
  delete store.cursors[id];
  writeStore(store);
  return removed;
}

export function getCursor(alkTripId) {
  return (
    readStore().cursors[String(alkTripId)] || {
      lastForwardedPingNumber: 0,
      lastForwardedAt: null,
      lastRrCopilotTripId: null,
      lastRrExternalTripId: null,
    }
  );
}

export function setCursor(alkTripId, cursor) {
  const store = readStore();
  const id = String(alkTripId);
  store.cursors[id] = { ...getCursor(id), ...cursor };
  writeStore(store);
  return store.cursors[id];
}

export function appendChange({ tripId, action, source, detail }) {
  const store = readStore();
  store.changelog.push({
    at: new Date().toISOString(),
    tripId: tripId != null ? String(tripId) : null,
    action,
    source: source || "per",
    detail: detail ?? null,
  });
  if (store.changelog.length > CHANGELOG_CAP) {
    store.changelog = store.changelog.slice(-CHANGELOG_CAP);
  }
  writeStore(store);
  return store.changelog[store.changelog.length - 1];
}

export function getChangelog({ tripId, limit = 100 } = {}) {
  let rows = readStore().changelog;
  if (tripId != null) {
    const id = String(tripId);
    rows = rows.filter((r) => r.tripId === id);
  }
  return rows.slice(-limit);
}

export function storePath() {
  return STORE_PATH;
}
