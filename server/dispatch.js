/**
 * CoPilot dispatch stop shaping (DESIGN.md D15).
 *
 * CoPilot uses device GPS as the trip origin. If PER dispatches the planned
 * Origin stop, CoPilot builds GPS → Origin → Destination. Drop the planned
 * origin on dispatch; keep destination and any real intermediate stops.
 */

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

function isOriginStop(stop) {
  return String(stop?.stopType || stop?.StopType || "").toLowerCase() === "origin";
}

/**
 * Remove the planned origin. Prefer stopType Origin; else drop index 0.
 * Does not mutate the input array.
 */
export function dropPlannedOrigin(stops) {
  if (!Array.isArray(stops) || stops.length === 0) return [];
  const originIdx = stops.findIndex(isOriginStop);
  const dropAt = originIdx >= 0 ? originIdx : 0;
  return stops.filter((_, i) => i !== dropAt);
}

/**
 * Build TM Modify stop payload for CoPilot dispatch.
 * Single remaining stop is always Destination (never Origin).
 * With 2+: first Origin, last Destination, middle Work — matching TM shape
 * while the planned Plan origin is already removed.
 */
export function toDispatchModifyStop(stop, index, total) {
  const { lat, lon } = coordsOfStop(stop);
  const label = labelOfStop(stop);
  const address = addressOfStop(stop);
  const plannedDuration =
    stop.plannedDuration ?? stop.PlannedDuration ?? stop.dwellMinutes ?? 0;
  let stopType;
  if (total <= 1) {
    stopType = "Destination";
  } else if (index === 0) {
    stopType = "Origin";
  } else if (index === total - 1) {
    stopType = "Destination";
  } else {
    stopType = "Work";
  }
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
  const status = stop.stopStatus || stop.StopStatus;
  if (status) out.stopStatus = status;
  return out;
}

/**
 * Stops to send on dispatch Modify: planned origin omitted; remaining remapped.
 * Returns { stops, droppedOrigin } or { error } when nothing usable remains.
 */
export function stopsForCopilotDispatch(plannedStops) {
  const remaining = dropPlannedOrigin(plannedStops);
  if (!remaining.length) {
    return { error: "Dispatch needs a destination after dropping the planned origin" };
  }
  for (const s of remaining) {
    const { lat, lon } = coordsOfStop(s);
    if (lat == null || lon == null || Number.isNaN(lat) || Number.isNaN(lon)) {
      return { error: "Dispatch stops need lat/lon after dropping the planned origin" };
    }
  }
  return {
    droppedOrigin: true,
    stops: remaining.map((s, i) => toDispatchModifyStop(s, i, remaining.length)),
  };
}

function pickTripField(trip, ...keys) {
  if (!trip) return undefined;
  for (const k of keys) {
    const v = trip[k];
    if (v !== undefined && v !== null && v !== "") return v;
  }
  return undefined;
}

/**
 * Join key fields to repeat on TM Modify (OpenAPI ModifyTrip.name / tmsTripId).
 * CoPilot Integration uses these for Route Reporter externalTripId (DESIGN D5).
 */
export function modifyTripJoinKeys(tmTrip, localTrip) {
  const tmsTripId =
    pickTripField(tmTrip, "tmsTripId", "TmsTripId") || localTrip?.tmsTripId || null;
  const name =
    pickTripField(tmTrip, "name", "Name") ||
    tmsTripId ||
    localTrip?.name ||
    localTrip?.tmsTripId ||
    null;
  return { name, tmsTripId: tmsTripId || name };
}

/**
 * TM issues separate notifications for stop changes vs driver assignment. One Modify
 * that drops the planned origin (D15) and sets tspDriverId together lets the
 * origin-drop notification override the driver-added signal on CoPilot when the
 * tablet is open during plan/dispatch (TM PO). Dispatch therefore uses two calls.
 */

/** Step 1: origin drop only — reshaped stops + join keys, no tspDriverId. */
export function buildDispatchOriginDropPayload({ tripId, stops, tmTrip, localTrip } = {}) {
  const { name, tmsTripId } = modifyTripJoinKeys(tmTrip, localTrip);
  const body = {
    tripId: Number(tripId) || tripId,
    stops,
  };
  if (name) body.name = String(name);
  if (tmsTripId) body.tmsTripId = String(tmsTripId);
  return body;
}

/**
 * Step 2: assign asset. Repeat join keys here — CoPilot Integration often surfaces
 * Route Reporter from the driver-assignment modify, not the stop reshape alone.
 */
export function buildDispatchAssignAssetPayload({
  tripId,
  assetId,
  tmTrip,
  localTrip,
} = {}) {
  const { name, tmsTripId } = modifyTripJoinKeys(tmTrip, localTrip);
  const body = {
    tripId: Number(tripId) || tripId,
    tspDriverId: assetId,
  };
  if (name) body.name = String(name);
  if (tmsTripId) body.tmsTripId = String(tmsTripId);
  return body;
}

/**
 * Run CoPilot dispatch Modify sequence in TM-notification-safe order.
 * @param { (body: object) => Promise<unknown> } modifyTrip
 */
export async function runTwoStepCopilotDispatchModifies({
  tripId,
  assetId,
  stops,
  tmTrip,
  localTrip,
  modifyTrip,
} = {}) {
  await modifyTrip(
    buildDispatchOriginDropPayload({ tripId, stops, tmTrip, localTrip })
  );
  await modifyTrip(
    buildDispatchAssignAssetPayload({ tripId, assetId, tmTrip, localTrip })
  );
}

/** Execute insert/replace Modify — same join-key preservation as dispatch. */
export function buildExecuteModifyPayload({ tripId, stops, tmTrip, localTrip } = {}) {
  const { name, tmsTripId } = modifyTripJoinKeys(tmTrip, localTrip);
  const body = {
    tripId: Number(tripId) || tripId,
    stops,
  };
  if (name) body.name = String(name);
  if (tmsTripId) body.tmsTripId = String(tmsTripId);
  return body;
}
