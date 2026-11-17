import test from "node:test";
import assert from "node:assert/strict";
import {
  fetchAllRrPings,
  fetchRrPingsWithFallback,
  shouldFallbackGpspingsToPageOne,
} from "../bridge.js";

test("shouldFallbackGpspingsToPageOne detects empty page 0", () => {
  assert.equal(
    shouldFallbackGpspingsToPageOne({
      pagePings: [],
      pageNumber: 0,
      usedStart: 0,
    }),
    true
  );
  assert.equal(
    shouldFallbackGpspingsToPageOne({
      pagePings: [{ PingNumber: 1 }],
      pageNumber: 0,
      usedStart: 0,
    }),
    false
  );
  assert.equal(
    shouldFallbackGpspingsToPageOne({
      pagePings: [],
      pageNumber: 0,
      usedStart: 0,
    }),
    true,
    "empty page 0 falls back even when totalPages would be 0 or 1"
  );
  assert.equal(
    shouldFallbackGpspingsToPageOne({
      pagePings: [],
      pageNumber: 1,
      usedStart: 1,
    }),
    false
  );
});

test("fetchAllRrPings retries page 1 when page 0 is empty", async () => {
  const calls = [];
  const ping = {
    PingNumber: 1,
    Latitude: 40.123456,
    Longitude: -74.654321,
    Timestamp: "2024-01-01T00:00:00",
    utcOffset: "+0000",
  };

  const result = await fetchAllRrPings({
    externalTripId: "PER-20261116231932",
    startPage: 0,
    rrGpsPingsFn: async (body) => {
      calls.push({ ...body });
      if (body.pageNumber === 0) {
        return { results: [], totalPages: 0, pageNumber: 0 };
      }
      return { results: [{ gpsPings: [ping] }], totalPages: 1, pageNumber: 1 };
    },
  });

  assert.equal(result.startPage, 1);
  assert.equal(result.pings.length, 1);
  assert.equal(calls[0].pageNumber, 0);
  assert.equal(calls[1].pageNumber, 1);
  assert.equal(calls[1].externalTripId, "PER-20261116231932");
});

test("fetchRrPingsWithFallback retries externalTripId when copilot returns 0", async () => {
  const ping = {
    PingNumber: 2,
    Latitude: 41,
    Longitude: -75,
    Timestamp: "2024-01-01T00:00:01",
    utcOffset: "+0000",
  };
  const calls = [];
  const result = await fetchRrPingsWithFallback({
    copilotTripId: "copilot-99",
    externalTripId: "PER-20261117011338",
    rrGpsPingsFn: async (body) => {
      calls.push(body);
      if (body.copilotTripId) {
        return { results: [], totalPages: 0, pageNumber: 0 };
      }
      return { results: [{ gpsPings: [ping] }], pageNumber: 1 };
    },
  });

  assert.equal(result.pings.length, 1);
  assert.equal(result.fetchKey, "external");
  assert.ok(calls.length >= 3, "copilot paging then external id");
  assert.ok(calls.some((c) => c.externalTripId === "PER-20261117011338"));
});

test("fetchRrPingsDeepResolve tries RR sibling copilotTripId", async () => {
  const ping = {
    PingNumber: 1,
    Latitude: 40,
    Longitude: -74,
    Timestamp: "2024-01-01T00:00:00",
    utcOffset: "+0000",
  };
  const { fetchRrPingsDeepResolve } = await import("../bridge.js");
  const deep = await fetchRrPingsDeepResolve({
    copilotTripId: "primary",
    externalTripId: "PER-1",
    siblingCopilotIds: ["sibling-a"],
    rrGpsPingsFn: async (body) => {
      if (body.copilotTripId === "sibling-a") {
        return { results: [{ gpsPings: [ping] }] };
      }
      return { results: [], totalPages: 0, pageNumber: 0 };
    },
  });
  assert.equal(deep.pings.length, 1);
  assert.equal(deep.fetchKey, "sibling");
  assert.equal(deep.resolvedCopilotTripId, "sibling-a");
});