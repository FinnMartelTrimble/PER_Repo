import test from "node:test";
import assert from "node:assert/strict";
import {
  dropPlannedOrigin,
  stopsForCopilotDispatch,
  toDispatchModifyStop,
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
