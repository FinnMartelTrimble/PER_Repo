/**
 * Shared Plan / Review list rules (client + node tests).
 */

/** Trip still belongs on the Plan tab (not dispatched to an asset). */
export function isPlanDrawerTrip(trip) {
  if (String(trip?.assetId ?? "").trim()) return false;
  if (trip?.dispatchedAt) return false;
  return true;
}