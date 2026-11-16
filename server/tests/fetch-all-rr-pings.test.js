import test from "node:test";
import assert from "node:assert/strict";
import { fetchAllRrPings, shouldFallbackGpspingsToPageOne } from "../bridge.js";

test("shouldFallbackGpspingsToPageOne detects empty page 0", () => {
  assert.equal(
    shouldFallbackGpspingsToPageOne({
      pagePings: [],
      totalPages: undefined,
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
      totalPages: 2,
      pageNumber: 0,
      usedStart: 0,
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
        return { results: [] };
      }
      return { results: [{ gpsPings: [ping] }] };
    },
  });

  assert.equal(result.startPage, 1);
  assert.equal(result.pings.length, 1);
  assert.equal(calls[0].pageNumber, 0);
  assert.equal(calls[1].pageNumber, 1);
  assert.equal(calls[1].externalTripId, "PER-20261116231932");
});