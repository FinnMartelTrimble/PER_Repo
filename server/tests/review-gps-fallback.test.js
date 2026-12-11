import test from "node:test";
import assert from "node:assert/strict";
import {
  REVIEW_RR_PING_TRUST_MIN,
  shouldUseRrPingsForReview,
  pickReviewBreadcrumbPings,
} from "../review.js";

const mkPing = (n) => ({ PingNumber: n, Latitude: 39 + n * 0.01, Longitude: -76.6 });

test("REVIEW_RR_PING_TRUST_MIN is 1 — RR needs strictly more than one ping", () => {
  assert.equal(REVIEW_RR_PING_TRUST_MIN, 1);
  assert.equal(shouldUseRrPingsForReview(0), false);
  assert.equal(shouldUseRrPingsForReview(1), false);
  assert.equal(shouldUseRrPingsForReview(2), true);
  assert.equal(shouldUseRrPingsForReview(42), true);
});

test("pickReviewBreadcrumbPings prefers RR when indexed with >1 ping", () => {
  const rr = [mkPing(1), mkPing(2), mkPing(3)];
  const execute = [mkPing(10), mkPing(11)];
  const choice = pickReviewBreadcrumbPings({ rrPings: rr, executePings: execute });
  assert.equal(choice.source, "rr");
  assert.equal(choice.pings.length, 3);
});

test("pickReviewBreadcrumbPings falls back to execute-cache when RR has ≤1 ping", () => {
  const rrSingle = [mkPing(1)];
  const execute = [mkPing(2), mkPing(3), mkPing(4)];
  let choice = pickReviewBreadcrumbPings({ rrPings: rrSingle, executePings: execute });
  assert.equal(choice.source, "execute-cache");
  assert.equal(choice.pings.length, 3);

  choice = pickReviewBreadcrumbPings({ rrPings: [], executePings: execute });
  assert.equal(choice.source, "execute-cache");
  assert.equal(choice.pings.length, 3);
});

test("pickReviewBreadcrumbPings uses sparse RR when Execute cache is also empty", () => {
  const rrSingle = [mkPing(1)];
  const choice = pickReviewBreadcrumbPings({ rrPings: rrSingle, executePings: [] });
  assert.equal(choice.source, "rr");
  assert.equal(choice.pings.length, 1);
});

test("pickReviewBreadcrumbPings stays on RR when both sources empty", () => {
  const choice = pickReviewBreadcrumbPings({ rrPings: [], executePings: [] });
  assert.equal(choice.source, "rr");
  assert.deepEqual(choice.pings, []);
});