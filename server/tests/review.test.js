import test from "node:test";
import assert from "node:assert/strict";
import {
  splitDateRange,
  parseEmbeddedCoords,
  normalizeReviewTrip,
  pingsToLineGeoJson,
  pingsToReviewGeoJson,
  defaultReviewWindow,
} from "../review.js";

test("splitDateRange chunks into ≤32-day windows", () => {
  const windows = splitDateRange("2025-01-01", "2025-03-15", 32);
  assert.ok(windows.length >= 3);
  assert.equal(windows[0].startDate, "2025-01-01");
  assert.equal(windows[0].endDate, "2025-02-01");
  assert.equal(windows.at(-1).endDate, "2025-03-15");
  for (const w of windows) {
    const days =
      (Date.parse(`${w.endDate}T00:00:00Z`) - Date.parse(`${w.startDate}T00:00:00Z`)) /
        86_400_000 +
      1;
    assert.ok(days <= 32, `window ${w.startDate}..${w.endDate} is ${days} days`);
  }
});

test("splitDateRange rejects inverted range", () => {
  assert.throws(() => splitDateRange("2025-02-01", "2025-01-01"), /Invalid date range/);
});

test("parseEmbeddedCoords reads N/W style", () => {
  const c = parseEmbeddedCoords(", 39.321336N,76.624531W, , MD, 21211");
  assert.ok(c);
  assert.ok(Math.abs(c.lat - 39.321336) < 1e-6);
  assert.ok(Math.abs(c.lon - -76.624531) < 1e-6);
});

test("normalizeReviewTrip builds placeholder when origin has coords", () => {
  const trip = normalizeReviewTrip({
    tripID: "abc_1",
    externalTripID: "PER-1",
    vehicleName: "Tablet",
    status: "Canceled",
    plannedDistance: 12.5,
    actualDistance: 0,
    numberOfRoutingEvents: 0,
    numberOfSafetyEvents: 1,
    oorDistance: 0.2,
    origin: {
      originAddress: ", 39.321336N,76.624531W, , MD, 21211",
      originSiteName: "HomeBase",
    },
    destination: {
      destinationAddress: "3500 Arborwood Court, Pikesville, MD",
      destinationSiteName: null,
    },
    startTime: "2026-11-05T15:21:50Z",
  });
  assert.equal(trip.id, "abc_1");
  assert.equal(trip.externalTripId, "PER-1");
  assert.equal(trip.hasEvents, true);
  assert.equal(trip.origin.lat, 39.321336);
  assert.ok(trip.placeholderPath);
  assert.equal(trip.placeholderPath.geometry.type, "Point"); // dest has no coords
});

test("normalizeReviewTrip placeholder when both ends have coords", () => {
  const trip = normalizeReviewTrip({
    tripID: "xyz",
    status: "Completed",
    origin: { originAddress: "40.0N,75.0W" },
    destination: { destinationAddress: "41.0N,74.0W" },
  });
  assert.ok(trip.placeholderPath);
  assert.equal(trip.placeholderPath.geometry.type, "LineString");
  assert.equal(trip.placeholderPath.properties.kind, "placeholder");
});

test("pingsToReviewGeoJson emits one Point per ping with heading", () => {
  const geo = pingsToReviewGeoJson(
    [
      { Latitude: 39.3, Longitude: -76.62, Heading: 45 },
      { Latitude: 39.31, Longitude: -76.61 },
    ],
    { tripId: "t1" }
  );
  assert.equal(geo.features.length, 2);
  assert.equal(geo.features[0].geometry.type, "Point");
  assert.equal(geo.features[0].properties.tripId, "t1");
  assert.equal(geo.features[0].properties.heading, "45");
  assert.ok(Number.isFinite(Number(geo.features[1].properties.heading)));
});

test("pingsToLineGeoJson aliases pingsToReviewGeoJson", () => {
  const geo = pingsToLineGeoJson([{ Latitude: 39.3, Longitude: -76.6 }], { tripId: "t1" });
  assert.equal(geo.features.length, 1);
  assert.equal(geo.features[0].properties.kind, "partial");
});

test("defaultReviewWindow is 7 days of YYYY-MM-DD", () => {
  const w = defaultReviewWindow(7);
  assert.match(w.startDate, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(w.endDate, /^\d{4}-\d{2}-\d{2}$/);
});
