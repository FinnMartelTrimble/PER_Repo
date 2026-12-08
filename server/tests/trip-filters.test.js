import test from "node:test";
import assert from "node:assert/strict";
import { isPlanDrawerTrip } from "../../public/js/trip-filters.js";
import { filterReviewListTrips } from "../review.js";

test("isPlanDrawerTrip excludes dispatched local trips", () => {
  assert.equal(isPlanDrawerTrip({ alkTripId: "1", name: "PER-1" }), true);
  assert.equal(isPlanDrawerTrip({ alkTripId: "2", assetId: "Test_PRE" }), false);
  assert.equal(
    isPlanDrawerTrip({ alkTripId: "3", dispatchedAt: "2026-01-01T00:00:00.000Z" }),
    false
  );
  assert.equal(isPlanDrawerTrip({ alkTripId: "4", assetId: "   " }), true);
});

test("filterReviewListTrips drops InProgress from Review", () => {
  const trips = [
    { id: "1", status: "Planned" },
    { id: "2", status: "InProgress" },
    { id: "3", status: "Completed" },
  ];
  const out = filterReviewListTrips(trips);
  assert.deepEqual(
    out.map((t) => t.id),
    ["1", "3"]
  );
});

test("filterReviewListTrips honors status then still excludes InProgress", () => {
  const trips = [
    { id: "1", status: "Completed" },
    { id: "2", status: "InProgress" },
  ];
  assert.deepEqual(filterReviewListTrips(trips, { status: "Completed" }).map((t) => t.id), ["1"]);
  assert.deepEqual(filterReviewListTrips(trips, { status: "InProgress" }), []);
});