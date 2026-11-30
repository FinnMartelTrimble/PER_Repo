import test from "node:test";
import assert from "node:assert/strict";
import {
  dropPlannedOrigin,
  stopsForCopilotDispatch,
  toDispatchModifyStop,
  buildDispatchModifyPayload,
  buildExecuteModifyPayload,
  modifyTripJoinKeys,
} from "../dispatch.js";

function stop(type, lat, lon, label) {
  return {
    stopType: type,
    location: {
      label,
      coords: { lat: String(lat), lon: String(lon) },
    },
  };
}

test("dropPlannedOrigin removes Origin by type", () => {
  const stops = [
    stop("Origin", 39.3, -76.6, "A"),
    stop("Destination", 39.4, -76.7, "B"),
  ];
  const left = dropPlannedOrigin(stops);
  assert.equal(left.length, 1);
  assert.equal(left[0].location.label, "B");
});

test("dropPlannedOrigin falls back to index 0", () => {
  const stops = [
    { location: { label: "A", coords: { lat: "1", lon: "2" } } },
    { location: { label: "B", coords: { lat: "3", lon: "4" } } },
  ];
  assert.equal(dropPlannedOrigin(stops)[0].location.label, "B");
});

test("toDispatchModifyStop types sole stop as Destination", () => {
  const s = toDispatchModifyStop(stop("Destination", 39.4, -76.7, "B"), 0, 1);
  assert.equal(s.stopType, "Destination");
  assert.equal(s.stopSequence, 0);
});

test("stopsForCopilotDispatch keeps intermediates and remaps", () => {
  const shaped = stopsForCopilotDispatch([
    stop("Origin", 39.3, -76.6, "A"),
    stop("Work", 39.35, -76.65, "W"),
    stop("Destination", 39.4, -76.7, "B"),
  ]);
  assert.equal(shaped.droppedOrigin, true);
  assert.equal(shaped.stops.length, 2);
  assert.equal(shaped.stops[0].stopType, "Origin");
  assert.equal(shaped.stops[0].location.label, "W");
  assert.equal(shaped.stops[1].stopType, "Destination");
  assert.equal(shaped.stops[1].location.label, "B");
});

test("stopsForCopilotDispatch two-stop plan becomes destination only", () => {
  const shaped = stopsForCopilotDispatch([
    stop("Origin", 39.3, -76.6, "A"),
    stop("Destination", 39.4, -76.7, "B"),
  ]);
  assert.equal(shaped.stops.length, 1);
  assert.equal(shaped.stops[0].stopType, "Destination");
  assert.equal(shaped.stops[0].location.coords.lat, "39.4");
});

test("stopsForCopilotDispatch errors when nothing remains", () => {
  const shaped = stopsForCopilotDispatch([stop("Origin", 39.3, -76.6, "A")]);
  assert.match(shaped.error, /destination/i);
});

test("modifyTripJoinKeys prefers TM name then local store", () => {
  assert.deepEqual(
    modifyTripJoinKeys({ name: "PER-LIVE", tmsTripId: "PER-LIVE" }, { name: "PER-OLD" }),
    { name: "PER-LIVE", tmsTripId: "PER-LIVE" }
  );
  assert.deepEqual(modifyTripJoinKeys(null, { tmsTripId: "PER-LOCAL" }), {
    name: "PER-LOCAL",
    tmsTripId: "PER-LOCAL",
  });
});

test("buildDispatchModifyPayload carries name and tmsTripId for RR join", () => {
  const payload = buildDispatchModifyPayload({
    tripId: 337370734,
    assetId: "Test_PRE",
    stops: [{ stopType: "Destination" }],
    tmTrip: { name: "PER-20261130203837", tmsTripId: "PER-20261130203837" },
    localTrip: null,
  });
  assert.equal(payload.name, "PER-20261130203837");
  assert.equal(payload.tmsTripId, "PER-20261130203837");
  assert.equal(payload.tspDriverId, "Test_PRE");
  assert.equal(payload.tripId, 337370734);
});

test("buildExecuteModifyPayload preserves join keys on stop insert", () => {
  const payload = buildExecuteModifyPayload({
    tripId: "99",
    stops: [],
    tmTrip: { tmsTripId: "PER-X" },
    localTrip: { name: "PER-Y" },
  });
  assert.equal(payload.tmsTripId, "PER-X");
  assert.equal(payload.name, "PER-X");
});
