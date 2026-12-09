import test from "node:test";
import assert from "node:assert/strict";
import {
  labelFromMapFeatures,
  routeColorForId,
  singleSearchMarkerSuppressedOptions,
  stopMarkerColor,
  stopMarkerLabel,
  STOP_COLOR_VIA,
  SINGLE_SEARCH_HIDDEN_MARKER_GRAPHIC,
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

test("stopMarkerColor uses route line color for O/D when tripId or color is set", () => {
  const line = "#4338ca";
  assert.equal(stopMarkerColor({ role: "origin", color: line }), line);
  assert.equal(stopMarkerColor({ role: "destination", color: line }), line);
  assert.equal(stopMarkerColor({ index: 0, total: 3, color: line }), line);
  assert.equal(stopMarkerColor({ index: 2, total: 3, color: line }), line);
  assert.equal(stopMarkerColor({ index: 1, total: 3, color: line }), STOP_COLOR_VIA);

  const tripId = "trip-color-test-42";
  const fromTrip = routeColorForId(tripId);
  assert.equal(stopMarkerColor({ role: "origin", tripId }), fromTrip);
  assert.equal(stopMarkerColor({ role: "destination", tripId }), fromTrip);
  assert.equal(stopMarkerColor({ index: 1, total: 3, tripId }), STOP_COLOR_VIA);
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

test("labelFromMapFeatures returns null when no label property", () => {
  const map = {
    queryRenderedFeatures() {
      return [{ properties: { highway: "primary" } }];
    },
  };
  assert.equal(labelFromMapFeatures(map, { x: 0, y: 0 }), null);
});