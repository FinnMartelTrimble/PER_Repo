/**
 * RR poller (DESIGN.md §7 step / D6).
 * On the refresh timer or on demand: list known + company trips, search RR,
 * join, run the bridge for InProgress trips, refresh TM for ETA, broadcast SSE.
 */

import * as store from "./store.js";
import * as trimble from "./trimble.js";
import { acquire, limiterStats } from "./limiter.js";
import {
  indexRrByExternalId,
  joinTrips,
  buildJoinedTripView,
  deriveOffRoute,
  fetchExecuteSignalLastPingAt,
  rrTripId,
  rrExternalId,
  rrStatus,
  tmJoinName,
} from "./join.js";
import { bridgeTrip } from "./bridge.js";

const RR_MAX_RANGE_DAYS = 32;

let timer = null;
let running = false;
let broadcastFn = () => {};
let started = false;

/** Serializes polls so Refresh never returns a stale deferred cache hit. */
let pollChain = Promise.resolve();
/** Shared in-flight refresh so concurrent Refresh clicks coalesce to one poll. */
let pendingRefresh = null;

const health = {
  lastStartedAt: null,
  lastFinishedAt: null,
  lastDurationMs: null,
  lastError: null,
  lastSummary: null,
  nextRefreshAt: null,
  refreshIntervalSec: 300,
  inFlight: false,
};

/** Last successful joined trip list for Execute UI (DESIGN §8.2). */
let lastJoinedTrips = [];

function defaultDateWindow(days = 7) {
  const end = new Date();
  const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000);
  return { startDate: start.toISOString(), endDate: end.toISOString() };
}

function rrDateWindow(days = 7) {
  const end = new Date();
  const start = new Date(end.getTime() - Math.min(days, RR_MAX_RANGE_DAYS) * 24 * 60 * 60 * 1000);
  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
}

/**
 * Paginate RR search — same strategy as Review (KnownIssues #8 / #14):
 * try page 0 first (live account returns trips there); on soft-error fall back to 1.
 */
export async function searchAllRrTrips({
  startDate,
  endDate,
  maxPages = 20,
  startPage = 0,
} = {}) {
  const window = startDate && endDate ? { startDate, endDate } : rrDateWindow(7);
  const trips = [];
  let pageNumber = startPage;
  let totalPages = 1;
  let usedStart = startPage;
  let softError = null;

  for (let i = 0; i < maxPages; i++) {
    await acquire("search");
    const resp = await trimble.rrSearch({
      ...window,
      pageNumber,
    });
    const msg = String(resp?.responseMessage || "");
    if (/error fetching trips from database/i.test(msg)) {
      if (pageNumber === startPage && startPage === 0) {
        // Fall back to 1-based paging (historical KnownIssues #8 path).
        pageNumber = 1;
        usedStart = 1;
        softError = msg;
        continue;
      }
      throw new Error(`RR search page ${pageNumber}: ${msg}`);
    }
    const page = Array.isArray(resp?.results)
      ? resp.results
      : Array.isArray(resp)
        ? resp
        : [];
    trips.push(...page);
    const reportedPages = Number(resp?.totalPages);
    totalPages = Number.isFinite(reportedPages) ? reportedPages : 1;

    const next = pageNumber + 1;
    // When 0-based, totalPages is count of pages; last index is totalPages-1.
    if (usedStart === 0) {
      if (next >= totalPages) break;
    } else if (pageNumber >= totalPages) {
      break;
    }
    if (!page.length && i > 0) break;
    pageNumber = next;
  }
  return { trips, window, startPage: usedStart, softError, totalPages };
}

async function listTmCompanyTrips() {
  const { startDate, endDate } = defaultDateWindow(7);
  try {
    const remote = await trimble.listCompanyTrips({
      startDate,
      endDate,
      pageNumber: 1,
      pageSize: 100,
    });
    return Array.isArray(remote) ? remote : [];
  } catch (err) {
    console.error("[poller] company trips failed:", err.message);
    return [];
  }
}

