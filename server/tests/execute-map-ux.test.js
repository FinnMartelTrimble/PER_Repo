import test from "node:test";
import assert from "node:assert/strict";

import {
  bearingDegrees,
  splitRouteCoordsAtVehicle,
  partitionBreadcrumbFeatures,
  resolveExecuteVehicleHeading,
  breadcrumbHistoryPointFilter,
  DRIVEN_ROUTE_DASH,
  executeGpsHistoryPointCollection,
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