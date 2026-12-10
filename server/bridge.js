/**
 * GPS bridge into Trip Management (DESIGN.md §7).
 *
 * **Simulated ELD** (Samsara / Platform Science / Geotab): sample planned route,
 * forward pings into TM POST /trip/gpsposition with cursor batching.
 *
 * **CoPilot:** tablet → TM positions are already authoritative. Bridge is a no-op
 * (no Route Reporter fetch, no TM forward). Execute live map uses Get GPS Coords only.
 * Review still lazy-loads RR for history.
 *
 * Legacy **RR → TM** path remains available only when gpsPingSource is neither CoPilot
 * nor a simulated ELD (no current product mode uses it).
 */

import * as store from "./store.js";
import * as trimble from "./trimble.js";
import { TrimbleError } from "./trimble.js";
import { acquire } from "./limiter.js";
import {
  convertRrPingToTmLocation,
  pingNumberOf,
  combineRrTimestamp,
  rrExternalId,
} from "./join.js";
import { resolveFullPlannedRoutePath } from "./planned-route.js";
import {
  deriveSimulatedTmLocationsFromRoutePath,
  isCopilotTmDirectSource,
  isSimulatedEldSource,
  resolveGpsPingSource,
  sliceSimulatedForwardBatch,
} from "./gps-ping-source.js";

export function pickPingList(gpsResponse) {
  if (!gpsResponse) return [];

  const topLevel =
    gpsResponse.gpsPings ||
    gpsResponse.GpsPings ||
    gpsResponse.pings ||
    gpsResponse.Pings;
  if (Array.isArray(topLevel) && topLevel.length) return topLevel;

  const dataPings = gpsResponse?.data?.gpsPings || gpsResponse?.data?.GpsPings;
  if (Array.isArray(dataPings) && dataPings.length) return dataPings;

  const results = Array.isArray(gpsResponse?.results)
    ? gpsResponse.results
    : Array.isArray(gpsResponse?.data?.results)
      ? gpsResponse.data.results
      : Array.isArray(gpsResponse)
        ? gpsResponse
        : [];
  const pings = [];
  for (const row of results) {
    if (!row || typeof row !== "object") continue;
    const lat = row.Latitude ?? row.latitude;
    const lon = row.Longitude ?? row.longitude;
    if (pingNumberOf(row) != null || (lat != null && lon != null)) {
      pings.push(row);
      continue;
    }
    const list =
      row.gpsPings ||
      row.GpsPings ||
      row.gpsPingList ||
      row.GpsPingList ||
      [];
    if (Array.isArray(list)) pings.push(...list);
  }
  // Some responses may return a flat list of pings.
  if (!pings.length && results.length && pingNumberOf(results[0]) != null) {
    return results;
  }
  return pings;
}

function sortPings(pings) {
  return [...pings].sort((a, b) => {
    const na = pingNumberOf(a);
    const nb = pingNumberOf(b);
    if (na != null && nb != null && na !== nb) return na - nb;
    const ta =
      Date.parse(
        combineRrTimestamp(
          a.Timestamp || a.timestamp,
          a.utcOffset || a.UtcOffset
        ) || 0
      ) || 0;
    const tb =
      Date.parse(
        combineRrTimestamp(
          b.Timestamp || b.timestamp,
          b.utcOffset || b.UtcOffset
        ) || 0
      ) || 0;
    return ta - tb;
  });
}

/**
 * KnownIssues #8/#14: page 0 can be HTTP 200 with zero rows while page 1 has data.
 * totalPages may be 0, 1, or unset — retry page 1 whenever page 0 has no pings.
 */
export function shouldFallbackGpspingsToPageOne({
  pagePings,
  pageNumber,
  usedStart,
} = {}) {
  return !(pagePings?.length > 0) && pageNumber === 0 && usedStart === 0;
}

/**
 * Fetch all pages of RR gpspings for a trip.
 * Docs sample pageNumber 0; search uses 1-based. We try startPage (default 0)
 * and if RR returns the known soft error, retry from 1.
 */
