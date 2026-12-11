import test from "node:test";
import assert from "node:assert/strict";
import * as store from "../store.js";
import {
  clearReviewRouteCache,
  findLocalTripByExternalId,
  loadReviewRoute,
  loadReviewRoutesBatch,
  plannedPathToReviewGeoJson,
  resolveReviewOverviewLine,
} from "../review.js";

function linePath(coords) {
  return {
    type: "Feature",
    properties: {},
    geometry: { type: "LineString", coordinates: coords },
  };
}

const TEST_NAME = "PER-51-review-cache-test";

test("plannedPathToReviewGeoJson marks kind planned and local-planned source", () => {
  const geo = plannedPathToReviewGeoJson(
    linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ]),
    { tripId: "rr-1", kind: "planned" }
  );
  assert.equal(geo.features[0].properties.kind, "planned");
  assert.equal(geo.features[0].properties.source, "local-planned");
});

test("findLocalTripByExternalId matches name or tmsTripId in live store", () => {
  store.upsertTrip({
    alkTripId: "9001",
    name: TEST_NAME,
    tmsTripId: TEST_NAME,
    plannedRoutePath: linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ]),
  });
  try {
    const hit = findLocalTripByExternalId(TEST_NAME);
    assert.equal(hit?.alkTripId, "9001");
  } finally {
    store.removeTrip("9001");
  }
});

test("cleared local trips do not match — no planned cache resurrection", () => {
  store.upsertTrip({
    alkTripId: "9002",
    name: TEST_NAME,
    tmsTripId: TEST_NAME,
    plannedRoutePath: linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ]),
  });
  store.removeTrip("9002");
  assert.equal(findLocalTripByExternalId(TEST_NAME), null);
});

test("loadReviewRoute uses local planned without RR when row still in store", async () => {
  clearReviewRouteCache();
  store.upsertTrip({
    alkTripId: "9003",
    name: TEST_NAME,
    tmsTripId: TEST_NAME,
    plannedRoutePath: linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ]),
  });
  try {
    const route = await loadReviewRoute({
      copilotTripId: "rr-copilot-9003",
      externalTripId: TEST_NAME,
    });
    assert.equal(route.source, "local-planned");
    assert.equal(route.pingCount, 0);
    assert.equal(route.geojson.features[0].geometry.type, "LineString");
  } finally {
    store.removeTrip("9003");
    clearReviewRouteCache();
  }
});

test("loadReviewRoutesBatch returns local-planned for in-store trips only", async () => {
  clearReviewRouteCache();
  store.upsertTrip({
    alkTripId: "9004",
    name: TEST_NAME,
    tmsTripId: TEST_NAME,
    plannedRoutePath: linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ]),
  });
  try {
    const batch = await loadReviewRoutesBatch({
      trips: [{ copilotTripId: "rr-batch-1", externalTripId: TEST_NAME }],
    });
    assert.equal(batch.routes["rr-batch-1"]?.source, "local-planned");
  } finally {
    store.removeTrip("9004");
    clearReviewRouteCache();
  }
});

test("loadReviewRoutesBatch lines mode skips TM and RR for unknown trips", async () => {
  clearReviewRouteCache();
  const batch = await loadReviewRoutesBatch({
    mode: "lines",
    trips: [{ copilotTripId: "orphan-rr", externalTripId: "NOT-IN-STORE" }],
  });
  assert.equal(batch.mode, "lines");
  assert.equal(batch.total, 0);
  assert.deepEqual(batch.routes, {});
});

test("resolveReviewOverviewLine returns null without local or planned cache", () => {
  clearReviewRouteCache();
  assert.equal(
    resolveReviewOverviewLine({
      copilotTripId: "orphan",
      externalTripId: "NOT-IN-STORE",
    }),
    null
  );
});

test("loadReviewRoute force bypasses cached local-planned", async () => {
  clearReviewRouteCache();
  store.upsertTrip({
    alkTripId: "9005",
    name: TEST_NAME,
    tmsTripId: TEST_NAME,
    plannedRoutePath: linePath([
      [-76.6, 39.3],
      [-76.7, 39.4],
    ]),
  });
  try {
    const cached = await loadReviewRoute({
      copilotTripId: "rr-force-1",
      externalTripId: TEST_NAME,
    });
    assert.equal(cached.source, "local-planned");
    // force=true should re-enter resolution (would hit TM/RR); without API key TM/RR fail fast
    // and still differs from cache-only short-circuit when source would stay local-planned.
    const forced = await loadReviewRoute({
      copilotTripId: "rr-force-1",
      externalTripId: TEST_NAME,
      force: true,
      includeActual: true,
    });
    assert.ok(forced);
    assert.notEqual(forced.cached, true);
  } finally {
    store.removeTrip("9005");
    clearReviewRouteCache();
  }
});