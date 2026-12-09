import test from "node:test";
import assert from "node:assert/strict";
import {
  pickCurrentRrTrip,
  indexRrByExternalId,
  deriveOffRoute,
  deriveStale,
  combineRrTimestamp,
  compassToDegrees,
  formatCoord,
  convertRrPingToTmLocation,
  joinTrips,
  pingNumberOf,
  tmJoinName,
  buildJoinedTripView,
  computeEtaFromTmStops,
  normalizeTmGpsCoordsToPings,
  sanitizeExecuteListTrip,
  pingsToPointGeoJson,
  mapVisiblePingCount,
} from "../join.js";
import * as store from "../store.js";

test("pickCurrentRrTrip uses latest startTime", () => {
  const { current, others } = pickCurrentRrTrip([
    { externalTripID: "A", tripID: "1", startTime: "2026-01-01T10:00:00Z", status: "Modified" },
    { externalTripID: "A", tripID: "2", startTime: "2026-01-02T10:00:00Z", status: "InProgress" },
  ]);
  assert.equal(current.tripID, "2");
  assert.equal(others.length, 1);
  assert.equal(others[0].tripID, "1");
});

test("indexRrByExternalId groups duplicates", () => {
  const map = indexRrByExternalId([
    { externalTripID: "PER-1", tripID: "a" },
    { externalTripId: "PER-1", tripID: "b" },
    { externalTripID: "PER-2", tripID: "c" },
    { tripID: "d" },
  ]);
  assert.equal(map.get("PER-1").length, 2);
  assert.equal(map.get("PER-2").length, 1);
  assert.equal(map.has("undefined"), false);
});

test("deriveOffRoute Left without Rejoin", () => {
  assert.equal(
    deriveOffRoute([
      { eventType: "Left Route", timestamp: "2026-01-01T12:00:00", utcOffset: "-0500" },
    ]),
    true
  );
  assert.equal(
    deriveOffRoute([
      { eventType: "Left Route", timestamp: "2026-01-01T12:00:00", utcOffset: "-0500" },
      { eventType: "Rejoined Route", timestamp: "2026-01-01T12:30:00", utcOffset: "-0500" },
    ]),
    false
  );
});

test("deriveStale only for InProgress beyond 3 intervals", () => {
  const now = Date.parse("2026-01-01T12:00:00Z");
  assert.equal(
    deriveStale({
      status: "InProgress",
      lastPingAt: "2026-01-01T11:00:00Z",
      refreshIntervalSec: 300,
      now,
    }),
    true
  );
  assert.equal(
    deriveStale({
      status: "InProgress",
      lastPingAt: "2026-01-01T11:50:00Z",
      refreshIntervalSec: 300,
      now,
    }),
    false
  );
  assert.equal(
    deriveStale({
      status: "Completed",
      lastPingAt: "2026-01-01T11:00:00Z",
      refreshIntervalSec: 300,
      now,
    }),
    false
  );
});

test("computeEtaFromTmStops uses normalized TM latestArrivalTime", () => {
  const { eta, remainingMinutes } = computeEtaFromTmStops(
    [
      {
        status: "Open",
        eta: "2026-11-18T15:00:00-05:00",
      },
    ],
    Date.parse("2026-11-18T14:00:00-05:00")
  );
  assert.equal(eta, "2026-11-18T15:00:00-05:00");
  assert.equal(remainingMinutes, 60);
});

test("buildJoinedTripView maps TM currentETA (not the appointment window) onto trip eta", () => {
  const view = buildJoinedTripView({
    tmTrip: {
      alkTripId: "123",
      name: "PER-1",
      stops: [
        {
          currentETA: "2026-11-18T15:00:00-05:00",
          latestArrivalTime: "2026-11-18T18:00:00-05:00",
          stopStatus: "Open",
        },
      ],
    },
    rrTrip: { status: "InProgress", externalTripID: "PER-1", tripID: "9" },
    now: Date.parse("2026-11-18T14:00:00-05:00"),
  });
  assert.ok(view.eta);
  assert.equal(view.remainingMinutes, 60);
});

test("combineRrTimestamp attaches offset", () => {
  assert.equal(combineRrTimestamp("2024-09-30T10:45:08", "-0400"), "2024-09-30T10:45:08-04:00");
  assert.equal(combineRrTimestamp("2024-09-30T10:45:08Z", "-0400"), "2024-09-30T10:45:08Z");
});

test("compassToDegrees and formatCoord", () => {
  assert.equal(compassToDegrees("NE"), 45);
  assert.equal(compassToDegrees("n"), 0);
  assert.equal(formatCoord(34.0522), "34.0522");
  assert.equal(formatCoord(34.05), "34.0500");
});

