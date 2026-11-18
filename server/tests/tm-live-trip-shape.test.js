import test from "node:test";
import assert from "node:assert/strict";
import { buildJoinedTripView } from "../join.js";

// Trimmed from live TM Get Trip for alkTripId 335439189 (InProgress, dispatched via PER).
const liveTmTrip = {
  alkTripId: 335439189,
  tmsTripId: "PER-20261118144503",
  name: "PER-20261118144503",
  tripStatus: "InProgress",
  actualStartDate: "2026-11-18T14:46:18+00:00",
  tspDriverId: "Test_PRE",
  plannedStartLocation: {
    address: { StreetAddress: "4355 West Market Street  (US-30)", city: "York", state: "PA" },
    coords: { lat: "39.929709", lon: "-76.817935" },
    label: "4355 West Market Street  (US-30), York, PA, US, York 17408",
  },
  stops: [
    {
      plannedETA: "2026-11-18T10:06:00-05:00",
      currentETA: "2026-11-18T10:07:00-05:00",
      earliestArrivalTime: null,
      latestArrivalTime: null,
      stopStatus: "Open",
      stopArrivalStatus: "Late",
      location: {
        address: { StreetAddress: "", city: "Hanover", state: "PA", zip: "17331" },
        coords: { lat: "39.825468", lon: "-76.971581" },
        label: "Hanover, PA, US, York 17331",
      },
      stopSequence: 0,
      stopType: "Destination",
    },
  ],
};

const rrTrip = { tripID: "335439189_1", externalTripID: "PER-20261118144503", status: "InProgress" };

test("live TM stop currentETA drives trip and stop ETA", () => {
  const view = buildJoinedTripView({
    tmTrip: liveTmTrip,
    rrTrip,
    now: Date.parse("2026-11-18T14:50:00Z"),
  });
  assert.equal(view.eta, "2026-11-18T10:07:00-05:00");
  assert.equal(view.stops[0].eta, "2026-11-18T10:07:00-05:00");
  assert.equal(view.remainingMinutes, 17);
  assert.equal(view.stops[0].label, "Hanover, PA, US, York 17331");
});

test("origin dropped by dispatch is rebuilt, not equal to destination", () => {
  const view = buildJoinedTripView({ tmTrip: liveTmTrip, rrTrip });
  assert.equal(view.stops.length, 1);
  assert.equal(view.origin.stopType, "Origin");
  assert.equal(view.origin.departed, true);
  assert.equal(view.origin.lat, 39.929709);
  assert.notEqual(view.origin.lat, view.destination.lat);
  assert.equal(view.origin.eta, "2026-11-18T14:46:18+00:00");
});

test("local plannedOrigin snapshot wins over TM plannedStartLocation", () => {
  const view = buildJoinedTripView({
    tmTrip: liveTmTrip,
    rrTrip,
    localTrip: {
      plannedOrigin: { coords: { lat: "40.0", lon: "-77.0" }, label: "Planned origin" },
    },
  });
  assert.equal(view.origin.label, "Planned origin");
  assert.equal(view.origin.lat, 40);
});

test("arrived stop uses actualArrivalTime", () => {
  const view = buildJoinedTripView({
    tmTrip: {
      ...liveTmTrip,
      stops: [
        {
          ...liveTmTrip.stops[0],
          stopStatus: "Arrived",
          actualArrivalTime: "2026-11-18T10:09:00-05:00",
        },
      ],
    },
    rrTrip,
  });
  assert.equal(view.stops[0].eta, "2026-11-18T10:09:00-05:00");
});