function mergeTmUniverse(localTrips, companyTrips) {
  const byId = new Map();
  for (const t of companyTrips || []) {
    const id = t?.alkTripId != null ? String(t.alkTripId) : null;
    if (!id) continue;
    byId.set(id, { ...t });
  }
  for (const t of localTrips || []) {
    const id = t?.alkTripId != null ? String(t.alkTripId) : null;
    if (!id) continue;
    const existing = byId.get(id) || {};
    byId.set(id, {
      ...existing,
      ...t,
      name: t.name || existing.name || "",
      tmsTripId: t.tmsTripId || existing.tmsTripId,
      tspDriverId: t.assetId || existing.tspDriverId,
      alkTripId: id,
    });
  }
  return [...byId.values()].filter((t) => tmJoinName(t));
}

async function fetchOffRouteFlag(trip) {
  if (!trip.rr?.copilotTripId && !trip.rr?.externalTripId) return false;
  try {
    await acquire("road_events");
    const body = { pageNumber: 0 };
    if (trip.rr.copilotTripId) body.copilotTripId = String(trip.rr.copilotTripId);
    else body.externalTripId = String(trip.rr.externalTripId);
    let resp = await trimble.rrRoadEvents(body);
    if (/error fetching/i.test(String(resp?.responseMessage || ""))) {
      body.pageNumber = 1;
      await acquire("road_events");
      resp = await trimble.rrRoadEvents(body);
    }
    return deriveOffRoute(resp?.results || resp);
  } catch (err) {
    console.warn("[poller] road_events", trip.name, err.message);
    return false;
  }
}

function withDerivedFields(trip, { offRoute = false, lastPingAt = null } = {}) {
  const refreshIntervalSec = store.getSettings().refreshIntervalSec || 300;
  const listStatus =
    trip.status != null && String(trip.status).trim() !== "" ? String(trip.status).trim() : "";
  const view = buildJoinedTripView({
    tmTrip: {
      alkTripId: trip.id,
      name: trip.name,
      tspDriverId: trip.assetId,
      stops: trip.stops,
    },
    localTrip: trip.id ? store.getTrip(trip.id) : null,
    rrTrip: trip.rr
      ? {
          tripID: trip.rr.copilotTripId,
          externalTripID: trip.rr.externalTripId,
          status:
            listStatus && listStatus !== "Awaiting CoPilot" ? listStatus : null,
          startTime: trip.rr.startTime,
          oorDistance: trip.oorMiles,
        }
      : null,
    rrSiblings: (trip.rr?.siblings || []).map((s) => ({
      tripID: s.copilotTripId,
      status: s.status,
      startTime: s.startTime,
    })),
    offRoute,
    lastPingAt,
    refreshIntervalSec,
  });
  let merged = view;
  if (
    listStatus &&
    listStatus !== "Awaiting CoPilot" &&
    merged.status === "Awaiting CoPilot"
  ) {
    merged = { ...merged, status: listStatus };
  }
  return trip.origin?.departed ? { ...merged, origin: trip.origin } : merged;
}

/**
 * One full poll cycle body (must only run one at a time — see enqueuePoll).
 */
