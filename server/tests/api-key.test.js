import test from "node:test";
import assert from "node:assert/strict";

import {
  hasApiKey,
  getApiKey,
  setApiKey,
  clearRuntimeApiKey,
  TrimbleError,
} from "../trimble.js";

test("setApiKey rejects empty values without echoing input", () => {
  assert.throws(
    () => setApiKey(""),
    (err) => err instanceof TrimbleError && err.status === 400 && !String(err.message).includes("sk-")
  );
  assert.throws(() => setApiKey("   "), (err) => err instanceof TrimbleError && err.status === 400);
  assert.throws(() => setApiKey(null), (err) => err instanceof TrimbleError && err.status === 400);
});

test("setApiKey installs a runtime key for this process", () => {
  const prev = process.env.TRIMBLE_API_KEY;
  const marker = `per-test-key-${Date.now()}`;
  try {
    clearRuntimeApiKey();
    delete process.env.TRIMBLE_API_KEY;
    assert.equal(hasApiKey(), false);
    setApiKey(marker);
    assert.equal(hasApiKey(), true);
    assert.equal(getApiKey(), marker);
    assert.equal(process.env.TRIMBLE_API_KEY, marker);
  } finally {
    clearRuntimeApiKey();
    if (prev === undefined) delete process.env.TRIMBLE_API_KEY;
    else process.env.TRIMBLE_API_KEY = prev;
  }
});
