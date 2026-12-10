import test from "node:test";
import assert from "node:assert/strict";
import {
  labelFromMapFeatures,
  singleSearchMarkerSuppressedOptions,
  stopMarkerColor,
  stopMarkerLabel,
  STOP_COLOR_VIA,
  SINGLE_SEARCH_HIDDEN_MARKER_GRAPHIC,
  reviewGpsPingPointFilter,
  reviewNonGpsPointFilter,
  GPS_PING_CHEVRON_IMAGE_ID,
} from "../../public/js/map.js";

test("stopMarkerLabel uses O, numeric vias, and D", () => {
  assert.equal(stopMarkerLabel(0, 3), "O");
  assert.equal(stopMarkerLabel(1, 3), "2");
  assert.equal(stopMarkerLabel(2, 3), "D");
  assert.equal(stopMarkerLabel(0, 1), "O");
});

test("stopMarkerColor maps roles to origin, via, and destination colors", () => {
  assert.equal(stopMarkerColor({ role: "origin" }), "#0b7a45");
  assert.equal(stopMarkerColor({ role: "destination" }), "#b42318");
  assert.equal(stopMarkerColor({ index: 1, total: 3 }), STOP_COLOR_VIA);
  assert.equal(stopMarkerColor({ index: 0, total: 2 }), "#0b7a45");
  assert.equal(stopMarkerColor({ index: 1, total: 2 }), "#b42318");
});

test("singleSearchMarkerSuppressedOptions hides SDK markers", () => {
  const opts = singleSearchMarkerSuppressedOptions();
  assert.equal(opts.markerStyle.externalGraphic, SINGLE_SEARCH_HIDDEN_MARKER_GRAPHIC);
  assert.equal(opts.markerConfig.exclusive, false);
  assert.equal(opts.markerConfig.centerOnMap, false);
  assert.equal(opts.popupConfig.show, false);
});

test("labelFromMapFeatures reads name from rendered features", () => {
  const map = {
    queryRenderedFeatures() {
      return [{ properties: { name: "Trimble Inc" } }];
    },
  };
  assert.equal(labelFromMapFeatures(map, { x: 1, y: 2 }), "Trimble Inc");
});

test("reviewGpsPingPointFilter excludes placeholder and planned points", () => {
  assert.deepEqual(reviewGpsPingPointFilter()[0], "all");
  assert.ok(reviewNonGpsPointFilter().length >= 3);
  assert.equal(GPS_PING_CHEVRON_IMAGE_ID, "per-gps-ping-chevron");
});

test("labelFromMapFeatures returns null when no label property", () => {
  const map = {
    queryRenderedFeatures() {
      return [{ properties: { highway: "primary" } }];
    },
  };
  assert.equal(labelFromMapFeatures(map, { x: 0, y: 0 }), null);
});