async function executePoll({ reason = "timer" } = {}) {
  running = true;
  health.inFlight = true;
  health.lastStartedAt = new Date().toISOString();
  health.lastError = null;
  const t0 = Date.now();

  const summary = {
    reason,
    tmTrips: 0,
    rrTrips: 0,
    joined: 0,
    awaitingCopilot: 0,
    inProgress: 0,
    bridged: 0,
    pingsForwarded: 0,
    errors: [],
  };

  let outcome;
  let joinedForBroadcast = [];

  try {
    if (!trimble.hasApiKey()) {
      throw new Error("TRIMBLE_API_KEY is not set");
    }

    const settings = store.getSettings();
    health.refreshIntervalSec = settings.refreshIntervalSec || 300;

    const local = store.listTrips();
    const company = await listTmCompanyTrips();
    const tmUniverse = mergeTmUniverse(local, company);
    summary.tmTrips = tmUniverse.length;

    // Refresh TM details for ETA on known trips (best-effort).
    const detailed = [];
    for (const t of tmUniverse) {
      try {
        const full = await trimble.getTrip(t.alkTripId);
        detailed.push({ ...t, ...full, name: full?.name || t.name });
      } catch (err) {
        detailed.push(t);
        summary.errors.push({ tripId: t.alkTripId, phase: "getTrip", error: err.message });
      }
    }

    const {
      trips: rrTrips,
      window,
      startPage: rrStartPage,
      softError: rrSoftError,
    } = await searchAllRrTrips();
    summary.rrTrips = rrTrips.length;
    summary.rrWindow = window;
    summary.rrStartPage = rrStartPage;
    if (rrSoftError) summary.rrSoftError = rrSoftError;
    const rrIndex = indexRrByExternalId(rrTrips);

    const joinedBase = joinTrips(detailed, rrIndex, {
      refreshIntervalSec: health.refreshIntervalSec,
    });
    summary.joined = joinedBase.length;
    summary.awaitingCopilot = joinedBase.filter((j) => j.status === "Awaiting CoPilot").length;
    summary.inProgress = joinedBase.filter((j) => j.status === "InProgress").length;

    const joined = [];
    for (const trip of joinedBase) {
      const offRoute = trip.rr ? await fetchOffRouteFlag(trip) : false;
      let lastPingAt = null;

      if (String(trip.status) === "InProgress" && trip.id) {
        const localRec = store.getTrip(trip.id);
        try {
          const r = await bridgeTrip({
            alkTripId: trip.id,
            tmsTripId: localRec?.tmsTripId || trip.name,
            name: trip.name,
            copilotTripId: trip.rr?.copilotTripId || null,
            status: trip.status,
          });
          summary.bridged += 1;
          summary.pingsForwarded += r.forwarded || 0;
          if (r.error) summary.errors.push({ tripId: trip.id, phase: "bridge", error: r.error });
        } catch (err) {
          summary.errors.push({ tripId: trip.id, phase: "bridge", error: err.message });
        }
        try {
          lastPingAt = await fetchExecuteSignalLastPingAt({
            alkTripId: trip.id,
            tmsTripId: localRec?.tmsTripId || trip.name,
            getGpsCoords: trimble.getGpsCoords,
            getGpsCoordsByTmsTripId: trimble.getGpsCoordsByTmsTripId,
          });
        } catch (err) {
          summary.errors.push({ tripId: trip.id, phase: "tmGpsSignal", error: err.message });
        }
      }

      joined.push(withDerivedFields(trip, { offRoute, lastPingAt }));
    }
    joinedForBroadcast = joined;
    lastJoinedTrips = joined;

    store.appendChange({
      tripId: null,
      action: "poll",
      source: "poller",
      detail: {
        reason,
        tmTrips: summary.tmTrips,
        rrTrips: summary.rrTrips,
        joined: summary.joined,
        inProgress: summary.inProgress,
        pingsForwarded: summary.pingsForwarded,
        errorCount: summary.errors.length,
      },
    });

    health.lastSummary = summary;
    health.lastFinishedAt = new Date().toISOString();
    health.lastDurationMs = Date.now() - t0;

    console.log(
      `[poller] ${reason} tm=${summary.tmTrips} rr=${summary.rrTrips} joined=${summary.joined} inProgress=${summary.inProgress} forwarded=${summary.pingsForwarded} ${health.lastDurationMs}ms`
    );

    outcome = { ok: true, summary, trips: joined };
  } catch (err) {
    health.lastError = err?.message || String(err);
    health.lastFinishedAt = new Date().toISOString();
    health.lastDurationMs = Date.now() - t0;
    summary.errors.push({ phase: "poll", error: health.lastError });
    health.lastSummary = summary;
    console.error("[poller] failed:", health.lastError);
    store.appendChange({
      tripId: null,
      action: "poll_error",
      source: "poller",
      detail: { reason, error: health.lastError },
    });
    outcome = { ok: false, error: health.lastError, summary };
  } finally {
    running = false;
    health.inFlight = false;
    scheduleNext();
  }

  const snap = getPollHealth();
  broadcastFn("poll", {
    at: health.lastFinishedAt,
    summary,
    trips: outcome?.ok ? joinedForBroadcast : undefined,
    error: outcome?.error,
    health: snap,
  });
  return { ...outcome, health: snap };
}

