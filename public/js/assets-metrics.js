/** Local calendar YYYY-MM-DD. */
export function localDateYmd(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Account Manager users → unique asset IDs (externalId on assignments).
 * Same rules as Plan asset picker.
 */
export function normalizeAssets(payload) {
  const rows = Array.isArray(payload) ? payload : payload?.users || payload?.data || [];
  const out = [];
  for (const user of rows) {
    const assignments = user.assignments || user.Assignments || [];
    if (Array.isArray(assignments) && assignments.length) {
      for (const a of assignments) {
        const id = a.externalId || a.ExternalId || a.assetId || a.tspDriverId;
        if (id) {
          out.push({
            id: String(id),
            label: `${id}${user.userName || user.name ? ` · ${user.userName || user.name}` : ""}`,
          });
        }
      }
    }
    const direct = user.externalId || user.ExternalId;
    if (direct) {
      out.push({
        id: String(direct),
        label: String(direct),
      });
    }
  }
  const seen = new Set();
  return out.filter((a) => {
    if (seen.has(a.id)) return false;
    seen.add(a.id);
    return true;
  });
}

function assetMatchesTrip(assetId, trip) {
  if (!assetId || !trip) return false;
  const id = String(assetId).toLowerCase();
  const candidates = [
    trip.assetId,
    trip.vehicleName,
    trip.vehicleId,
    trip.tspDriverId,
  ]
    .filter((v) => v != null && v !== "")
    .map((v) => String(v).toLowerCase());
  return candidates.some((c) => c === id || c.includes(id));
}

/**
 * Metrics assumptions (DESIGN §8.4):
 * - plannedRoutes: open Execute/local trips for the asset (status not Completed/Canceled).
 * - hasActiveDispatch: any Execute trip for the asset with RR status InProgress.
 * - executedToday: RR Review trips for local calendar day where vehicle matches asset and
 *   status is Completed (in-day = startTime or endTime on that YYYY-MM-DD).
 */
export function buildAssetRows({ assets, localTrips, executeTrips, reviewTrips, todayYmd }) {
  const openByAsset = new Map();
  const activeByAsset = new Set();
  const executedByAsset = new Map();

  const bump = (map, assetId, key) => {
    if (!map.has(assetId)) map.set(assetId, new Set());
    map.get(assetId).add(key);
  };

  for (const t of executeTrips || []) {
    const assetId = t.assetId != null ? String(t.assetId) : "";
    if (!assetId) continue;
    const status = String(t.status || "");
    if (status === "InProgress") activeByAsset.add(assetId);
    if (status !== "Completed" && status !== "Canceled") {
      const key = String(t.id || t.name || `${assetId}:${status}`);
      bump(openByAsset, assetId, key);
    }
  }

  for (const t of localTrips || []) {
    const assetId = t.assetId != null ? String(t.assetId) : "";
    if (!assetId) continue;
    const key = String(t.alkTripId || t.tmsTripId || t.name || assetId);
    const alreadyClosed = (executeTrips || []).some((ex) => {
      if (String(ex.id) !== String(t.alkTripId) && String(ex.name) !== String(t.name || t.tmsTripId)) {
        return false;
      }
      const st = String(ex.status || "");
      return st === "Completed" || st === "Canceled";
    });
    if (!alreadyClosed) bump(openByAsset, assetId, key);
  }

  for (const t of reviewTrips || []) {
    if (String(t.status) !== "Completed") continue;
    const startDay = t.startTime ? String(t.startTime).slice(0, 10) : "";
    const endDay = t.endTime ? String(t.endTime).slice(0, 10) : "";
    if (todayYmd && startDay !== todayYmd && endDay !== todayYmd) continue;
    for (const asset of assets || []) {
      if (!assetMatchesTrip(asset.id, t)) continue;
      const key = String(t.copilotTripId || t.externalTripId || t.id || `${asset.id}:ex`);
      bump(executedByAsset, asset.id, key);
    }
  }

  return (assets || []).map((a) => ({
    id: a.id,
    label: a.label || a.id,
    plannedRoutes: openByAsset.get(a.id)?.size || 0,
    hasActiveDispatch: activeByAsset.has(a.id),
    executedToday: executedByAsset.get(a.id)?.size || 0,
  }));
}