export async function fetchAllRrPings({
  copilotTripId,
  externalTripId,
  startPage = 0,
  maxPages = 50,
  rrGpsPingsFn,
} = {}) {
  const rrGpsPings = rrGpsPingsFn || trimble.rrGpsPings;
  const all = [];
  let pageNumber = startPage;
  let totalPages = null;
  let usedStart = startPage;

  for (let i = 0; i < maxPages; i++) {
    await acquire("gpspings");
    const body = { pageNumber };
    if (copilotTripId) body.copilotTripId = String(copilotTripId);
    else if (externalTripId) body.externalTripId = String(externalTripId);
    else throw new Error("fetchAllRrPings requires copilotTripId or externalTripId");

    let resp;
    try {
      resp = await rrGpsPings(body);
    } catch (err) {
      if (pageNumber === 0 && startPage === 0) {
        // Fall back to 1-based paging.
        pageNumber = 1;
        usedStart = 1;
        continue;
      }
      throw err;
    }

    const msg = String(resp?.responseMessage || "");
    if (/error fetching/i.test(msg) && pageNumber === 0) {
      pageNumber = 1;
      usedStart = 1;
      continue;
    }

    const pagePings = pickPingList(resp);

    if (shouldFallbackGpspingsToPageOne({ pagePings, pageNumber, usedStart })) {
      pageNumber = 1;
      usedStart = 1;
      continue;
    }

    all.push(...pagePings);

    totalPages = Number(resp?.totalPages);
    const current = Number(resp?.pageNumber);
    if (Number.isFinite(totalPages) && totalPages <= 1) break;
    if (Number.isFinite(totalPages) && Number.isFinite(current) && current + 1 < totalPages) {
      pageNumber = current + 1;
      continue;
    }
    // If totalPages unknown: stop when a page returns no pings (after first).
    if (!Number.isFinite(totalPages) && i > 0 && pagePings.length === 0) break;
    if (!Number.isFinite(totalPages) && pagePings.length === 0 && i === 0) break;
    if (Number.isFinite(totalPages) && (current + 1 >= totalPages || pagePings.length === 0)) break;
    if (!Number.isFinite(totalPages)) {
      if (!pagePings.length) break;
      pageNumber += 1;
      continue;
    }
    pageNumber += 1;
  }

  return { pings: sortPings(all), startPage: usedStart };
}

/**
 * Fetch RR pings: copilotTripId first, then externalTripId (PER-* join key) when empty.
 */
export async function fetchRrPingsWithFallback({
  copilotTripId,
  externalTripId,
  cursor,
  rrGpsPingsFn,
} = {}) {
  const opts = rrGpsPingsFn ? { rrGpsPingsFn } : {};
  const copilot = copilotTripId || cursor?.lastRrCopilotTripId || null;
  const external = externalTripId || cursor?.lastRrExternalTripId || null;

  if (!copilot && !external) {
    throw new Error("fetchRrPingsWithFallback requires copilotTripId or externalTripId");
  }

  let result;
  let fetchKey = null;
  if (copilot) {
    result = await fetchAllRrPings({ copilotTripId: copilot, ...opts });
    fetchKey = "copilot";
    if (!result.pings.length && external) {
      result = await fetchAllRrPings({ externalTripId: external, ...opts });
      fetchKey = result.pings.length ? "external" : "copilot";
    }
  } else {
    result = await fetchAllRrPings({ externalTripId: external, ...opts });
    fetchKey = "external";
  }

  return {
    ...result,
    fetchKey,
    resolvedCopilotTripId: copilot,
    resolvedExternalTripId: external,
  };
}

/**
 * When copilot + external still return zero pings, re-resolve ids via RR getTrip / join siblings.
 */
export async function fetchRrPingsDeepResolve({
  copilotTripId,
  externalTripId,
  siblingCopilotIds = [],
  rrGpsPingsFn,
  rrGetTripFn,
} = {}) {
  const getTrip = rrGetTripFn || trimble.rrGetTrip;
  const opts = rrGpsPingsFn ? { rrGpsPingsFn } : {};

  for (const siblingId of siblingCopilotIds) {
    if (!siblingId || String(siblingId) === String(copilotTripId)) continue;
    const attempt = await fetchAllRrPings({ copilotTripId: siblingId, ...opts });
    if (attempt.pings.length) {
      return {
        ...attempt,
        fetchKey: "sibling",
        resolvedCopilotTripId: String(siblingId),
        resolvedExternalTripId: externalTripId || null,
      };
    }
  }

  if (copilotTripId) {
    try {
      const detail = await getTrip(copilotTripId);
      const ext = rrExternalId(detail) || externalTripId;
      if (ext) {
        const attempt = await fetchAllRrPings({ externalTripId: String(ext), ...opts });
        if (attempt.pings.length) {
          return {
            ...attempt,
            fetchKey: "external",
            resolvedCopilotTripId: copilotTripId,
            resolvedExternalTripId: String(ext),
          };
        }
      }
    } catch {
      // getTrip is best-effort when gpspings are empty
    }
  }

  return null;
}

