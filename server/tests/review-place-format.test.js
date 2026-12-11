import test from "node:test";
import assert from "node:assert/strict";
import {
  formatReviewPlaceDisplay,
  parseEmbeddedCoords,
} from "../../public/js/review-place-format.js";

test("parseEmbeddedCoords reads N/W fragments", () => {
  const c = parseEmbeddedCoords(", 39.321336N,76.624531W, , MD, 21211");
  assert.ok(c);
  assert.ok(Math.abs(c.lat - 39.321336) < 1e-6);
  assert.ok(Math.abs(c.lon - -76.624531) < 1e-6);
});

test("formatReviewPlaceDisplay uses site name with region line", () => {
  const out = formatReviewPlaceDisplay({
    label: "HomeBase",
    address: ", 39.321336N,76.624531W, , MD, 21211",
    lat: 39.321336,
    lon: -76.624531,
  });
  assert.equal(out.primary, "HomeBase");
  assert.equal(out.secondary, "MD • 21211");
  assert.match(out.title, /39\.321336/);
});

test("formatReviewPlaceDisplay formats route and county", () => {
  const out = formatReviewPlaceDisplay({
    label: "US 30 (West Market Street), York County, PA, 17403",
    address: "US 30 (West Market Street), York County, PA, 17403",
  });
  assert.equal(out.primary, "US 30 (West Market Street)");
  assert.equal(out.secondary, "York County • 17403");
});

test("formatReviewPlaceDisplay formats city with county and zip", () => {
  const out = formatReviewPlaceDisplay({
    label: "Hanover, PA, York County, 17331",
    address: "Hanover, PA, York County, 17331",
  });
  assert.equal(out.primary, "Hanover, PA");
  assert.equal(out.secondary, "York County • 17331");
});

test("formatReviewPlaceDisplay prefers street then region", () => {
  const out = formatReviewPlaceDisplay({
    label: "3500 Arborwood Court, Pikesville, MD",
    address: "3500 Arborwood Court, Pikesville, MD",
  });
  assert.equal(out.primary, "3500 Arborwood Court");
  assert.equal(out.secondary, "");
});

test("formatReviewPlaceDisplay hides coord-only label", () => {
  const out = formatReviewPlaceDisplay({
    label: "40.0N,75.0W",
    address: "40.0N,75.0W",
    lat: 40,
    lon: -75,
  });
  assert.equal(out.primary, "—");
  assert.match(out.title, /40\.000000/);
});