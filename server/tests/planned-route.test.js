import test from "node:test";
import assert from "node:assert/strict";
import {
  persistPlannedRoutePath,
  resolveFullPlannedRoutePath,
  resolvePlannedPathForFocus,
  routePathHasGeometry,
} from "../planned-route.js";
import { resolveRouteEndpoints, routeArcMidpoint } from "../../public/js/map.js";

function linePath(coords) {
  return {
    type: "Feature",
    properties: {},
    geometry: { type: "LineString", coordinates: coords },
  };
}

test("routePathHasGeometry detects coordinates", () => {
  assert.equal(routePathHasGeometry(null), false);
  assert.equal(routePathHasGeometry({ type: "FeatureCollection", features: [] }), false);
  assert.equal(
    routePathHasGeometry(linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ])),
    true
  );
});

test("resolvePlannedPathForFocus falls back to local snapshot", () => {
  const local = {
    plannedRoutePath: linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ]),
  };
  const out = resolvePlannedPathForFocus({
    tmPath: null,
    localTrip: local,
    tmError: "TM route path failed",
  });
  assert.ok(out.plannedPath);
  assert.equal(out.fromLocalSnapshot, true);
  assert.equal(out.error, "TM route path failed");
});

test("resolvePlannedPathForFocus prefers local full snapshot over trimmed TM latest", () => {
  const tm = linePath([
    [-76.5, 39.2],
    [-76.8, 39.5],
  ]);
  const local = {
    plannedRoutePath: linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ]),
  };
  const out = resolvePlannedPathForFocus({ tmPath: tm, localTrip: local });
  assert.equal(out.plannedPath, local.plannedRoutePath);
  assert.equal(out.fromLocalSnapshot, true);
});

test("resolveFullPlannedRoutePath uses TM when no local snapshot", () => {
  const tm = linePath([
    [-76.5, 39.2],
    [-76.8, 39.5],
  ]);
  const out = resolveFullPlannedRoutePath({ tmPath: tm, localTrip: null });
  assert.equal(out.routePath, tm);
  assert.equal(out.fromLocalSnapshot, false);
});

test("persistPlannedRoutePath returns upsert payload", () => {
  const geo = linePath([
    [-76.6, 39.3],
    [-76.7, 39.4],
  ]);
  const snap = persistPlannedRoutePath("42", geo);
  assert.deepEqual(snap, { alkTripId: "42", plannedRoutePath: geo });
});

test("routeArcMidpoint returns midpoint along path arc length", () => {
  const mid = routeArcMidpoint(
    linePath([
      [-76.6, 39.3],
      [-76.5, 39.4],
    ])
  );
  assert.ok(mid);
  assert.ok(Number.isFinite(mid.lon) && Number.isFinite(mid.lat));
  assert.ok(mid.lon > -76.6 && mid.lon < -76.5);
});

test("resolveRouteEndpoints uses path ends after D15 single destination stop", () => {
  const routePath = linePath([
    [-76.61, 39.31],
    [-76.71, 39.41],
  ]);
  const stops = [
    {
      stopType: "Destination",
      location: { coords: { lat: "39.41", lon: "-76.71" } },
    },
  ];
  const { origin, destination } = resolveRouteEndpoints({ routePath, stops });
  assert.ok(Math.abs(origin.lat - 39.31) < 1e-6);
  assert.ok(Math.abs(origin.lon - -76.61) < 1e-6);
  assert.ok(Math.abs(destination.lat - 39.41) < 1e-6);
  assert.ok(Math.abs(destination.lon - -76.71) < 1e-6);
});