test("convertRrPingToTmLocation handles PascalCase", () => {
  const loc = convertRrPingToTmLocation({
    PingNumber: 42,
    Latitude: 34.0522,
    Longitude: -118.2437,
    Timestamp: "2024-09-30T10:45:08",
    utcOffset: "-0400",
    Direction: "NE",
    Speed: 46.2,
    Altitude: 305.4,
  });
  assert.equal(loc.coords.lat, "34.0522");
  assert.equal(loc.coords.lon, "-118.2437");
  assert.equal(loc.deviceDT, "2024-09-30T10:45:08-04:00");
  assert.equal(loc.heading, 45);
  assert.equal(loc.speed, 46);
  assert.equal(loc.altitude, 305);
  assert.equal(pingNumberOf({ PingNumber: 42 }), 42);
});

test("joinTrips uses RR status not TM status", () => {
  const rrIndex = indexRrByExternalId([
    {
      externalTripID: "PER-JOIN",
      tripID: "99",
      status: "InProgress",
      startTime: "2026-01-01T00:00:00Z",
      oorDistance: 1.25,
    },
  ]);
  const [view] = joinTrips(
    [{ alkTripId: 1, name: "PER-JOIN", tripStatus: "Planned", tspDriverId: "Test_PRE", stops: [] }],
    rrIndex
  );
  assert.equal(view.status, "InProgress");
  assert.equal(view._tmTripStatus, "Planned");
  assert.equal(view.oorMiles, 1.25);
  assert.equal(view.rr.copilotTripId, "99");

  const [waiting] = joinTrips([{ alkTripId: 2, name: "NO-MATCH", tripStatus: "Dispatched" }], rrIndex);
  assert.equal(waiting.status, "Awaiting CoPilot");
});

test("tmJoinName falls back to tmsTripId", () => {
  assert.equal(tmJoinName({ tmsTripId: "PER-BAL-1" }), "PER-BAL-1");
  assert.equal(tmJoinName({ name: "Named", tmsTripId: "PER-BAL-1" }), "Named");
});

test("normalizeTmGpsCoordsToPings preserves string lat/lon from TM", () => {
  const [ping] = normalizeTmGpsCoordsToPings([
    { coords: { lat: "-33.8688", lon: "151.2093" }, deviceDT: "2026-03-01T08:00:00+11:00" },
  ]);
  assert.equal(ping.latitude, -33.8688);
  assert.equal(ping.longitude, 151.2093);
});

test("buildJoinedTripView keeps lat/lon on already-normalized stops", () => {
  const view = buildJoinedTripView({
    tmTrip: {
      alkTripId: 42,
      name: "PER-NORM",
      stops: [
        { stopType: "Origin", label: "A", lat: 39.32, lon: -76.62, status: "Open" },
        { stopType: "Destination", label: "B", lat: 39.4, lon: -76.71, status: "Open" },
      ],
    },
    rrTrip: {
      externalTripID: "PER-NORM",
      tripID: "42_1",
      status: "InProgress",
      oorDistance: 0,
    },
  });
  assert.equal(view.status, "InProgress");
  assert.equal(view.origin.lat, 39.32);
  assert.equal(view.destination.lon, -76.71);
});

test("mapVisiblePingCount matches deduped map markers", () => {
  const pings = [
    { PingNumber: 1, Latitude: 39.3, Longitude: -76.6 },
    { PingNumber: 2, Latitude: 39.3, Longitude: -76.6 },
    { PingNumber: 3, Latitude: 39.4, Longitude: -76.5 },
  ];
  assert.equal(mapVisiblePingCount(pings), 2);
});

test("pingsToPointGeoJson emits one Point per ping", () => {
  const geo = pingsToPointGeoJson(
    [
      {
        PingNumber: 1,
        Latitude: 39.3,
        Longitude: -76.6,
        deviceDT: "2025-06-01T14:30:00+00:00",
      },
      { PingNumber: 2, Latitude: 39.4, Longitude: -76.5, Timestamp: "2025-06-01T15:00:00Z" },
    ],
    { tripId: "trip-1" }
  );
  assert.equal(geo.features.length, 2);
  assert.equal(geo.features[0].geometry.type, "Point");
  assert.equal(geo.features[0].properties.tripId, "trip-1");
  assert.equal(geo.features[0].properties.latitude, "39.3");
  assert.equal(geo.features[0].properties.longitude, "-76.6");
  assert.equal(geo.features[0].properties.capturedAt, "2025-06-01T14:30:00+00:00");
  assert.equal(geo.features[1].properties.pingNumber, 2);
});

test("sanitizeExecuteListTrip strips actualPath and attaches local planned", () => {
  const planned = {
    type: "Feature",
    geometry: {
      type: "LineString",
      coordinates: [
        [-76.6, 39.3],
        [-76.7, 39.4],
      ],
    },
  };
  store.upsertTrip({
    alkTripId: "8801",
    name: "PER-SAN",
    plannedRoutePath: planned,
  });
  try {
    const raw = buildJoinedTripView({
      tmTrip: { alkTripId: "8801", name: "PER-SAN", stops: [] },
      actualPath: { type: "FeatureCollection", features: [planned] },
    });
    const out = sanitizeExecuteListTrip(raw);
    assert.equal(out.actualPath, null);
    assert.equal(out.plannedPath.geometry.type, "LineString");
  } finally {
    store.removeTrip("8801");
  }
});
