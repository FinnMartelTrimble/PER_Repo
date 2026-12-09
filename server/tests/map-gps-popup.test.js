import test from "node:test";
import assert from "node:assert/strict";

import { formatPingCapturedAt, gpsPingPopupHtml } from "../../public/js/map.js";

test("formatPingCapturedAt parses ISO timestamps", () => {
  const label = formatPingCapturedAt("2025-06-01T18:00:00Z");
  assert.notEqual(label, "—");
  assert.notEqual(label, "2025-06-01T18:00:00Z");
});

test("gpsPingPopupHtml includes lat, lon, and capture time fields", () => {
  const html = gpsPingPopupHtml({
    latitude: "39.30123",
    longitude: "-76.60234",
    capturedAt: "2025-06-01T18:00:00Z",
    pingNumber: 7,
  });
  assert.match(html, /GPS ping #7/);
  assert.match(html, /39\.30123/);
  assert.match(html, /-76\.60234/);
  assert.match(html, /Latitude/);
  assert.match(html, /Captured/);
});