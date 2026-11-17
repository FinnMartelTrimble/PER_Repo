import test from "node:test";
import assert from "node:assert/strict";
import {
  MAP_STYLE_IDS,
  DEFAULT_MAP_STYLE,
  resolveMapStyleId,
} from "../map-style.js";

test("resolveMapStyleId accepts known Trimble style ids", () => {
  for (const id of MAP_STYLE_IDS) {
    assert.equal(resolveMapStyleId(id), id);
    assert.equal(resolveMapStyleId(id.toLowerCase()), id);
  }
});

test("resolveMapStyleId falls back for unknown values", () => {
  assert.equal(resolveMapStyleId("SATELLITE"), DEFAULT_MAP_STYLE);
  assert.equal(resolveMapStyleId(""), DEFAULT_MAP_STYLE);
  assert.equal(resolveMapStyleId(null), DEFAULT_MAP_STYLE);
});