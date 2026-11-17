import { flattenRouteCoords } from "../public/js/map.js";

/** True when TM route-path GeoJSON has at least one coordinate. */
export function routePathHasGeometry(routePath) {
  return flattenRouteCoords(routePath).length > 0;
}

/**
 * Choose planned path for Execute focus: live TM route path, else local snapshot.
 */
export function resolvePlannedPathForFocus({ tmPath, localTrip, tmError = null } = {}) {
  let plannedPath = routePathHasGeometry(tmPath) ? tmPath : null;
  let error = tmError;
  let fromLocalSnapshot = false;

  if (!plannedPath && routePathHasGeometry(localTrip?.plannedRoutePath)) {
    plannedPath = localTrip.plannedRoutePath;
    fromLocalSnapshot = true;
  }

  if (fromLocalSnapshot && error) {
    // TM path failed or was empty after dispatch modify; cached plan path is shown instead.
  } else if (!plannedPath && !error && tmPath != null && !routePathHasGeometry(tmPath)) {
    error = "Trip Management returned no route geometry";
  }

  return { plannedPath, error, fromLocalSnapshot };
}

/** Persist successful route-path fetches on the local trip record. */
export function persistPlannedRoutePath(alkTripId, routePath) {
  if (alkTripId == null || !routePathHasGeometry(routePath)) return null;
  return { alkTripId: String(alkTripId), plannedRoutePath: routePath };
}