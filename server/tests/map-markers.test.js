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
  GPS_PING_CHEVRON_CANVAS_PX,
  GPS_BREADCRUMB_RADIUS_MAX,
  drawGpsPingChevronCanvas,
  gpsPingChevronMapIconSize,
  gpsPingChevronLogicalPx,
  GPS_PING_CHEVRON_DISPLAY_PX,
  GPS_PING_CHEVRON_PIXEL_RATIO,
  reviewGpsPingChevronMapIconSize,
  reviewGpsPingChevronMapIconSizeExpr,
  createGpsPingChevronCanvasElement,
  EXECUTE_VEHICLE_ICON_PX,
  mergeReviewTripRouteFeatures,
} from "../../public/js/map.js";
import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "../..");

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

test("mergeReviewTripRouteFeatures keeps planned line when detail adds GPS points only", () => {
  const planned = {
    type: "Feature",
    geometry: { type: "LineString", coordinates: [[0, 0], [1, 1]] },
    properties: { kind: "planned" },
  };
  const ping = {
    type: "Feature",
    geometry: { type: "Point", coordinates: [0.5, 0.5] },
    properties: { kind: "actual", pingCount: 4 },
  };
  const merged = mergeReviewTripRouteFeatures([planned], [ping]);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].properties.kind, "planned");
  assert.equal(merged[1].properties.kind, "actual");
});

test("reviewGpsPingPointFilter excludes placeholder and planned points", () => {
  assert.deepEqual(reviewGpsPingPointFilter()[0], "all");
  assert.ok(reviewNonGpsPointFilter().length >= 3);
  assert.equal(GPS_PING_CHEVRON_IMAGE_ID, "per-gps-ping-chevron");
});

test("createGpsChevronIconElement uses Modus circle navigation arrow fill", () => {
  const mapJs = fs.readFileSync(path.join(repoRoot, "public/js/map.js"), "utf8");
  assert.match(mapJs, /modus-icon-circle-navigation-arrow-fill/);
  assert.match(mapJs, /per-gps-chevron-icon/);
});

test("createGpsPingChevronCanvasElement sizes canvas for Execute vehicle display", () => {
  const style = { width: "", height: "" };
  globalThis.document = {
    createElement() {
      return {
        tagName: "CANVAS",
        width: 0,
        height: 0,
        style,
        setAttribute() {},
        getContext() {
          const noop = () => {};
          return {
            save: noop,
            restore: noop,
            clearRect: noop,
            beginPath: noop,
            closePath: noop,
            moveTo: noop,
            lineTo: noop,
            arc: noop,
            fill: noop,
            fillStyle: "",
          };
        },
      };
    },
  };
  const el = createGpsPingChevronCanvasElement({
    displayPx: EXECUTE_VEHICLE_ICON_PX,
  });
  assert.equal(el.tagName, "CANVAS");
  assert.equal(el.width, GPS_PING_CHEVRON_CANVAS_PX);
  assert.equal(el.style.width, `${EXECUTE_VEHICLE_ICON_PX}px`);
  assert.equal(el.style.height, `${EXECUTE_VEHICLE_ICON_PX}px`);
});

test("gpsPingChevronMapIconSize accounts for pixelRatio (RR screen diameter)", () => {
  assert.equal(
    gpsPingChevronLogicalPx(),
    GPS_PING_CHEVRON_CANVAS_PX / GPS_PING_CHEVRON_PIXEL_RATIO
  );
  assert.equal(gpsPingChevronMapIconSize(), GPS_PING_CHEVRON_DISPLAY_PX / gpsPingChevronLogicalPx());
  assert.equal(reviewGpsPingChevronMapIconSize(), gpsPingChevronMapIconSize());
  assert.ok(gpsPingChevronMapIconSize() > 0.5, "icon-size should be ~0.55+ not pinhead ~0.29");
  assert.equal(reviewGpsPingChevronMapIconSizeExpr()[0], "interpolate");
});

test("drawGpsPingChevronCanvas fills ring, blue disc, external white chevron", () => {
  const size = GPS_PING_CHEVRON_CANVAS_PX;
  const cy = size * 0.54;
  const outerR = size * 0.4;
  const fills = [];
  let tipY;
  const ctx = {
    save() {},
    restore() {},
    clearRect() {},
    beginPath() {},
    closePath() {},
    moveTo(_x, y) {
      tipY = y;
    },
    lineTo() {},
    arc() {},
    get shadowColor() {
      return "";
    },
    set shadowColor(_) {},
    get shadowBlur() {
      return 0;
    },
    set shadowBlur(_) {},
    get shadowOffsetY() {
      return 0;
    },
    set shadowOffsetY(_) {},
    set fillStyle(color) {
      fills.push(color);
    },
    fill() {},
  };
  drawGpsPingChevronCanvas(ctx, size, { trackColor: "#0063a3" });
  assert.deepEqual(fills, ["#ffffff", "#0063a3", "#ffffff"]);
  assert.ok(tipY < cy - outerR, "chevron tip must sit outside the disc");
});

test("labelFromMapFeatures returns null when no label property", () => {
  const map = {
    queryRenderedFeatures() {
      return [{ properties: { highway: "primary" } }];
    },
  };
  assert.equal(labelFromMapFeatures(map, { x: 0, y: 0 }), null);
});