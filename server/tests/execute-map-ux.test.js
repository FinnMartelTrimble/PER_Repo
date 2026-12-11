import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  bearingDegrees,
  splitRouteCoordsAtVehicle,
  partitionBreadcrumbFeatures,
  resolveExecuteVehicleHeading,
  breadcrumbHistoryPointFilter,
  ACTUAL_TRACK_COLOR,
  BREADCRUMB_POINT_LAYER,
  DRIVEN_ROUTE_DASH,
  EXECUTE_FOCUS_LAYER_ORDER,
  EXECUTE_VEHICLE_ICON_PX,
  GPS_BREADCRUMB_RADIUS_MAX,
  GPS_ROUTE_LINE_WIDTH_PX,
  PRIMARY_ROUTE_COLOR,
  executeGpsHistoryPointCollection,
  executeFocusPingMapStats,
  gpsBreadcrumbCircleRadiusExpr,
  offsetLngLatMeters,
  orderExecuteFocusMapLayers,
  resolveExecuteVehicleDisplayTarget,
  nearestPointOnFlattenedPath,
  GPS_PING_CHEVRON_DISPLAY_PX,
  gpsPingChevronMapIconSize,
  snapGpsPingPointFeaturesToRoute,
  snapGpsPingFeaturesToTripRoutes,
} from "../../public/js/map.js";
import { formatFocusPingHint } from "../../public/js/views/execute.js";
import { pingsToPointGeoJson } from "../join.js";

const repoRoot = path.resolve(import.meta.dirname, "../..");

test("bearingDegrees points east for due-east displacement", () => {
  const b = bearingDegrees(-76.6, 39.3, -76.59, 39.3);
  assert.ok(Math.abs(b - 90) < 2);
});

test("splitRouteCoordsAtVehicle splits near vehicle along path", () => {
  const coords = [
    [-76.62, 39.3],
    [-76.61, 39.31],
    [-76.6, 39.32],
    [-76.59, 39.33],
  ];
  const { driven, remaining } = splitRouteCoordsAtVehicle(coords, -76.605, 39.315);
  assert.ok(driven.length >= 2);
  assert.ok(remaining.length >= 2);
  assert.ok(driven.length + remaining.length > coords.length);
});

test("pingsToPointGeoJson marks latest and history fade", () => {
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.3, Longitude: -76.62, heading: 10 },
    { PingNumber: 2, Latitude: 39.31, Longitude: -76.61 },
  ]);
  assert.equal(geo.features[0].properties.isLatest, 0);
  assert.equal(geo.features[1].properties.isLatest, 1);
  assert.equal(geo.features[0].properties.heading, "10");
});

test("breadcrumbHistoryPointFilter matches gps-ping kind", () => {
  const filter = breadcrumbHistoryPointFilter();
  assert.deepEqual(filter, ["==", ["get", "kind"], "gps-ping"]);
});

test("executeGpsHistoryPointCollection omits latest ping only", () => {
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.3, Longitude: -76.62 },
    { PingNumber: 2, Latitude: 39.31, Longitude: -76.61 },
    { PingNumber: 3, Latitude: 39.32, Longitude: -76.6 },
  ]);
  const display = executeGpsHistoryPointCollection(geo);
  assert.equal(display.features.length, 2);
  assert.ok(display.features.every((f) => f.geometry?.type === "Point"));
  assert.ok(display.features.every((f) => Number(f.properties?.isLatest) !== 1));
});

test("DRIVEN_ROUTE_DASH is a non-empty dash pattern for traveled route", () => {
  assert.ok(Array.isArray(DRIVEN_ROUTE_DASH));
  assert.ok(DRIVEN_ROUTE_DASH.length >= 2);
});

test("GPS chevrons use route blue RR map symbol; live vehicle slightly larger", () => {
  assert.equal(ACTUAL_TRACK_COLOR, PRIMARY_ROUTE_COLOR);
  assert.equal(GPS_BREADCRUMB_RADIUS_MAX, GPS_ROUTE_LINE_WIDTH_PX * 2);
  assert.equal(GPS_PING_CHEVRON_DISPLAY_PX, Math.round(GPS_ROUTE_LINE_WIDTH_PX * 6.5));
  assert.equal(EXECUTE_VEHICLE_ICON_PX, Math.round(GPS_ROUTE_LINE_WIDTH_PX * 7));
  assert.ok(EXECUTE_VEHICLE_ICON_PX >= GPS_PING_CHEVRON_DISPLAY_PX);
  assert.ok(gpsPingChevronMapIconSize() > 0.5);
});

