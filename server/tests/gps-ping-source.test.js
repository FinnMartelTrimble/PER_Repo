import test from "node:test";
import assert from "node:assert/strict";

import {
  deriveSimulatedTmLocationsFromRoutePath,
  routePathEvenSampleIndices,
  SIMULATED_ROUTE_PING_TARGET,
  SIMULATED_PINGS_PER_BRIDGE_CYCLE,
  sliceSimulatedForwardBatch,
  validateGpsPingSettings,
  resolveGpsPingSource,
  isSimulatedEldSource,
  isCopilotTmDirectSource,
  mergeEldApiKeys,
} from "../gps-ping-source.js";
import { TrimbleError } from "../trimble.js";

function linePath(coords) {
  return {
    type: "Feature",
    geometry: { type: "LineString", coordinates: coords },
    properties: {},
  };
}

test("resolveGpsPingSource defaults unknown values to copilot", () => {
  assert.equal(resolveGpsPingSource(""), "copilot");
  assert.equal(resolveGpsPingSource("geotab"), "geotab");
  assert.equal(resolveGpsPingSource("invalid"), "copilot");
});

test("isSimulatedEldSource is false for copilot only", () => {
  assert.equal(isSimulatedEldSource("copilot"), false);
  assert.equal(isSimulatedEldSource("samsara"), true);
});

test("isCopilotTmDirectSource is true only for CoPilot", () => {
  assert.equal(isCopilotTmDirectSource("copilot"), true);
  assert.equal(isCopilotTmDirectSource("samsara"), false);
  assert.equal(isCopilotTmDirectSource(""), true);
});

test("routePathEvenSampleIndices spreads samples on a short dense path", () => {
  const coords = [];
  for (let i = 0; i < 50; i++) coords.push([-78 + i * 0.001, 40 + i * 0.001]);
  const idx = routePathEvenSampleIndices(coords, SIMULATED_ROUTE_PING_TARGET);
  assert.equal(idx.length, SIMULATED_ROUTE_PING_TARGET);
  assert.equal(idx[0], 0);
  assert.equal(idx[idx.length - 1], coords.length - 1);
  assert.ok(idx[1] > idx[0] && idx[1] < idx[idx.length - 1]);
});

test("deriveSimulatedTmLocationsFromRoutePath emits TM-shaped slots on long path", () => {
  const coords = [];
  for (let i = 0; i < 601; i++) coords.push([-78 + i * 0.0001, 40 + i * 0.0001]);
  const route = linePath(coords);
  const slots = deriveSimulatedTmLocationsFromRoutePath(route, {
    baseTime: Date.parse("2025-01-01T12:00:00Z"),
    provider: "samsara",
  });
  assert.equal(slots.length, SIMULATED_ROUTE_PING_TARGET);
  assert.equal(slots[0].pingNumber, 1);
  assert.equal(slots[0].location.coords.lat, "40.0000");
  assert.match(slots[0].location.coords.lon, /^-78\.0+/);
  assert.equal(slots[0].location.deviceDT, "2025-01-01T12:00:00.000Z");
  assert.equal(slots[0].location.speed, 55);
  assert.equal(slots[1].location.deviceDT, "2025-01-01T12:01:00.000Z");
  assert.ok(slots[1].location.heading != null);
  const lastIdx =
    routePathEvenSampleIndices(coords, SIMULATED_ROUTE_PING_TARGET).at(-1);
  assert.equal(
    Number(slots.at(-1).location.coords.lat),
    coords[lastIdx][1]
  );
});

test("validateGpsPingSettings requires provider API key for simulated ELD", () => {
  assert.throws(
    () =>
      validateGpsPingSettings(
        { gpsPingSource: "samsara", eldApiKeys: mergeEldApiKeys() },
        {}
      ),
    (err) => err instanceof TrimbleError && err.status === 400
  );
  assert.doesNotThrow(() =>
    validateGpsPingSettings(
      {
        gpsPingSource: "samsara",
        eldApiKeys: mergeEldApiKeys({}, { samsara: "sk-test" }),
      },
      {}
    )
  );
});

test("mergeEldApiKeys preserves existing keys when patch omits them", () => {
  const merged = mergeEldApiKeys({ geotab: "keep" }, { samsara: "new" });
  assert.equal(merged.geotab, "keep");
  assert.equal(merged.samsara, "new");
});

test("sliceSimulatedForwardBatch forwards one ping per cycle by default", () => {
  const fresh = [{ pingNumber: 1 }, { pingNumber: 2 }, { pingNumber: 3 }];
  assert.equal(sliceSimulatedForwardBatch(fresh).length, SIMULATED_PINGS_PER_BRIDGE_CYCLE);
  assert.equal(sliceSimulatedForwardBatch(fresh)[0].pingNumber, 1);
});