/**
 * Queue a poll behind any in-flight work so Refresh always re-searches RR
 * instead of returning `{ deferred: true }` with a stale joined cache.
 */
function enqueuePoll(reason) {
  const job = pollChain.then(() => executePoll({ reason }));
  pollChain = job.then(
    () => {},
    () => {}
  );
  return job;
}

/**
 * One full poll cycle.
 * Timer ticks skip when a poll is already running/queued (no backlog).
 * refresh_now is always enqueued and waits its turn (see refreshNow).
 */
export async function runPoll({ reason = "timer" } = {}) {
  if (reason !== "refresh_now" && (running || health.inFlight)) {
    return { deferred: true, reason: "already_running", health: getPollHealth() };
  }
  return enqueuePoll(reason);
}

function clearTimer() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
}

function scheduleNext() {
  clearTimer();
  if (!started) {
    health.nextRefreshAt = null;
    return;
  }
  const sec = Math.max(30, Number(store.getSettings().refreshIntervalSec) || 300);
  health.refreshIntervalSec = sec;
  const next = Date.now() + sec * 1000;
  health.nextRefreshAt = new Date(next).toISOString();
  timer = setTimeout(() => {
    runPoll({ reason: "timer" }).catch((err) => console.error("[poller]", err));
  }, sec * 1000);
  if (typeof timer.unref === "function") timer.unref();
}

export function startPoller({ broadcast } = {}) {
  if (typeof broadcast === "function") broadcastFn = broadcast;
  started = true;
  scheduleNext();
  console.log(
    `[poller] started interval=${health.refreshIntervalSec || store.getSettings().refreshIntervalSec}s`
  );
  return getPollHealth();
}

export function stopPoller() {
  started = false;
  clearTimer();
  health.nextRefreshAt = null;
}

/** Apply a new refresh interval (from settings) and reschedule. */
export function reschedulePoller() {
  if (!started) return getPollHealth();
  scheduleNext();
  return getPollHealth();
}

export function getPollHealth() {
  const limiter = limiterStats();
  const waiting = Object.values(limiter).reduce((n, b) => n + (b.waiting || 0), 0);
  return {
    ...health,
    limiter,
    limiterWaiting: waiting,
    started,
  };
}

/**
 * On-demand refresh for Execute / shell.
 * Concurrent callers share one queued poll so the UI never gets a deferred
 * empty payload while a timer poll is mid-flight (stale "Awaiting CoPilot").
 */
export function refreshNow() {
  if (pendingRefresh) return pendingRefresh;
  pendingRefresh = enqueuePoll("refresh_now").finally(() => {
    pendingRefresh = null;
  });
  return pendingRefresh;
}

/** Cached joined trips from the last successful poll (may be empty). */
export function getLastJoinedTrips() {
  return lastJoinedTrips;
}

export function findJoinedTrip(alkTripId) {
  const id = String(alkTripId);
  return lastJoinedTrips.find((t) => String(t.id) === id) || null;
}

// Re-export small helpers used by routes/tests.
export { rrTripId, rrExternalId, rrStatus };
