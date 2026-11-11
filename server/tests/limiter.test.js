import test from "node:test";
import assert from "node:assert/strict";
import { acquire, resetLimiter, limiterStats } from "../limiter.js";

test("gpspings allows 1 token then waits", async () => {
  resetLimiter();
  const a = await acquire("gpspings");
  assert.equal(a.waitedMs, 0);
  const t0 = Date.now();
  const b = await acquire("gpspings");
  const elapsed = Date.now() - t0;
  assert.ok(elapsed >= 800, `expected ~1s wait, got ${elapsed}ms`);
  assert.ok(b.waitedMs >= 800);
  const stats = limiterStats();
  assert.ok(stats.gpspings.capacity === 1);
});

test("search bucket has capacity 100", async () => {
  resetLimiter();
  for (let i = 0; i < 5; i++) {
    const r = await acquire("search");
    assert.equal(r.waitedMs, 0);
  }
  assert.ok(limiterStats().search.tokens <= 100);
});
