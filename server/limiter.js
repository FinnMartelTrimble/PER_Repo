/**
 * Token-bucket rate limiter for Route Reporter endpoints (DESIGN.md §7).
 * Limits:
 *   gpspings — 1 per second
 *   search   — 100 per minute
 *   trip     — 5 per second
 *   road_events / safety_events / stops — share the trip bucket (5/s) as a
 *   conservative default until RR publishes separate quotas.
 */

const BUCKETS = {
  gpspings: { capacity: 1, refillPerMs: 1 / 1000 },
  search: { capacity: 100, refillPerMs: 100 / 60_000 },
  trip: { capacity: 5, refillPerMs: 5 / 1000 },
  road_events: { capacity: 5, refillPerMs: 5 / 1000 },
  safety_events: { capacity: 5, refillPerMs: 5 / 1000 },
  stops: { capacity: 5, refillPerMs: 5 / 1000 },
};

const state = new Map();

function bucketState(name) {
  const cfg = BUCKETS[name] || BUCKETS.trip;
  let s = state.get(name);
  if (!s) {
    s = { tokens: cfg.capacity, updatedAt: Date.now(), waiting: 0, cfg };
    state.set(name, s);
  }
  return s;
}

function refill(s, now = Date.now()) {
  const elapsed = Math.max(0, now - s.updatedAt);
  s.tokens = Math.min(s.cfg.capacity, s.tokens + elapsed * s.cfg.refillPerMs);
  s.updatedAt = now;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Wait until a token is available for `name`, then consume one.
 * @returns {{ waitedMs: number, queueDepth: number }}
 */
export async function acquire(name) {
  const s = bucketState(name);
  s.waiting += 1;
  const started = Date.now();
  try {
    for (;;) {
      refill(s);
      if (s.tokens >= 1) {
        s.tokens -= 1;
        const waitedMs = Date.now() - started;
        if (waitedMs > 0) {
          console.log(`[limiter] ${name} waited ${waitedMs}ms queue=${s.waiting}`);
        }
        return { waitedMs, queueDepth: s.waiting };
      }
      const need = 1 - s.tokens;
      const waitMs = Math.max(5, Math.ceil(need / s.cfg.refillPerMs));
      await sleep(Math.min(waitMs, 250));
    }
  } finally {
    s.waiting = Math.max(0, s.waiting - 1);
  }
}

/** Snapshot for poll health / refresh chip. */
export function limiterStats() {
  const now = Date.now();
  const out = {};
  for (const name of Object.keys(BUCKETS)) {
    const s = bucketState(name);
    refill(s, now);
    out[name] = {
      tokens: Number(s.tokens.toFixed(2)),
      capacity: s.cfg.capacity,
      waiting: s.waiting,
    };
  }
  return out;
}

/** Test helper — reset buckets between unit tests. */
export function resetLimiter() {
  state.clear();
}

export const limiterBuckets = { ...BUCKETS };
