import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeTmGpsCoordsToPings,
  fetchTmGpsPingsForBreadcrumbs,
  lastPingAtFromPings,
  fetchExecuteSignalLastPingAt,
} from "../join.js";

test("normalizeTmGpsCoordsToPings sorts by deviceDT and maps coords", () => {
  const pings = normalizeTmGpsCoordsToPings([
    {
      coords: { lat: "40.2", lon: "-79.2" },
      deviceDT: "2017-09-19T19:19:19",
      id: 2,
    },
    {
      coords: { lat: "40.452627", lon: "-79.141919" },
      deviceDT: "2017-09-19T16:48:48",
      id: 1,
    },
  ]);
  assert.equal(pings.length, 2);
  assert.equal(pings[0].latitude, 40.452627);
  assert.equal(pings[0].longitude, -79.141919);
  assert.equal(pings[1].timestamp, "2017-09-19T19:19:19");
  assert.equal(pings[1].deviceDT, "2017-09-19T19:19:19");
});

test("normalizeTmGpsCoordsToPings skips invalid rows", () => {
  const pings = normalizeTmGpsCoordsToPings([
    { coords: { lat: "x", lon: "1" } },
    { coords: { lat: "1", lon: "2" }, deviceDT: "2026-01-01T00:00:00Z" },
  ]);
  assert.equal(pings.length, 1);
  assert.equal(pings[0].latitude, 1);
});

test("fetchTmGpsPingsForBreadcrumbs uses alkTripId then tmsTripId", async () => {
  const calls = [];
  const result = await fetchTmGpsPingsForBreadcrumbs({
    alkTripId: 29584786,
    tmsTripId: "PER-LIVE-1",
    getGpsCoords: async (id) => {
      calls.push(["alk", id]);
      return [];
    },
    getGpsCoordsByTmsTripId: async (name) => {
      calls.push(["tms", name]);
      return [
        { coords: { lat: "34.0", lon: "-118.0" }, deviceDT: "2026-02-01T12:00:00Z", id: 9 },
      ];
    },
  });
  assert.deepEqual(calls, [
    ["alk", "29584786"],
    ["tms", "PER-LIVE-1"],
  ]);
  assert.equal(result.pings.length, 1);
  assert.equal(result.warning, null);
});

test("fetchTmGpsPingsForBreadcrumbs warns when both sources empty", async () => {
  const result = await fetchTmGpsPingsForBreadcrumbs({
    alkTripId: "1",
    tmsTripId: "PER-EMPTY",
    getGpsCoords: async () => [],
    getGpsCoordsByTmsTripId: async () => [],
  });
  assert.equal(result.pings.length, 0);
  assert.match(result.warning, /No Trip Management GPS coords/);
  assert.match(result.warning, /alkTripId=1/);
  assert.match(result.warning, /tmsTripId=PER-EMPTY/);
});

test("lastPingAtFromPings uses newest TM-normalized ping", () => {
  const pings = normalizeTmGpsCoordsToPings([
    { coords: { lat: "1", lon: "2" }, deviceDT: "2026-01-01T10:00:00Z" },
    { coords: { lat: "1.1", lon: "2.1" }, deviceDT: "2026-01-01T12:00:00Z" },
  ]);
  assert.equal(lastPingAtFromPings(pings), "2026-01-01T12:00:00Z");
});

test("fetchExecuteSignalLastPingAt does not use RR-shaped data", async () => {
  const at = await fetchExecuteSignalLastPingAt({
    alkTripId: "42",
    getGpsCoords: async () => [
      { coords: { lat: "10", lon: "20" }, deviceDT: "2026-02-15T08:30:00Z" },
    ],
  });
  assert.equal(at, "2026-02-15T08:30:00Z");
});

test("fetchTmGpsPingsForBreadcrumbs does not call tmsTripId when alk has data", async () => {
  let tmsCalled = false;
  const result = await fetchTmGpsPingsForBreadcrumbs({
    alkTripId: 99,
    tmsTripId: "PER-X",
    getGpsCoords: async () => [
      { coords: { lat: "1", lon: "2" }, deviceDT: "2026-01-01T00:00:00Z" },
    ],
    getGpsCoordsByTmsTripId: async () => {
      tmsCalled = true;
      return [];
    },
  });
  assert.equal(tmsCalled, false);
  assert.equal(result.pings.length, 1);
});