function rememberRrIdsOnCursor(alkTripId, { copilotTripId, externalTripId, pings } = {}) {
  if (!alkTripId || !pings?.length) return;
  const patch = {};
  if (copilotTripId) patch.lastRrCopilotTripId = String(copilotTripId);
  if (externalTripId) patch.lastRrExternalTripId = String(externalTripId);
  if (Object.keys(patch).length) store.setCursor(alkTripId, patch);
}

/**
 * Forward new RR pings for one joined / local trip into TM.
 *
 * @param {object} args
 * @param {string|number} args.alkTripId
 * @param {string} [args.tmsTripId]
 * @param {string} [args.name] join key / RR externalTripId
 * @param {string} [args.copilotTripId]
 * @param {string} [args.status] RR status — only InProgress is forwarded
 */
export async function bridgeTrip({
  alkTripId,
  tmsTripId,
  name,
  copilotTripId,
  status,
  force = false,
} = {}) {
  const id = String(alkTripId);
  const result = {
    alkTripId: id,
    name: name || null,
    status: status || null,
    fetched: 0,
    newPings: 0,
    forwarded: 0,
    skipped: false,
    skipReason: null,
    error: null,
    cursor: null,
    lastPingAt: null,
  };

  if (!force && String(status) !== "InProgress") {
    result.skipped = true;
    result.skipReason = "not_in_progress";
    return result;
  }

  const gpsPingSource = resolveGpsPingSource(store.getSettings().gpsPingSource);
  if (isCopilotTmDirectSource(gpsPingSource)) {
    result.skipped = true;
    result.skipReason = "copilot_tm_direct";
    result.cursor = store.getCursor(id);
    store.appendChange({
      tripId: id,
      action: "bridge_skip_copilot_tm",
      source: "bridge",
      detail: {
        gpsPingSource,
        note: "CoPilot posts to TM; RR bridge ingest skipped",
      },
    });
    return result;
  }

  const cursor = store.getCursor(id);
  const externalTripId = name || null;

  let pings;
  let simulatedEld = false;
  let resolvedCopilot = copilotTripId || cursor.lastRrCopilotTripId || null;
  let resolvedExternal = externalTripId || cursor.lastRrExternalTripId || null;
  try {
    if (isSimulatedEldSource(gpsPingSource)) {
      simulatedEld = true;
      const localTrip = store.getTrip(id);
      let liveTmPath = null;
      try {
        liveTmPath = await trimble.getRoutePathLatest(id);
      } catch {
        /* use local snapshot */
      }
      const { routePath } = resolveFullPlannedRoutePath({
        tmPath: liveTmPath,
        localTrip,
      });
      pings = deriveSimulatedTmLocationsFromRoutePath(routePath, {
        provider: gpsPingSource,
      });
      store.appendChange({
        tripId: id,
        action: "bridge_simulated_eld",
        source: "bridge",
        detail: {
          gpsPingSource,
          sampled: pings.length,
        },
      });
    } else {
      const fetched = await fetchRrPingsWithFallback({
        copilotTripId: resolvedCopilot,
        externalTripId: resolvedExternal,
        cursor,
      });
      pings = fetched.pings;
      resolvedCopilot = fetched.resolvedCopilotTripId;
      resolvedExternal = fetched.resolvedExternalTripId;
      rememberRrIdsOnCursor(id, {
        copilotTripId: resolvedCopilot,
        externalTripId: resolvedExternal,
        pings,
      });
    }
  } catch (err) {
    result.error = err?.message || String(err);
    store.appendChange({
      tripId: id,
      action: "bridge_error",
      source: "bridge",
      detail: { phase: "gpspings", error: result.error, status: err?.status },
    });
    return result;
  }

  result.fetched = pings.length;
  result.lastPingAt = lastPingAtFromPings(pings);
  const lastNum = Number(cursor.lastForwardedPingNumber) || 0;
  const fresh = pings.filter((p) => {
    const n = pingNumberOf(p);
    if (n != null) return n > lastNum;
    // No ping number: fall back to timestamp after lastForwardedAt.
    if (!cursor.lastForwardedAt) return true;
    const ts = Date.parse(
      combineRrTimestamp(p.Timestamp || p.timestamp, p.utcOffset || p.UtcOffset) || 0
    );
    return Number.isFinite(ts) && ts > Date.parse(cursor.lastForwardedAt);
  });
  const forwardPings = simulatedEld ? sliceSimulatedForwardBatch(fresh) : fresh;
  result.newPings = forwardPings.length;
  if (!forwardPings.length) {
    result.cursor = cursor;
    return result;
  }

  const locations = [];
  for (const ping of forwardPings) {
    if (simulatedEld) {
      if (!ping?.location?.coords) continue;
      locations.push({
        location: ping.location,
        pingNumber: ping.pingNumber ?? pingNumberOf(ping),
        raw: ping,
      });
      continue;
    }
    try {
      locations.push({
        location: convertRrPingToTmLocation(ping),
        pingNumber: pingNumberOf(ping),
        raw: ping,
      });
    } catch (err) {
      store.appendChange({
        tripId: id,
        action: "bridge_ping_skip",
        source: "bridge",
        detail: { error: err.message, pingNumber: pingNumberOf(ping) },
      });
    }
  }

  if (!locations.length) {
    result.cursor = cursor;
    return result;
  }

  // Send in time / ping order. Batch all accepted into one TM call; on region
  // rejection, fall back to one-at-a-time so earlier pings still advance.
  const tmBodyBase = {};
  if (tmsTripId) tmBodyBase.tmsTripId = String(tmsTripId);
  else tmBodyBase.tripId = Number(id) || id;

  let forwarded = 0;
  let lastAcceptedNumber = lastNum;
  let lastAcceptedAt = cursor.lastForwardedAt;

  async function sendLocations(chunk) {
    const body = {
      ...tmBodyBase,
      locations: chunk.map((c) => c.location),
    };
    return trimble.updateGpsPositions(body);
  }

  try {
    await sendLocations(locations);
    forwarded = locations.length;
    const last = locations[locations.length - 1];
    if (last.pingNumber != null) lastAcceptedNumber = last.pingNumber;
    lastAcceptedAt = last.location.deviceDT || new Date().toISOString();
  } catch (err) {
    // Region / validation rejections: try sequentially and keep going.
    const regionish =
      err instanceof TrimbleError ||
      /region|position|gps|invalid/i.test(String(err?.message || ""));
    if (!regionish) {
      result.error = err?.message || String(err);
      store.appendChange({
        tripId: id,
        action: "bridge_error",
        source: "bridge",
        detail: { phase: "gpsposition", error: result.error, status: err?.status },
      });
      return result;
    }
    for (const item of locations) {
      try {
        await sendLocations([item]);
        forwarded += 1;
        if (item.pingNumber != null) lastAcceptedNumber = item.pingNumber;
        lastAcceptedAt = item.location.deviceDT || new Date().toISOString();
      } catch (oneErr) {
        store.appendChange({
          tripId: id,
          action: "bridge_ping_rejected",
          source: "bridge",
          detail: {
            pingNumber: item.pingNumber,
            error: oneErr?.message || String(oneErr),
            status: oneErr?.status,
          },
        });
        // Keep going (DESIGN: log rejection and continue).
      }
    }
  }

  result.forwarded = forwarded;
  if (forwarded > 0) {
    const nextCursor = store.setCursor(id, {
      lastForwardedPingNumber: lastAcceptedNumber,
      lastForwardedAt: lastAcceptedAt,
      lastRrCopilotTripId: resolvedCopilot || cursor.lastRrCopilotTripId || null,
      lastRrExternalTripId: resolvedExternal || cursor.lastRrExternalTripId || null,
    });
    result.cursor = nextCursor;
    store.appendChange({
      tripId: id,
      action: "bridge_forward",
      source: "bridge",
      detail: {
        forwarded,
        lastForwardedPingNumber: lastAcceptedNumber,
        externalTripId: externalTripId || rrExternalId({ externalTripId }),
        copilotTripId: copilotTripId || null,
      },
    });
  } else {
    result.cursor = cursor;
  }

  return result;
}

/**
 * Bridge every InProgress joined trip. Returns per-trip results.
 */
export async function bridgeInProgressTrips(joinedTrips) {
  const results = [];
  for (const trip of joinedTrips || []) {
    if (String(trip.status) !== "InProgress") continue;
    const local = trip.id ? store.getTrip(trip.id) : null;
    const r = await bridgeTrip({
      alkTripId: trip.id,
      tmsTripId: local?.tmsTripId || trip.name,
      name: trip.name,
      copilotTripId: trip.rr?.copilotTripId || null,
      status: trip.status,
    });
    results.push(r);
  }
  return results;
}

export function lastPingAtFromPings(pings) {
  if (!pings?.length) return null;
  const sorted = sortPings(pings);
  const ping = sorted[sorted.length - 1];
  const ts =
    ping.Timestamp ||
    ping.timestamp ||
    ping.deviceDT ||
    ping.DeviceDT ||
    ping.location?.deviceDT;
  if (!ts) return null;
  const offset = ping.utcOffset || ping.UtcOffset;
  if (!offset) return String(ts);
  return combineRrTimestamp(ts, offset) || null;
}
