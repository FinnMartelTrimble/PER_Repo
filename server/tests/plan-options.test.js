import test from "node:test";
import assert from "node:assert/strict";
import {
  buildPlanTripBody,
  buildRoutingProfile,
  defaultPlanOptions,
  resolveTripTiming,
} from "../../public/js/plan-options.js";

test("buildRoutingProfile maps demo defaults to TM fields", () => {
  const opts = defaultPlanOptions();
  const rp = buildRoutingProfile(opts);
  assert.equal(rp.routingType, "Practical");
  assert.equal(rp.vehicleType, "Truck");
  assert.equal(rp.truckDimensions, "TrailerOrTwins53");
  assert.equal(rp.tollDiscouraged, false);
  assert.equal(rp.isFerryDiscouraged, false);
  assert.equal(rp.bordersOpen, false);
  assert.equal(rp.classOverrides, "NationalNetwork");
  assert.equal(rp.totalWeight, 80000);
  assert.equal(rp.maxWidth, 102);
  assert.equal(rp.maxHeight, 13 * 12 + 6);
  assert.equal(rp.hazmatType, "None");
});

test("buildPlanTripBody sets destination arrival window in arrival mode", () => {
  const opts = defaultPlanOptions();
  opts.timeMode = "arrival";
  opts.timeDate = "2026-12-22";
  opts.timeClock = "15:30";
  const body = buildPlanTripBody(opts, {
    name: "PER-test",
    savedProfileId: undefined,
    stops: [
      { lat: 1, lon: 2, label: "A", dwellMinutes: 0 },
      { lat: 3, lon: 4, label: "B", dwellMinutes: 0 },
    ],
    toTmStop: (s, i, total) => ({
      stopType: i === 0 ? "Origin" : "Destination",
      stopSequence: i,
      plannedDuration: 0,
      location: { label: s.label, coords: { lat: "1", lon: "2" } },
    }),
  });
  assert.equal(body.stops.length, 2);
  const dest = body.stops[1];
  assert.ok(dest.latestArrivalTime);
  assert.ok(dest.earliestArrivalTime);
  assert.equal(body.routingProfile.routingType, "Practical");
});

test("resolveTripTiming departNow uses now", () => {
  const opts = defaultPlanOptions();
  opts.timeMode = "departNow";
  const fixed = new Date("2026-12-21T22:00:00.000Z");
  const t = resolveTripTiming(opts, fixed);
  assert.equal(t.plannedStartTime, fixed.toISOString());
});