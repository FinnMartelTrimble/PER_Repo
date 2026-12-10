import test from "node:test";
import assert from "node:assert/strict";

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
  gpsBreadcrumbCircleRadiusExpr,
  orderExecuteFocusMapLayers,
} from "../../public/js/map.js";
import { pingsToPointGeoJson } from "../join.js";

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

test("GPS breadcrumbs use route blue at 2× line-width dot diameter (RR scale)", () => {
  assert.equal(ACTUAL_TRACK_COLOR, PRIMARY_ROUTE_COLOR);
  assert.equal(GPS_BREADCRUMB_RADIUS_MAX, GPS_ROUTE_LINE_WIDTH_PX);
  assert.equal(GPS_BREADCRUMB_RADIUS_MAX * 2, GPS_ROUTE_LINE_WIDTH_PX * 2);
  assert.equal(EXECUTE_VEHICLE_ICON_PX, GPS_ROUTE_LINE_WIDTH_PX * 4);
  const radius = gpsBreadcrumbCircleRadiusExpr();
  assert.equal(radius.at(-1), GPS_BREADCRUMB_RADIUS_MAX);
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