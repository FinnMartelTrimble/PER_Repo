import { flattenRouteCoords } from "../public/js/map.js";

/** True when TM route-path GeoJSON has at least one coordinate. */
export function routePathHasGeometry(routePath) {
  return flattenRouteCoords(routePath).length > 0;
}

/**
 * Full planned geometry for map underlay and simulated GPS: local plan snapshot when
 * present (pre-dispatch route), else TM latest. TM `routePath/latest` may trim to the
 * remaining leg once pings arrive; local keeps the entire planned path visible.
 */
export function resolveFullPlannedRoutePath({ tmPath, localTrip } = {}) {
  if (routePathHasGeometry(localTrip?.plannedRoutePath)) {
    return { routePath: localTrip.plannedRoutePath, fromLocalSnapshot: true };
  }
  if (routePathHasGeometry(tmPath)) {
    return { routePath: tmPath, fromLocalSnapshot: false };
  }
  return { routePath: null, fromLocalSnapshot: false };
}

/**
 * Choose planned path for Execute focus: prefer local full snapshot, else live TM.
 */
export function resolvePlannedPathForFocus({ tmPath, localTrip, tmError = null } = {}) {
  let error = tmError;
  const { routePath, fromLocalSnapshot } = resolveFullPlannedRoutePath({
    tmPath,
    localTrip,
  });
  let plannedPath = routePath;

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