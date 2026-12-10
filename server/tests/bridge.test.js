import test from "node:test";
import assert from "node:assert/strict";
import {
  convertRrPingToTmLocation,
  combineRrTimestamp,
  pingNumberOf,
} from "../join.js";
import { pickPingList, lastPingAtFromPings, bridgeTrip } from "../bridge.js";
import * as store from "../store.js";
import {
  deriveSimulatedTmLocationsFromRoutePath,
  GPS_PING_SOURCE_COPILOT,
  sliceSimulatedForwardBatch,
} from "../gps-ping-source.js";

/** Cursor filtering logic mirrored for unit coverage without live TM/RR. */
function filterNewPings(pings, cursor) {
  const lastNum = Number(cursor.lastForwardedPingNumber) || 0;
  return pings.filter((p) => {
    const n = pingNumberOf(p);
    if (n != null) return n > lastNum;
    if (!cursor.lastForwardedAt) return true;
    const ts = Date.parse(
      combineRrTimestamp(p.Timestamp || p.timestamp, p.utcOffset || p.UtcOffset) || 0
    );
    return Number.isFinite(ts) && ts > Date.parse(cursor.lastForwardedAt);
  });
}

test("pickPingList reads nested gpsPings and flat pings", () => {
  const nested = pickPingList({
    results: [{ gpsPings: [{ PingNumber: 1, Latitude: 1, Longitude: 2 }] }],
  });
  assert.equal(nested.length, 1);
  assert.equal(nested[0].PingNumber, 1);

  assert.deepEqual(
    pickPingList({
      gpsPings: [{ PingNumber: 2, Latitude: 3, Longitude: 4 }],
    }).map((p) => p.PingNumber),
    [2]
  );

  assert.deepEqual(
    pickPingList({
      results: [{ PingNumber: 3, Latitude: 5, Longitude: 6 }],
    }).map((p) => p.PingNumber),
    [3]
  );

  assert.deepEqual(
    pickPingList({
      pings: [{ PingNumber: 4, Latitude: 1, Longitude: 2 }],
    }).map((p) => p.PingNumber),
    [4]
  );
});

test("cursor drops already forwarded ping numbers", () => {
  const pings = [
    { PingNumber: 1, Latitude: 1, Longitude: 2, Timestamp: "2024-01-01T00:00:01", utcOffset: "+0000" },
    { PingNumber: 2, Latitude: 1, Longitude: 2, Timestamp: "2024-01-01T00:00:02", utcOffset: "+0000" },
    { PingNumber: 3, Latitude: 1, Longitude: 2, Timestamp: "2024-01-01T00:00:03", utcOffset: "+0000" },
  ];
  const fresh = filterNewPings(pings, { lastForwardedPingNumber: 2, lastForwardedAt: null });
  assert.deepEqual(
    fresh.map((p) => p.PingNumber),
    [3]
  );
  const locs = fresh.map((p) => convertRrPingToTmLocation(p));
  assert.equal(locs[0].deviceDT, "2024-01-01T00:00:03+00:00");
});

test("simulated ELD slots forward one TM location per cycle without RR conversion", () => {
  const route = {
    type: "Feature",
    geometry: {
      type: "LineString",
      coordinates: [
        [-78, 40],
        [-77.9, 40.1],
        [-77.8, 40.2],
      ],
    },
    properties: {},
  };
  const slots = deriveSimulatedTmLocationsFromRoutePath(route, {
    baseTime: Date.parse("2025-06-01T10:00:00Z"),
    pingTarget: 3,
    provider: "geotab",
  });
  const fresh = slots.filter((s) => s.pingNumber > 0);
  const forward = sliceSimulatedForwardBatch(fresh);
  assert.equal(forward.length, 1);
  assert.deepEqual(forward[0].location.coords, slots[0].location.coords);
  assert.ok(!("Latitude" in forward[0]));
  assert.equal(lastPingAtFromPings(slots), slots.at(-1).location.deviceDT);
});

test("bridgeTrip skips RR fetch when GPS ping source is CoPilot", async () => {
  store.updateSettings({ gpsPingSource: GPS_PING_SOURCE_COPILOT });
  const tripId = `bridge-copilot-skip-${Date.now()}`;

  const result = await bridgeTrip({
    alkTripId: tripId,
    tmsTripId: "PER-COPILOT",
    name: "PER-COPILOT",
    copilotTripId: "rr-99",
    status: "InProgress",
  });

  assert.equal(result.skipped, true);
  assert.equal(result.skipReason, "copilot_tm_direct");
  assert.equal(result.fetched, 0);
  assert.equal(result.forwarded, 0);
  assert.equal(result.error, null);
});