test("Execute live vehicle uses drawGpsPingChevronCanvas DOM marker at RR scale", () => {
  const mapJs = fs.readFileSync(path.join(repoRoot, "public/js/map.js"), "utf8");
  assert.match(mapJs, /createGpsPingChevronCanvasElement/);
  assert.match(mapJs, /makeExecuteVehicleMarker[\s\S]*createGpsPingChevronCanvasElement/);
  assert.ok(EXECUTE_VEHICLE_ICON_PX >= GPS_PING_CHEVRON_DISPLAY_PX);
});

test("formatFocusPingHint explains history vs live on map", () => {
  assert.match(
    formatFocusPingHint({ loaded: 4, historyOnMap: 3, liveOnMap: 1 }),
    /3 history.*1 live/
  );
  assert.match(formatFocusPingHint(1), /live vehicle/);
});

test("executeFocusPingMapStats matches history layer after route snap dedupe", () => {
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.301, Longitude: -76.615 },
    { PingNumber: 2, Latitude: 39.299, Longitude: -76.615 },
    { PingNumber: 3, Latitude: 39.301, Longitude: -76.61 },
    { PingNumber: 4, Latitude: 39.32, Longitude: -76.6 },
  ]);
  const routePath = {
    type: "LineString",
    coordinates: [
      [-76.62, 39.3],
      [-76.61, 39.3],
      [-76.6, 39.3],
    ],
  };
  const stats = executeFocusPingMapStats(geo, { routePath });
  assert.equal(stats.loaded, 4);
  assert.equal(stats.liveOnMap, 1);
  assert.equal(stats.historyOnMap, 2);
  assert.equal(
    stats.historyOnMap,
    executeGpsHistoryPointCollection(geo, { routePath }).features.length
  );
  assert.match(formatFocusPingHint(stats), /2 history.*1 live/);
});

test("nearestPointOnFlattenedPath projects GPS onto route segment with route bearing", () => {
  const coords = [
    [-76.62, 39.3],
    [-76.61, 39.3],
    [-76.6, 39.3],
  ];
  const snap = nearestPointOnFlattenedPath(coords, -76.615, 39.301);
  assert.ok(snap);
  assert.ok(Math.abs(snap.lat - 39.3) < 1e-4);
  assert.ok(snap.headingDeg > 80 && snap.headingDeg < 100);
  assert.ok(snap.distMeters > 0);
});

test("resolveExecuteVehicleDisplayTarget snaps to planned path and uses route heading", () => {
  const routePath = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: [
            [-76.62, 39.3],
            [-76.61, 39.3],
            [-76.6, 39.3],
          ],
        },
      },
    ],
  };
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.301, Longitude: -76.615, heading: 180 },
  ]);
  const { latest } = partitionBreadcrumbFeatures(geo);
  const target = resolveExecuteVehicleDisplayTarget({
    latestFeature: latest,
    routePath,
  });
  assert.ok(Math.abs(target.lat - 39.3) < 1e-4);
  assert.ok(target.heading > 80 && target.heading < 100);
});

test("resolveExecuteVehicleDisplayTarget nudges latest off origin stop", () => {
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.3, Longitude: -76.62 },
    { PingNumber: 2, Latitude: 39.3, Longitude: -76.61 },
  ]);
  const { latest, history } = partitionBreadcrumbFeatures(geo);
  const atOrigin = resolveExecuteVehicleDisplayTarget({
    latestFeature: latest,
    historyFeatures: history,
    origin: { lat: 39.3, lon: -76.61 },
  });
  assert.ok(Math.abs(atOrigin.lon - -76.61) > 1e-4 || Math.abs(atOrigin.lat - 39.3) > 1e-4);
  const moved = offsetLngLatMeters(-76.61, 39.3, 90, 100);
  assert.ok(Math.abs(moved.lon - -76.61) > 0.0005);
});

test("resolveExecuteVehicleDisplayTarget keeps route snap when raw GPS is not at origin", () => {
  const routePath = {
    type: "Feature",
    geometry: {
      type: "LineString",
      coordinates: [
        [-76.62, 39.3],
        [-76.61, 39.3],
        [-76.6, 39.3],
      ],
    },
  };
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.301, Longitude: -76.615, heading: 180 },
  ]);
  const { latest } = partitionBreadcrumbFeatures(geo);
  const target = resolveExecuteVehicleDisplayTarget({
    latestFeature: latest,
    routePath,
    origin: { lat: 39.3, lon: -76.62 },
  });
  assert.ok(Math.abs(target.lat - 39.3) < 1e-4);
  assert.ok(Math.abs(target.lon - -76.615) < 1e-3);
});

test("EXECUTE_FOCUS_LAYER_ORDER stacks breadcrumb points above route progress", () => {
  const routeIdx = EXECUTE_FOCUS_LAYER_ORDER.indexOf("per-route-driven");
  const pingIdx = EXECUTE_FOCUS_LAYER_ORDER.indexOf(BREADCRUMB_POINT_LAYER);
  assert.ok(routeIdx >= 0 && pingIdx > routeIdx);
});

test("orderExecuteFocusMapLayers moves ping layer to top", () => {
  const layers = new Set([
    "per-route-driven",
    "per-route-remaining",
    BREADCRUMB_POINT_LAYER,
  ]);
  const moves = [];
  const map = {
    getStyle: () => ({}),
    getLayer: (id) => layers.has(id),
    moveLayer(id, beforeId) {
      moves.push([id, beforeId ?? null]);
    },
  };
  orderExecuteFocusMapLayers(map);
  const pingMoves = moves.filter(([id]) => id === BREADCRUMB_POINT_LAYER);
  assert.ok(pingMoves.length >= 1);
  assert.equal(pingMoves.at(-1)[1], null);
});

test("snapGpsPingPointFeaturesToRoute projects pings onto planned path", () => {
  const routePath = {
    type: "Feature",
    geometry: {
      type: "LineString",
      coordinates: [
        [-76.62, 39.3],
        [-76.61, 39.3],
      ],
    },
  };
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.301, Longitude: -76.615 },
  ]);
  const snapped = snapGpsPingPointFeaturesToRoute(geo.features, routePath);
  assert.ok(Math.abs(snapped[0].geometry.coordinates[1] - 39.3) < 1e-4);
  assert.ok(Number(snapped[0].properties.heading) > 80);
});

test("snapGpsPingFeaturesToTripRoutes matches trip line in collection", () => {
  const features = [
    {
      type: "Feature",
      properties: { tripId: "99", kind: "planned" },
      geometry: {
        type: "LineString",
        coordinates: [
          [-76.62, 39.3],
          [-76.6, 39.3],
        ],
      },
    },
    {
      type: "Feature",
      properties: { tripId: "99", kind: "actual" },
      geometry: { type: "Point", coordinates: [-76.615, 39.301] },
    },
  ];
  const out = snapGpsPingFeaturesToTripRoutes(features);
  const ping = out.find((f) => f.geometry.type === "Point");
  assert.ok(Math.abs(ping.geometry.coordinates[1] - 39.3) < 1e-4);
});

test("executeGpsHistoryPointCollection snaps history when routePath given", () => {
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.301, Longitude: -76.615 },
    { PingNumber: 2, Latitude: 39.32, Longitude: -76.6 },
  ]);
  const routePath = {
    type: "LineString",
    coordinates: [
      [-76.62, 39.3],
      [-76.61, 39.3],
      [-76.6, 39.3],
    ],
  };
  const coll = executeGpsHistoryPointCollection(geo, { routePath });
  assert.equal(coll.features.length, 1);
  assert.ok(Math.abs(coll.features[0].geometry.coordinates[1] - 39.3) < 1e-4);
});

test("resolveExecuteVehicleHeading infers from last two pings", () => {
  const geo = pingsToPointGeoJson([
    { PingNumber: 1, Latitude: 39.3, Longitude: -76.62 },
    { PingNumber: 2, Latitude: 39.3, Longitude: -76.61 },
  ]);
  const { history, latest } = partitionBreadcrumbFeatures(geo);
  const heading = resolveExecuteVehicleHeading({ latestFeature: latest, historyFeatures: history });
  assert.ok(Number.isFinite(heading));
  assert.ok(heading > 80 && heading < 100);
});