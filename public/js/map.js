/** Persisted style id → friendly label (Settings). */
export const MAP_STYLE_OPTIONS = [
  { id: "TRANSPORTATION", label: "Transportation" },
  { id: "TRANSPORTATION_DARK", label: "Transportation (dark)" },
  { id: "DATALIGHT", label: "Data (light)" },
  { id: "DATADARK", label: "Data (dark)" },
];

export const DEFAULT_MAP_STYLE_ID = "TRANSPORTATION";

const TRIMBLE_STYLE_BY_ID = {
  TRANSPORTATION: "TRANSPORTATION",
  TRANSPORTATION_DARK: "TRANSPORTATION_DARK",
  DATALIGHT: "DATALIGHT",
  DATADARK: "DATADARK",
};

const ROUTE_SOURCE = "per-route";
const ROUTE_LAYER = "per-route-line";
const ROUTE_CASING_LAYER = "per-route-line-casing";
const ROUTE_HIT_LAYER = "per-route-hit";
const BREADCRUMB_SOURCE = "per-breadcrumb";
/** @deprecated Legacy dashed chord line; hidden when point layer is active. */
const BREADCRUMB_LAYER = "per-breadcrumb-line";
export const BREADCRUMB_POINT_LAYER = "per-breadcrumb-points";
const BREADCRUMB_TRAVELED_SOURCE = "per-breadcrumb-traveled";
const BREADCRUMB_TRAVELED_LAYER = "per-breadcrumb-traveled-line";
const ROUTE_PROGRESS_SOURCE = "per-route-progress";
const ROUTE_DRIVEN_CASING_LAYER = "per-route-driven-casing";
const ROUTE_DRIVEN_LAYER = "per-route-driven";
const ROUTE_REMAINING_CASING_LAYER = "per-route-remaining-casing";
const ROUTE_REMAINING_LAYER = "per-route-remaining";

/** Dashed pattern for driven (traveled) portion of Execute planned route. */
export const DRIVEN_ROUTE_DASH = [2, 1.35];

/** @deprecated Driven route uses trip color + {@link DRIVEN_ROUTE_DASH}; kept for older callers. */
export const DRIVEN_ROUTE_COLOR = "#8b939e";

/** Session cache so custom layers survive basemap `style.load` without a manual refresh. */
const mapOverlaySession = new WeakMap();

const REVIEW_SOURCE = "per-review-routes";
const REVIEW_LAYER = "per-review-routes-line";
const REVIEW_CASING_LAYER = "per-review-routes-line-casing";
const REVIEW_PLACEHOLDER_LAYER = "per-review-routes-placeholder";
const REVIEW_PLACEHOLDER_CASING_LAYER = "per-review-routes-placeholder-casing";
const REVIEW_POINT_LAYER = "per-review-routes-point";
const REVIEW_GPS_PING_LAYER = "per-review-gps-pings";
const REVIEW_HIT_LAYER = "per-review-routes-hit";

export const GPS_PING_CHEVRON_IMAGE_ID = "per-gps-ping-chevron";
/** High-res raster for map symbol + DOM markers (Route Reporter chevron). */
export const GPS_PING_CHEVRON_CANVAS_PX = 64;
export const GPS_PING_CHEVRON_PIXEL_RATIO = 2;
/** Logical map-image px (`canvas ÷ pixelRatio`); multiply by `icon-size` for screen px. */
export function gpsPingChevronLogicalPx() {
  return GPS_PING_CHEVRON_CANVAS_PX / GPS_PING_CHEVRON_PIXEL_RATIO;
}
/** Map symbol scale: target screen diameter ÷ logical image px. */
export function gpsPingChevronMapIconSize(displayPx = GPS_PING_CHEVRON_DISPLAY_PX) {
  return displayPx / gpsPingChevronLogicalPx();
}
/** Review `per-review-gps-pings` — Route Reporter visibility at road scale. */
export function reviewGpsPingChevronMapIconSize() {
  return gpsPingChevronMapIconSize(GPS_PING_CHEVRON_DISPLAY_PX);
}
/** Slight zoom compensation so chevrons stay RR-sized across overview zooms. */
export function reviewGpsPingChevronMapIconSizeExpr() {
  const base = reviewGpsPingChevronMapIconSize();
  return [
    "interpolate",
    ["linear"],
    ["zoom"],
    9,
    base * 0.82,
    11,
    base * 0.92,
    13,
    base,
    16,
    base * 1.06,
  ];
}

/** Primary / fallback planned-route stroke (Trimble blue). */
export const PRIMARY_ROUTE_COLOR = "#0063a3";

/** Stop marker colors: origin, intermediate stop/via, destination. */
export const STOP_COLOR_ORIGIN = "#0b7a45";
export const STOP_COLOR_VIA = "#0063a3";
export const STOP_COLOR_DESTINATION = "#b42318";

const ROUTE_LINE_OPACITY = 0.58;
export const ROUTE_LINE_WIDTH = 4.25;
const ROUTE_LINE_BLUR = 0.22;
const ROUTE_CASING_EXTRA_WIDTH = 2.75;
const ROUTE_CASING_WIDTH = ROUTE_LINE_WIDTH + ROUTE_CASING_EXTRA_WIDTH;
/** Soft halo under trip-colored strokes (glass map; reads on light/dark basemaps). */
const ROUTE_CASING_COLOR = "#f1f5f9";
const ROUTE_CASING_OPACITY = 0.4;
const ROUTE_CASING_BLUR = 0.7;
const REVIEW_PLACEHOLDER_LINE_WIDTH = 2.25;
const REVIEW_PLACEHOLDER_CASING_WIDTH =
  REVIEW_PLACEHOLDER_LINE_WIDTH + ROUTE_CASING_EXTRA_WIDTH;

function routeLineLayout() {
  return { "line-join": "round", "line-cap": "round" };
}

function routeLineCasingPaint(width = ROUTE_CASING_WIDTH) {
  return {
    "line-color": ROUTE_CASING_COLOR,
    "line-width": width,
    "line-opacity": ROUTE_CASING_OPACITY,
    "line-blur": ROUTE_CASING_BLUR,
  };
}

function routeLineCorePaint({
  width = ROUTE_LINE_WIDTH,
  opacity = ROUTE_LINE_OPACITY,
  dash,
} = {}) {
  const paint = {
    "line-color": ROUTE_COLOR_EXPR,
    "line-width": width,
    "line-opacity": opacity,
    "line-blur": ROUTE_LINE_BLUR,
  };
  if (dash) {
    paint["line-dasharray"] = dash;
  }
  return paint;
}

function syncRouteLineCorePaint(map, layerId, opts) {
  if (!map.getLayer(layerId)) return;
  const paint = routeLineCorePaint(opts);
  map.setPaintProperty(layerId, "line-color", paint["line-color"]);
  map.setPaintProperty(layerId, "line-width", paint["line-width"]);
  map.setPaintProperty(layerId, "line-opacity", paint["line-opacity"]);
  map.setPaintProperty(layerId, "line-blur", paint["line-blur"]);
  if (opts?.dash) {
    map.setPaintProperty(layerId, "line-dasharray", opts.dash);
  }
  map.setLayoutProperty(layerId, "line-cap", "round");
}

function syncRouteLineCasingPaint(map, layerId, width = ROUTE_CASING_WIDTH) {
  if (!map.getLayer(layerId)) return;
  const paint = routeLineCasingPaint(width);
  map.setPaintProperty(layerId, "line-color", paint["line-color"]);
  map.setPaintProperty(layerId, "line-width", paint["line-width"]);
  map.setPaintProperty(layerId, "line-opacity", paint["line-opacity"]);
  map.setPaintProperty(layerId, "line-blur", paint["line-blur"]);
  map.setLayoutProperty(layerId, "line-cap", "round");
}

function ensureRouteLineCasingLayer(map, { id, source, filter, width, beforeId }) {
  if (map.getLayer(id)) {
    syncRouteLineCasingPaint(map, id, width);
    return;
  }
  map.addLayer(
    {
      id,
      type: "line",
      source,
      ...(filter ? { filter } : {}),
      layout: routeLineLayout(),
      paint: routeLineCasingPaint(width),
    },
    beforeId
  );
}

/** Planned route line width (px); GPS pings size relative to this (Route Reporter scale). */
export const GPS_ROUTE_LINE_WIDTH_PX = ROUTE_LINE_WIDTH;
/** History ping circle radius (px) at full fade — ≈2× planned route line width (RR scale). */
export const GPS_BREADCRUMB_RADIUS_MAX = ROUTE_LINE_WIDTH * 2;
export const GPS_BREADCRUMB_RADIUS_MIN = ROUTE_LINE_WIDTH * 2 * 0.72;
export const GPS_BREADCRUMB_STROKE_WIDTH = 2;
/** Screen diameter for map-symbol GPS chevrons (Review + Execute history). */
export const GPS_PING_CHEVRON_DISPLAY_PX = Math.round(ROUTE_LINE_WIDTH * 6.5);
/** Live vehicle chevron (px); same Route Reporter scale as history, slightly larger for emphasis. */
export const EXECUTE_VEHICLE_ICON_PX = Math.round(ROUTE_LINE_WIDTH * 7);
/** Collocated GPS pings collapse at this decimal precision (matches TM `join` dedupe). */
export const MAP_PING_LOC_PRECISION = 5;

export function gpsBreadcrumbCircleRadiusExpr() {
  return [
    "interpolate",
    ["linear"],
    ["coalesce", ["get", "historyFade"], 1],
    0,
    GPS_BREADCRUMB_RADIUS_MIN,
    1,
    GPS_BREADCRUMB_RADIUS_MAX,
  ];
}

function stopRoleFromIndex(index, total) {
  if (index <= 0) return "origin";
  if (total != null && index >= total - 1) return "destination";
  return "via";
}

/** Resolve marker fill from TM stop role or list position. */
export function stopMarkerColor({ index, total, role, stopType } = {}) {
  const raw = role ?? stopType;
  if (raw != null && raw !== "") {
    const r = String(raw).toLowerCase();
    if (r === "origin") return STOP_COLOR_ORIGIN;
    if (r === "destination") return STOP_COLOR_DESTINATION;
    return STOP_COLOR_VIA;
  }
  if (index != null && total != null) {
    return stopMarkerColor({ role: stopRoleFromIndex(index, total) });
  }
  return STOP_COLOR_VIA;
}

/** Coords from a stop, origin/destination object, or TM location wrapper. */
export function coordsFromStopLike(place) {
  if (!place) return null;
  const lat = Number(
    place.lat ??
      place.location?.coords?.lat ??
      place.Location?.Coords?.Lat ??
      place.location?.Coords?.Lat
  );
  const lon = Number(
    place.lon ??
      place.location?.coords?.lon ??
      place.Location?.Coords?.Lon ??
      place.location?.Coords?.Lon
  );
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return { lat, lon };
}

/** First and last coordinates along a flattened route path. */
export function endpointsFromPath(routePath) {
  const coords = flattenRouteCoords(routePath);
  if (!coords.length) return { origin: null, destination: null };
  const [oLon, oLat] = coords[0];
  const [dLon, dLat] = coords[coords.length - 1];
  return {
    origin: { lat: oLat, lon: oLon },
    destination:
      coords.length > 1 ? { lat: dLat, lon: dLon } : { lat: oLat, lon: oLon },
  };
}

/**
 * Resolve origin/destination coords from explicit fields, stop list, then route geometry.
 */
export function resolveRouteEndpoints({ routePath, stops, origin, destination } = {}) {
  const pathCoords = routePath ? flattenRouteCoords(routePath) : [];
  const fromPath = pathCoords.length
    ? endpointsFromPath(routePath)
    : { origin: null, destination: null };
  const singleStop = stops?.length === 1;

  if (pathCoords.length >= 2 && (singleStop || (!origin && !destination))) {
    return { origin: fromPath.origin, destination: fromPath.destination };
  }

  let o = coordsFromStopLike(origin);
  let d = coordsFromStopLike(destination);
  if (!o && stops?.length) o = coordsFromStopLike(stops[0]);
  if (!d && stops?.length > 1) d = coordsFromStopLike(stops[stops.length - 1]);
  if (!o && pathCoords.length >= 1 && singleStop) o = fromPath.origin;
  if (!d && pathCoords.length >= 1 && singleStop) d = fromPath.destination;
  if (!o) o = fromPath.origin;
  if (!d) d = fromPath.destination;
  return { origin: o, destination: d };
}

function stopMarkerRole(index, total, role, stopType) {
  const raw = role ?? stopType;
  if (raw != null && raw !== "") {
    const r = String(raw).toLowerCase();
    if (r === "origin") return "origin";
    if (r === "destination") return "destination";
    return "via";
  }
  return stopRoleFromIndex(index, total);
}

/** Badge text for a stop pin or sidebar index (O / 2… / D). */
export function stopMarkerLabel(index, total) {
  if (index <= 0) return "O";
  if (total != null && index >= total - 1) return "D";
  return String(index + 1);
}

/** 1×1 transparent GIF so Single Search never shows a POI-style pin. */
export const SINGLE_SEARCH_HIDDEN_MARKER_GRAPHIC =
  "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/** Marker options for Single Search when PER owns pins via {@link syncStopMarkers}. */
export function singleSearchMarkerSuppressedOptions() {
  return {
    markerStyle: {
      externalGraphic: SINGLE_SEARCH_HIDDEN_MARKER_GRAPHIC,
      graphicHeight: 1,
      graphicWidth: 1,
      graphicXOffset: 0,
      graphicYOffset: 0,
    },
    markerConfig: {
      exclusive: false,
      centerOnMap: false,
    },
    popupConfig: {
      show: false,
      closeBox: false,
    },
  };
}

/**
 * Best-effort label from basemap POI / label features at a screen point (Plan map click).
 * @returns {string|null}
 */
export function labelFromMapFeatures(map, point) {
  if (!map || !point) return null;
  try {
    const feats = map.queryRenderedFeatures(point);
    for (const f of feats || []) {
      const p = f.properties || {};
      const name =
        p.name ??
        p.Name ??
        p.label ??
        p.Label ??
        p.poi_name ??
        p.POI_NAME ??
        p.title;
      if (name && String(name).trim()) return String(name).trim();
    }
  } catch {
    /* ignore */
  }
  return null;
}

/** Origin/destination pins when only a route polyline is visible (clears when `clear` is true). */
export function syncRouteEndpointMarkers(map, markers, opts = {}) {
  const { clear = true, tripId, color, ...rest } = opts;
  if (clear) clearMarkers(markers);
  if (!map) return;
  const { origin, destination } = resolveRouteEndpoints(rest);
  if (!origin && !destination) return;
  if (origin) {
    markers.push(
      makeStopMarker(map, {
        lat: origin.lat,
        lon: origin.lon,
        role: "origin",
      })
    );
  }
  if (
    destination &&
    (!origin ||
      Math.abs(destination.lat - origin.lat) > 1e-7 ||
      Math.abs(destination.lon - origin.lon) > 1e-7)
  ) {
    markers.push(
      makeStopMarker(map, {
        lat: destination.lat,
        lon: destination.lon,
        role: "destination",
      })
    );
  }
}

/** O/D markers for multiple trips on one map (overview / Review). */
export function syncRouteEndpointMarkersBatch(map, markers, items, { clear = true } = {}) {
  if (clear) clearMarkers(markers);
  if (!map) return;
  for (const item of items || []) {
    syncRouteEndpointMarkers(map, markers, { ...item, clear: false });
  }
}

/** Role-colored stop pins for Plan/Execute (clears and repopulates `markers`). */
export function syncStopMarkers(map, markers, stops) {
  clearMarkers(markers);
  if (!map || !stops?.length) return;
  const total = stops.length;
  stops.forEach((s, i) => {
    const pt = coordsFromStopLike(s);
    if (!pt) return;
    const role = stopMarkerRole(i, total, s.role, s.stopType ?? s.StopType);
    markers.push(
      makeStopMarker(map, {
        lat: pt.lat,
        lon: pt.lon,
        role,
        color: stopMarkerColor({ index: i, total, role }),
      })
    );
  });
}

/** GPS breadcrumb + live vehicle (Route Reporter–style route blue, not highway amber). */
export const ACTUAL_TRACK_COLOR = PRIMARY_ROUTE_COLOR;

/**
 * High-contrast palette for multi-trip overlays on Trimble TRANSPORTATION.
 * Same trip id always maps to the same index via {@link routeColorForId}.
 * Favor cool/saturated hues; no yellow, orange, or amber (clash with road linework).
 */
export const ROUTE_PALETTE = [
  "#0063a3", // blue (primary)
  "#4338ca", // indigo
  "#0b7a45", // forest green
  "#7c3aed", // violet
  "#b42318", // deep red
  "#0891b2", // cyan
  "#be185d", // magenta
  "#6d28d9", // purple
];

/** Stable color for a trip/route id (same id → same color across refreshes). */
export function routeColorForId(id) {
  if (id == null || id === "") return PRIMARY_ROUTE_COLOR;
  const s = String(id);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ROUTE_PALETTE[Math.abs(h) % ROUTE_PALETTE.length];
}

function resolveRouteColor({ color, tripId } = {}) {
  if (color) return color;
  if (tripId != null && tripId !== "") return routeColorForId(tripId);
  return PRIMARY_ROUTE_COLOR;
}

/** Stamp `routeColor` on each feature from `tripId` (keeps existing routeColor). */
export function stampRouteColors(featureCollection) {
  const fc = normalizeRouteGeoJson(featureCollection);
  return {
    type: "FeatureCollection",
    features: (fc.features || []).map((f) => {
      const props = f.properties || {};
      const routeColor = props.routeColor || routeColorForId(props.tripId);
      return {
        ...f,
        properties: { ...props, routeColor },
      };
    }),
  };
}

const ROUTE_COLOR_EXPR = ["coalesce", ["get", "routeColor"], PRIMARY_ROUTE_COLOR];

/** Build a full Single Search-style label (DESIGN §8.1). */
export function formatSearchLabel(location) {
  if (!location) return null;
  if (location.ShortString) {
    const a = location.Address || {};
    const hasCountry = /,?\s*(US|USA|United States)\b/i.test(location.ShortString);
    const countyZip = [a.County, a.Zip].filter(Boolean).join(" ");
    const extras = [];
    if (!hasCountry && (a.Country || "US")) extras.push(a.Country || "US");
    if (countyZip && !location.ShortString.includes(String(a.Zip || ""))) {
      extras.push(countyZip);
    } else if (a.County && !location.ShortString.includes(a.County)) {
      extras.push(countyZip || a.County);
    }
    return extras.length ? `${location.ShortString}, ${extras.join(", ")}` : location.ShortString;
  }
  const a = location.Address || {};
  const parts = [
    a.StreetAddress,
    a.City,
    a.State,
    a.Country || "US",
    [a.County, a.Zip].filter(Boolean).join(" "),
  ].filter(Boolean);
  return parts.join(", ") || null;
}

export function coordsFromSearchLocation(location) {
  const c = location?.Coords || location?.coords || {};
  const lat = Number(c.Lat ?? c.lat);
  const lon = Number(c.Lon ?? c.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return { lat, lon };
}

function trimbleStyleEnum(styleId) {
  const { style } = resolveMapStyle(styleId);
  return style;
}

/** Map persisted style id to Trimble `Common.Style` enum (invalid → TRANSPORTATION). */
export function resolveMapStyle(styleId) {
  const key = String(styleId || DEFAULT_MAP_STYLE_ID).toUpperCase();
  const id = TRIMBLE_STYLE_BY_ID[key] ? key : DEFAULT_MAP_STYLE_ID;
  const prop = TRIMBLE_STYLE_BY_ID[id];
  const style =
    typeof TrimbleMaps !== "undefined" && TrimbleMaps.Common?.Style?.[prop]
      ? TrimbleMaps.Common.Style[prop]
      : prop;
  return { id, style };
}

/**
 * Swap basemap style without remounting the map. Re-add route layers in `style.load`.
 * @returns {Promise<void>}
 */
export function applyMapStyle(map, styleId) {
  if (!map) return Promise.resolve();
  const { style } = resolveMapStyle(styleId);
  return new Promise((resolve) => {
    const onStyle = () => {
      map.off("style.load", onStyle);
      resolve();
    };
    map.once("style.load", onStyle);
    map.setStyle(style);
  });
}

/** Resolve after the map style is loaded and at least one idle frame (safe for addLayer/setData). */
export function whenMapReady(map) {
  return new Promise((resolve) => {
    if (!map) {
      resolve();
      return;
    }
    const finish = () => resolve();
    const styleReady = () =>
      typeof map.isStyleLoaded !== "function" || map.isStyleLoaded();
    if (styleReady() && typeof map.loaded === "function" && map.loaded()) {
      map.once("idle", finish);
      return;
    }
    const onLoad = () => {
      map.off("load", onLoad);
      map.once("idle", finish);
    };
    if (typeof map.loaded === "function" && map.loaded()) {
      onLoad();
    } else {
      map.once("load", onLoad);
    }
  });
}

function ensureMapOverlaySession(map) {
  if (!map || mapOverlaySession.has(map)) return mapOverlaySession.get(map);
  const session = {
    breadcrumbGeo: null,
    routeProgress: null,
    styleHooked: false,
  };
  mapOverlaySession.set(map, session);
  return session;
}

function hookMapOverlayStyleReload(map) {
  const session = ensureMapOverlaySession(map);
  if (!session || session.styleHooked) return;
  session.styleHooked = true;
  map.on("style.load", () => {
    const stash = mapOverlaySession.get(map);
    if (!stash) return;
    const { breadcrumbGeo, breadcrumbRoutePath, routeProgress } = stash;
    if (breadcrumbGeo) {
      applyExecuteGpsHistory(map, breadcrumbGeo, { routePath: breadcrumbRoutePath });
    }
    if (routeProgress?.path) {
      drawExecuteRouteProgress(map, routeProgress.path, {
        ...(routeProgress.opts || {}),
        fit: false,
      });
    }
  });
}

export function createMap(
  container,
  { center = [-104.9903, 39.7392], zoom = 10, style: styleId } = {}
) {
  const map = new TrimbleMaps.Map({
    container,
    style: trimbleStyleEnum(styleId),
    center,
    zoom,
  });
  map.once("load", () => {
    try {
      map.resize();
    } catch {
      /* ignore */
    }
    requestAnimationFrame(() => {
      try {
        map.resize();
      } catch {
        /* ignore */
      }
    });
  });
  return map;
}

function mountSearchControlDom(map, ctrl, container) {
  if (!container) {
    map.addControl(ctrl, "top-left");
    return;
  }
  if (typeof ctrl.onAdd === "function") {
    const el = ctrl.onAdd(map);
    container.appendChild(el);
    el.classList?.add("per-ss-in-panel");
    return;
  }
  map.addControl(ctrl, "top-left");
  const move = () => {
    const root = map.getContainer();
    const ss = root.querySelector(".trimblemaps-ctrl-ssinput");
    if (!ss) return;
    let host = ss.closest(".trimblemaps-ctrl") || ss.parentElement;
    if (host && host.parentElement !== container) {
      container.appendChild(host);
      host.style.position = "relative";
      host.style.inset = "auto";
      host.style.margin = "0";
      host.style.boxShadow = "none";
      host.classList.add("per-ss-in-panel");
    }
  };
  queueMicrotask(move);
  map.once("load", move);
}

export function addSingleSearch(map, { onLocation, container } = {}) {
  const suppressed = singleSearchMarkerSuppressedOptions();
  const ctrl = new TrimbleMapsControl.SingleSearch({
    placeholderText: "Search for a stop",
    doneTypingInterval: 700,
    hideResults: true,
    minSearchTextLength: 3,
    locationRelevance: "mapCenter",
    searchOption: {
      region: TrimbleMaps.Common.Region.NA,
      maxResults: 20,
    },
    ...suppressed,
  });
  mountSearchControlDom(map, ctrl, container);
  const dropSearchMarker = () => {
    if (typeof ctrl.removeMarker === "function") ctrl.removeMarker();
  };
  ctrl.on("locationselected", (evt) => {
    dropSearchMarker();
    const location = evt.location;
    if (onLocation) onLocation(location);
    dropSearchMarker();
  });
  if (container) attachSingleSearchToContainer(map, container);
  return ctrl;
}

/** Move Trimble Single Search DOM from the map control stack into a panel host. */
export function attachSingleSearchToContainer(map, container) {
  if (!map || !container) return;
  const root = map.getContainer?.();
  if (!root) return;
  const controls = root.querySelectorAll(
    ".trimblemaps-ctrl-top-left, .trimblemaps-ctrl-ssinput, .trimblemaps-ctrl"
  );
  let wrapper = null;
  for (const el of controls) {
    if (el.querySelector?.(".trimblemaps-ctrl-ssinput") || el.classList.contains("trimblemaps-ctrl-ssinput")) {
      wrapper = el.classList.contains("trimblemaps-ctrl") ? el : el.closest(".trimblemaps-ctrl");
      break;
    }
  }
  if (!wrapper) {
    const inner = root.querySelector(".trimblemaps-ctrl-ssinput");
    wrapper = inner?.closest(".trimblemaps-ctrl") || inner?.parentElement;
  }
  if (!wrapper) return;
  wrapper.classList.add("per-search-in-panel");
  Object.assign(wrapper.style, {
    position: "relative",
    top: "auto",
    left: "auto",
    right: "auto",
    bottom: "auto",
    margin: "0",
    width: "100%",
    maxWidth: "100%",
    boxSizing: "border-box",
  });
  container.appendChild(wrapper);
}

export function makeStopMarker(map, { lat, lon, role = "via", color } = {}) {
  const resolvedRole =
    role === "origin" || role === "destination" ? role : "via";
  const fill =
    color ??
    (resolvedRole === "origin"
      ? STOP_COLOR_ORIGIN
      : resolvedRole === "destination"
        ? STOP_COLOR_DESTINATION
        : STOP_COLOR_VIA);
  const el = document.createElement("div");
  el.className = `per-stop-marker per-stop-marker--${resolvedRole}`;
  el.setAttribute("role", "img");
  el.setAttribute(
    "aria-label",
    resolvedRole === "origin"
      ? "Origin"
      : resolvedRole === "destination"
        ? "Destination"
        : "Stop"
  );
  el.style.setProperty("--per-stop-fill", fill);
  return new TrimbleMaps.Marker({ element: el }).setLngLat([lon, lat]).addTo(map);
}

export function clearMarkers(markers) {
  for (const m of markers) {
    try {
      m.remove();
    } catch {
      /* ignore */
    }
  }
  markers.length = 0;
}

/** Draw TM routePath GeoJSON (MultiLineString / Feature / FeatureCollection). */
export function drawRoutePath(map, routePath, { fit = true, color, tripId } = {}) {
  ensureRouteLayer(map);
  const lineColor = resolveRouteColor({ color, tripId });
  const base = normalizeRouteGeoJson(routePath);
  const geojson = {
    type: "FeatureCollection",
    features: (base.features || []).map((f) => ({
      ...f,
      properties: {
        ...(f.properties || {}),
        ...(tripId != null && tripId !== "" ? { tripId: String(tripId) } : {}),
        routeColor: lineColor,
      },
    })),
  };
  if (map.getLayer(ROUTE_LAYER)) {
    map.setPaintProperty(ROUTE_LAYER, "line-color", ROUTE_COLOR_EXPR);
  }
  map.getSource(ROUTE_SOURCE).setData(geojson);
  if (fit) fitToGeoJson(map, geojson);
  return geojson;
}

export function clearRoutePath(map) {
  if (!map.getSource(ROUTE_SOURCE)) return;
  map.getSource(ROUTE_SOURCE).setData({
    type: "FeatureCollection",
    features: [],
  });
}

/** Draw multiple TM route paths on the shared Plan route layer. */
export function drawRoutePathBatch(map, items, { fit = true } = {}) {
  ensureRouteLayer(map);
  const features = [];
  for (const item of items || []) {
    const { routePath, tripId, color } = item || {};
    if (!routePath) continue;
    const lineColor = resolveRouteColor({ color, tripId });
    const base = normalizeRouteGeoJson(routePath);
    for (const f of base.features || []) {
      features.push({
        ...f,
        properties: {
          ...(f.properties || {}),
          ...(tripId != null && tripId !== "" ? { tripId: String(tripId) } : {}),
          routeColor: lineColor,
        },
      });
    }
  }
  const geojson = { type: "FeatureCollection", features };
  if (map.getLayer(ROUTE_LAYER)) {
    map.setPaintProperty(ROUTE_LAYER, "line-color", ROUTE_COLOR_EXPR);
  }
  map.getSource(ROUTE_SOURCE).setData(geojson);
  if (fit) fitToGeoJson(map, geojson);
  return geojson;
}

/**
 * Enable Plan-tab route shaping: drag the polyline (or midpoint handles) to insert a
 * TM Waypoint via, or drag an existing via marker to move it.
 * @returns {() => void} disposer
 */
export function enableRouteShaping(map, options = {}) {
  const {
    stops = [],
    routeGeoJson = null,
    onInsertVia,
    onMoveVia,
    isBusy = () => false,
  } = options;
  if (!map || typeof onInsertVia !== "function") return () => {};

  ensureRouteLayer(map);
  const markers = [];
  let disposed = false;
  let draggingLine = null;
  let suppressClickUntil = 0;

  const pathCoords = flattenRouteCoords(routeGeoJson);
  const normalizedStops = (stops || [])
    .map((s, i) => {
      const lat = Number(s.lat ?? s.location?.coords?.lat ?? s.Location?.Coords?.Lat);
      const lon = Number(s.lon ?? s.location?.coords?.lon ?? s.Location?.Coords?.Lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      const stopType = s.stopType || s.StopType || null;
      const waypoint =
        s.waypoint === true ||
        s.isViaPoint === true ||
        String(stopType || "").toLowerCase() === "waypoint";
      return { ...s, lat, lon, index: i, stopType, waypoint };
    })
    .filter(Boolean);

  function makeHandleEl(kind) {
    const el = document.createElement("div");
    el.className = kind === "via" ? "per-via-marker" : "per-route-midpoint";
    el.title =
      kind === "via"
        ? "Drag to move this via point"
        : "Drag to shape the route (insert via)";
    Object.assign(el.style, {
      width: kind === "via" ? "16px" : "12px",
      height: kind === "via" ? "16px" : "12px",
      borderRadius: "50%",
      background: kind === "via" ? "#5b6770" : "#ffffff",
      border: kind === "via" ? "2px solid #fff" : "2px solid #0063a3",
      boxShadow: "0 1px 4px rgba(0,0,0,0.35)",
      cursor: "grab",
      pointerEvents: "auto",
    });
    return el;
  }

  // Existing via/waypoint stops: draggable markers.
  for (const stop of normalizedStops) {
    if (!stop.waypoint) continue;
    if (stop.index === 0 || stop.index === normalizedStops.length - 1) continue;
    const el = makeHandleEl("via");
    const marker = new TrimbleMaps.Marker({ element: el, draggable: true })
      .setLngLat([stop.lon, stop.lat])
      .addTo(map);
    marker.on("dragstart", () => {
      suppressClickUntil = Date.now() + 400;
      try {
        map.dragPan.disable();
      } catch {
        /* ignore */
      }
    });
    marker.on("dragend", async () => {
      try {
        map.dragPan.enable();
      } catch {
        /* ignore */
      }
      if (disposed || isBusy()) return;
      const ll = marker.getLngLat();
      suppressClickUntil = Date.now() + 400;
      if (typeof onMoveVia === "function") {
        await onMoveVia({ lat: ll.lat, lon: ll.lng, stopIndex: stop.index });
      }
    });
    markers.push(marker);
  }

  // Midpoint insert handles between consecutive stops (along TM path when available).
  for (let i = 0; i < normalizedStops.length - 1; i++) {
    const a = normalizedStops[i];
    const b = normalizedStops[i + 1];
    const mid = midpointAlongPath(pathCoords, a, b) || {
      lon: (a.lon + b.lon) / 2,
      lat: (a.lat + b.lat) / 2,
    };
    const el = makeHandleEl("mid");
    const marker = new TrimbleMaps.Marker({ element: el, draggable: true })
      .setLngLat([mid.lon, mid.lat])
      .addTo(map);
    const insertAt = i + 1;
    marker.on("dragstart", () => {
      suppressClickUntil = Date.now() + 400;
      try {
        map.dragPan.disable();
      } catch {
        /* ignore */
      }
    });
    marker.on("dragend", async () => {
      try {
        map.dragPan.enable();
      } catch {
        /* ignore */
      }
      if (disposed || isBusy()) return;
      const ll = marker.getLngLat();
      suppressClickUntil = Date.now() + 400;
      await onInsertVia({ lat: ll.lat, lon: ll.lng, insertAt });
    });
    markers.push(marker);
  }

  const onLineEnter = () => {
    if (!draggingLine) map.getCanvas().style.cursor = "grab";
  };
  const onLineLeave = () => {
    if (!draggingLine) map.getCanvas().style.cursor = "";
  };
  const onLineMouseDown = (e) => {
    if (disposed || isBusy()) return;
    if (e.originalEvent?.button != null && e.originalEvent.button !== 0) return;
    e.preventDefault?.();
    suppressClickUntil = Date.now() + 800;
    const startLngLat = e.lngLat;
    const insertAt = insertIndexForPoint(normalizedStops, pathCoords, startLngLat.lat, startLngLat.lng);
    const el = makeHandleEl("mid");
    const ghost = new TrimbleMaps.Marker({ element: el, draggable: false })
      .setLngLat([startLngLat.lng, startLngLat.lat])
      .addTo(map);
    markers.push(ghost);
    draggingLine = { ghost, insertAt };
    try {
      map.dragPan.disable();
    } catch {
      /* ignore */
    }
    map.getCanvas().style.cursor = "grabbing";
  };
  const onMouseMove = (e) => {
    if (!draggingLine) return;
    draggingLine.ghost.setLngLat([e.lngLat.lng, e.lngLat.lat]);
  };
  const onMouseUp = async (e) => {
    if (!draggingLine) return;
    const { ghost, insertAt } = draggingLine;
    draggingLine = null;
    try {
      map.dragPan.enable();
    } catch {
      /* ignore */
    }
    map.getCanvas().style.cursor = "";
    const ll = e?.lngLat || ghost.getLngLat();
    try {
      ghost.remove();
    } catch {
      /* ignore */
    }
    const idx = markers.indexOf(ghost);
    if (idx >= 0) markers.splice(idx, 1);
    suppressClickUntil = Date.now() + 400;
    if (disposed || isBusy()) return;
    await onInsertVia({ lat: ll.lat, lon: ll.lng, insertAt });
  };

  map.on("mouseenter", ROUTE_HIT_LAYER, onLineEnter);
  map.on("mouseleave", ROUTE_HIT_LAYER, onLineLeave);
  map.on("mousedown", ROUTE_HIT_LAYER, onLineMouseDown);
  map.on("mousemove", onMouseMove);
  map.on("mouseup", onMouseUp);

  return {
    dispose() {
      disposed = true;
      draggingLine = null;
      try {
        map.off("mouseenter", ROUTE_HIT_LAYER, onLineEnter);
        map.off("mouseleave", ROUTE_HIT_LAYER, onLineLeave);
        map.off("mousedown", ROUTE_HIT_LAYER, onLineMouseDown);
        map.off("mousemove", onMouseMove);
        map.off("mouseup", onMouseUp);
        map.dragPan.enable();
        map.getCanvas().style.cursor = "";
      } catch {
        /* ignore */
      }
      clearMarkers(markers);
    },
    shouldSuppressMapClick() {
      return Date.now() < suppressClickUntil || Boolean(draggingLine);
    },
  };
}

export function flattenRouteCoords(routePath) {
  const geojson = normalizeRouteGeoJson(routePath);
  const coords = [];
  for (const f of geojson.features || []) {
    collectCoords(f.geometry, coords);
  }
  return coords;
}

function haversineMeters(lon1, lat1, lon2, lat2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function projectPointOnSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return { x: ax, y: ay, t: 0, dist: haversineMeters(px, py, ax, ay) };
  let t = ((px - ax) * dx + (py - ay) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const x = ax + t * dx;
  const y = ay + t * dy;
  return { x, y, t, dist: haversineMeters(px, py, x, y) };
}

/** Nearest point on a flattened [lon, lat] path to a GPS sample (segment projection). */
export function nearestPointOnFlattenedPath(coords, lon, lat) {
  if (!coords?.length || !Number.isFinite(lon) || !Number.isFinite(lat)) {
    return null;
  }
  if (coords.length === 1) {
    const [x, y] = coords[0];
    return {
      lon: x,
      lat: y,
      headingDeg: null,
      distMeters: haversineMeters(lon, lat, x, y),
    };
  }
  let best = null;
  for (let i = 0; i < coords.length - 1; i++) {
    const [ax, ay] = coords[i];
    const [bx, by] = coords[i + 1];
    const proj = projectPointOnSegment(lon, lat, ax, ay, bx, by);
    if (!best || proj.dist < best.distMeters) {
      best = {
        lon: proj.x,
        lat: proj.y,
        headingDeg: bearingDegrees(ax, ay, bx, by),
        distMeters: proj.dist,
      };
    }
  }
  return best;
}

function isGpsPingMapPointFeature(feature) {
  if (feature?.geometry?.type !== "Point") return false;
  const kind = String(feature.properties?.kind ?? "");
  if (kind === "placeholder" || kind === "planned") return false;
  return kind === "gps-ping" || kind === "actual" || kind === "partial";
}

/** Snap GPS ping points onto a route polyline; set heading from segment bearing. */
export function snapGpsPingPointFeaturesToRoute(features, routePath) {
  const pathCoords = routePath ? flattenRouteCoords(routePath) : null;
  if (!pathCoords?.length) return features;
  return features.map((f) => snapGpsPingPointFeatureToPath(f, pathCoords));
}

function snapGpsPingPointFeatureToPath(feature, pathCoords) {
  if (!isGpsPingMapPointFeature(feature) || !pathCoords?.length) return feature;
  const coords = feature.geometry?.coordinates;
  if (!coords?.length) return feature;
  const snap = nearestPointOnFlattenedPath(pathCoords, coords[0], coords[1]);
  if (!snap) return feature;
  const props = { ...(feature.properties || {}) };
  if (Number.isFinite(snap.headingDeg)) {
    props.heading = String(snap.headingDeg);
  }
  return {
    ...feature,
    properties: props,
    geometry: { type: "Point", coordinates: [snap.lon, snap.lat] },
  };
}

/** Snap review/overview pings onto each trip's LineString in the same collection. */
export function snapGpsPingFeaturesToTripRoutes(features) {
  if (!Array.isArray(features)) return features;
  const pathsByTrip = new Map();
  for (const f of features) {
    if (f.geometry?.type !== "LineString") continue;
    const tripId = f.properties?.tripId;
    if (tripId == null) continue;
    const coords = f.geometry.coordinates;
    if (coords?.length >= 2) {
      pathsByTrip.set(String(tripId), coords);
    }
  }
  return features.map((f) => {
    if (!isGpsPingMapPointFeature(f)) return f;
    const tripId =
      f.properties?.tripId != null ? String(f.properties.tripId) : null;
    const pathCoords =
      (tripId && pathsByTrip.get(tripId)) || pathsByTrip.values().next().value;
    return snapGpsPingPointFeatureToPath(f, pathCoords);
  });
}

/**
 * When Review detail loads GPS pings only, keep overview LineStrings (planned path).
 */
export function mergeReviewTripRouteFeatures(existingFeatures, incomingFeatures) {
  const existing = Array.isArray(existingFeatures) ? existingFeatures : [];
  const incoming = Array.isArray(incomingFeatures) ? incomingFeatures : [];
  const existingLines = existing.filter((f) => f.geometry?.type === "LineString");
  const incomingLines = incoming.filter((f) => f.geometry?.type === "LineString");
  const incomingPoints = incoming.filter((f) => f.geometry?.type === "Point");
  if (!incomingLines.length) {
    return [...existingLines, ...incomingPoints];
  }
  const plannedLines = existingLines.filter(
    (f) =>
      f.properties?.kind === "planned" ||
      f.properties?.source === "local-planned"
  );
  return [...plannedLines, ...incomingLines, ...incomingPoints];
}

/** Distance along flattened path (meters) from start to nearest point on path. */
function distanceAlongPath(coords, lon, lat) {
  if (!coords?.length) return 0;
  let best = { dist: Infinity, along: 0 };
  let along = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const [ax, ay] = coords[i];
    const [bx, by] = coords[i + 1];
    const segLen = haversineMeters(ax, ay, bx, by);
    const proj = projectPointOnSegment(lon, lat, ax, ay, bx, by);
    if (proj.dist < best.dist) {
      best = { dist: proj.dist, along: along + proj.t * segLen };
    }
    along += segLen;
  }
  if (coords.length === 1) {
    return 0;
  }
  return best.along;
}

export function insertIndexForPoint(stops, pathCoords, lat, lon) {
  if (!stops?.length || stops.length < 2) return 1;
  const pointAlong = pathCoords?.length
    ? distanceAlongPath(pathCoords, lon, lat)
    : null;
  let insertAt = 1;
  if (pointAlong == null) {
    // Fallback: nearest stop that is "before" by crude lon/lat distance chain.
    let bestI = 0;
    let bestD = Infinity;
    for (let i = 0; i < stops.length; i++) {
      const d = haversineMeters(lon, lat, stops[i].lon, stops[i].lat);
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    }
    insertAt = Math.min(Math.max(bestI, 1), stops.length - 1);
    return insertAt;
  }
  for (let i = 0; i < stops.length - 1; i++) {
    const d = distanceAlongPath(pathCoords, stops[i].lon, stops[i].lat);
    if (d <= pointAlong + 1) insertAt = i + 1;
  }
  if (insertAt < 1) insertAt = 1;
  if (insertAt > stops.length - 1) insertAt = stops.length - 1;
  return insertAt;
}

function midpointAlongPath(pathCoords, a, b) {
  if (!pathCoords?.length) return null;
  const aAlong = distanceAlongPath(pathCoords, a.lon, a.lat);
  const bAlong = distanceAlongPath(pathCoords, b.lon, b.lat);
  const target = (aAlong + bAlong) / 2;
  let along = 0;
  for (let i = 0; i < pathCoords.length - 1; i++) {
    const [ax, ay] = pathCoords[i];
    const [bx, by] = pathCoords[i + 1];
    const segLen = haversineMeters(ax, ay, bx, by);
    if (along + segLen >= target) {
      const t = segLen ? (target - along) / segLen : 0;
      return { lon: ax + t * (bx - ax), lat: ay + t * (by - ay) };
    }
    along += segLen;
  }
  const last = pathCoords[pathCoords.length - 1];
  return last ? { lon: last[0], lat: last[1] } : null;
}

/** Initial bearing in degrees (0 = north) from point A to B. */
export function bearingDegrees(lon1, lat1, lon2, lat2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const toDeg = (rad) => (rad * 180) / Math.PI;
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δλ = toRad(lon2 - lon1);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export function partitionBreadcrumbFeatures(geojson) {
  const data = normalizeRouteGeoJson(geojson);
  const points = (data.features || []).filter((f) => f.geometry?.type === "Point");
  if (!points.length) return { history: [], latest: null };
  let latest =
    points.find((f) => Number(f.properties?.isLatest) === 1) || points[points.length - 1];
  const history = points.filter((f) => f !== latest);
  return { history, latest };
}

/** Split flattened route coords at nearest point to vehicle (meters along path). */
export function splitRouteCoordsAtVehicle(coords, lon, lat) {
  if (!coords?.length || !Number.isFinite(lon) || !Number.isFinite(lat)) {
    return { driven: coords || [], remaining: coords || [] };
  }
  if (coords.length === 1) {
    return { driven: [...coords], remaining: [...coords] };
  }
  const along = distanceAlongPath(coords, lon, lat);
  let cum = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const [ax, ay] = coords[i];
    const [bx, by] = coords[i + 1];
    const segLen = haversineMeters(ax, ay, bx, by);
    if (cum + segLen >= along || i === coords.length - 2) {
      const t = segLen > 0 ? Math.max(0, Math.min(1, (along - cum) / segLen)) : 0;
      const splitLon = ax + t * (bx - ax);
      const splitLat = ay + t * (by - ay);
      const split = [splitLon, splitLat];
      const driven = [...coords.slice(0, i + 1), split];
      const remaining = [split, ...coords.slice(i + 1)];
      return { driven, remaining };
    }
    cum += segLen;
  }
  return { driven: [...coords], remaining: [[coords.at(-1)[0], coords.at(-1)[1]]] };
}

function syncRouteProgressLayerPaint(map) {
  syncRouteLineCasingPaint(map, ROUTE_DRIVEN_CASING_LAYER);
  syncRouteLineCasingPaint(map, ROUTE_REMAINING_CASING_LAYER);
  syncRouteLineCorePaint(map, ROUTE_DRIVEN_LAYER, {
    dash: DRIVEN_ROUTE_DASH,
  });
  syncRouteLineCorePaint(map, ROUTE_REMAINING_LAYER);
  if (map.getLayer(ROUTE_REMAINING_LAYER)) {
    try {
      map.setPaintProperty(ROUTE_REMAINING_LAYER, "line-dasharray", null);
    } catch {
      /* some runtimes lack null reset */
    }
  }
}

function ensureRouteProgressLayer(map) {
  hookMapOverlayStyleReload(map);
  if (!map.getSource(ROUTE_PROGRESS_SOURCE)) {
    map.addSource(ROUTE_PROGRESS_SOURCE, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    ensureRouteLineCasingLayer(map, {
      id: ROUTE_DRIVEN_CASING_LAYER,
      source: ROUTE_PROGRESS_SOURCE,
      filter: ["==", ["get", "leg"], "driven"],
    });
    map.addLayer({
      id: ROUTE_DRIVEN_LAYER,
      type: "line",
      source: ROUTE_PROGRESS_SOURCE,
      filter: ["==", ["get", "leg"], "driven"],
      layout: routeLineLayout(),
      paint: routeLineCorePaint({ dash: DRIVEN_ROUTE_DASH }),
    });
    ensureRouteLineCasingLayer(map, {
      id: ROUTE_REMAINING_CASING_LAYER,
      source: ROUTE_PROGRESS_SOURCE,
      filter: ["==", ["get", "leg"], "remaining"],
    });
    map.addLayer({
      id: ROUTE_REMAINING_LAYER,
      type: "line",
      source: ROUTE_PROGRESS_SOURCE,
      filter: ["==", ["get", "leg"], "remaining"],
      layout: routeLineLayout(),
      paint: routeLineCorePaint(),
    });
  } else {
    syncRouteProgressLayerPaint(map);
  }
}

export function clearExecuteRouteProgress(map, { restoreRouteLayer = true } = {}) {
  if (map?.getSource?.(ROUTE_PROGRESS_SOURCE)) {
    map.getSource(ROUTE_PROGRESS_SOURCE).setData({
      type: "FeatureCollection",
      features: [],
    });
  }
  if (restoreRouteLayer && map?.getLayer?.(ROUTE_LAYER)) {
    map.setLayoutProperty(ROUTE_LAYER, "visibility", "visible");
  }
}

/**
 * Execute focus: dashed driven + solid remaining planned route at vehicle position.
 */
export function drawExecuteRouteProgress(
  map,
  routePath,
  { vehicleLon, vehicleLat, color, tripId, fit = true } = {}
) {
  ensureRouteProgressLayer(map);
  const session = ensureMapOverlaySession(map);
  if (session) {
    session.routeProgress = {
      path: routePath,
      opts: { vehicleLon, vehicleLat, color, tripId, fit },
    };
  }
  ensureRouteLayer(map);
  clearRoutePath(map);
  if (map.getLayer(ROUTE_LAYER)) {
    map.setLayoutProperty(ROUTE_LAYER, "visibility", "none");
  }
  const lineColor = resolveRouteColor({ color, tripId });
  const coords = flattenRouteCoords(routePath);
  const { driven, remaining } = splitRouteCoordsAtVehicle(
    coords,
    vehicleLon,
    vehicleLat
  );
  const features = [];
  const baseProps = {
    ...(tripId != null && tripId !== "" ? { tripId: String(tripId) } : {}),
    routeColor: lineColor,
  };
  if (driven.length >= 2) {
    features.push({
      type: "Feature",
      properties: { ...baseProps, leg: "driven" },
      geometry: { type: "LineString", coordinates: driven },
    });
  }
  if (remaining.length >= 2) {
    features.push({
      type: "Feature",
      properties: { ...baseProps, leg: "remaining", routeColor: lineColor },
      geometry: { type: "LineString", coordinates: remaining },
    });
  }
  const geojson = { type: "FeatureCollection", features };
  syncRouteProgressLayerPaint(map);
  map.getSource(ROUTE_PROGRESS_SOURCE).setData(geojson);
  orderExecuteFocusMapLayers(map);
  if (fit) fitToGeoJson(map, geojson);
  return geojson;
}

function dedupeCollocatedPointFeatures(features, precision = MAP_PING_LOC_PRECISION) {
  const index = new Map();
  const out = [];
  for (const f of features) {
    const coords = f.geometry?.coordinates;
    if (!coords?.length) continue;
    const lon = Number(coords[0]);
    const lat = Number(coords[1]);
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
    const key = `${lon.toFixed(precision)}|${lat.toFixed(precision)}`;
    if (index.has(key)) {
      const at = index.get(key);
      const prevFade = Number(out[at].properties?.historyFade ?? 0);
      const nextFade = Number(f.properties?.historyFade ?? 0);
      if (nextFade >= prevFade) out[at] = f;
    } else {
      index.set(key, out.length);
      out.push(f);
    }
  }
  return out;
}

/** Point-only GeoJSON for Execute history markers (latest excluded — vehicle shows it). */
export function executeGpsHistoryPointCollection(geojson, { routePath } = {}) {
  const { history } = partitionBreadcrumbFeatures(geojson);
  let features = routePath
    ? snapGpsPingPointFeaturesToRoute(history, routePath)
    : history;
  features = dedupeCollocatedPointFeatures(features);
  return { type: "FeatureCollection", features };
}

/** Sidebar hint counts: TM samples loaded vs chevrons on `per-breadcrumb-points` + live vehicle. */
export function executeFocusPingMapStats(geojson, { routePath } = {}) {
  const data = normalizeRouteGeoJson(geojson);
  const loaded = (data.features || []).filter((f) => f.geometry?.type === "Point").length;
  const historyOnMap = executeGpsHistoryPointCollection(geojson, { routePath }).features.length;
  const liveOnMap = partitionBreadcrumbFeatures(geojson).latest ? 1 : 0;
  return { loaded, historyOnMap, liveOnMap };
}

/** Filter for history ping chevrons (latest is omitted from source data before setData). */
export function breadcrumbHistoryPointFilter() {
  return ["==", ["get", "kind"], "gps-ping"];
}

function breadcrumbChevronLayout() {
  return {
    "icon-image": GPS_PING_CHEVRON_IMAGE_ID,
    "icon-size": reviewGpsPingChevronMapIconSizeExpr(),
    "icon-allow-overlap": true,
    "icon-ignore-placement": true,
    "icon-rotate": ["coalesce", ["to-number", ["get", "heading"]], 0],
    "icon-rotation-alignment": "map",
    "icon-pitch-alignment": "map",
  };
}

function breadcrumbChevronPaint() {
  return {
    "icon-opacity": [
      "interpolate",
      ["linear"],
      ["coalesce", ["get", "historyFade"], 1],
      0,
      0.22,
      1,
      0.88,
    ],
  };
}

function upgradeLegacyBreadcrumbCircleLayer(map) {
  if (!map.getLayer(BREADCRUMB_POINT_LAYER)) return;
  const layer = map.getStyle()?.layers?.find((l) => l.id === BREADCRUMB_POINT_LAYER);
  if (layer?.type === "symbol") return;
  try {
    map.removeLayer(BREADCRUMB_POINT_LAYER);
  } catch {
    /* ignore */
  }
}

function hideBreadcrumbTraveledChord(map) {
  if (map.getLayer(BREADCRUMB_TRAVELED_LAYER)) {
    map.setLayoutProperty(BREADCRUMB_TRAVELED_LAYER, "visibility", "none");
  }
  if (map.getSource(BREADCRUMB_TRAVELED_SOURCE)) {
    map.getSource(BREADCRUMB_TRAVELED_SOURCE).setData({
      type: "FeatureCollection",
      features: [],
    });
  }
}

/** Bottom → top stack for PER overlays on Execute trip focus. */
export const EXECUTE_FOCUS_LAYER_ORDER = [
  ROUTE_CASING_LAYER,
  ROUTE_LAYER,
  ROUTE_HIT_LAYER,
  ROUTE_DRIVEN_CASING_LAYER,
  ROUTE_DRIVEN_LAYER,
  ROUTE_REMAINING_CASING_LAYER,
  ROUTE_REMAINING_LAYER,
  BREADCRUMB_TRAVELED_LAYER,
  BREADCRUMB_LAYER,
  REVIEW_PLACEHOLDER_CASING_LAYER,
  REVIEW_PLACEHOLDER_LAYER,
  REVIEW_CASING_LAYER,
  REVIEW_LAYER,
  REVIEW_POINT_LAYER,
  REVIEW_HIT_LAYER,
  BREADCRUMB_POINT_LAYER,
];

function safeMoveLayer(map, layerId, beforeId) {
  if (!map?.getLayer?.(layerId)) return;
  try {
    if (beforeId == null) {
      map.moveLayer(layerId);
      return;
    }
    if (!map.getLayer(beforeId)) {
      map.moveLayer(layerId);
      return;
    }
    map.moveLayer(layerId, beforeId);
  } catch {
    /* ignore */
  }
}

/** Keep route/O·D lines under GPS ping circles on Execute focus. */
export function orderExecuteFocusMapLayers(map) {
  if (!map?.getStyle?.()) return;
  const stacked = EXECUTE_FOCUS_LAYER_ORDER.filter((id) => map.getLayer(id));
  for (let i = 0; i < stacked.length - 1; i += 1) {
    safeMoveLayer(map, stacked[i], stacked[i + 1]);
  }
  if (map.getLayer(BREADCRUMB_POINT_LAYER)) {
    safeMoveLayer(map, BREADCRUMB_POINT_LAYER);
  }
}

function raiseExecuteBreadcrumbLayers(map) {
  orderExecuteFocusMapLayers(map);
}

/** DOM markers stack above the map canvas; re-attach so vehicle stays topmost. */
export function raiseExecuteVehicleMarker(marker, map) {
  if (!marker || !map) return;
  try {
    marker.addTo(map);
  } catch {
    /* ignore */
  }
}

function applyExecuteGpsHistory(map, geojson, { routePath } = {}) {
  hookMapOverlayStyleReload(map);
  const session = ensureMapOverlaySession(map);
  if (session) {
    session.breadcrumbGeo = geojson;
    session.breadcrumbRoutePath = routePath;
  }
  ensureBreadcrumbLayer(map);
  hideBreadcrumbTraveledChord(map);
  const historyCollection = executeGpsHistoryPointCollection(geojson, { routePath });
  map.getSource(BREADCRUMB_SOURCE).setData(historyCollection);
  raiseExecuteBreadcrumbLayers(map);
  map.triggerRepaint?.();
}

/** Draw GPS history pings (faded chevrons); omits latest (vehicle handles current position). */
export function drawExecuteGpsHistory(map, geojson, { routePath } = {}) {
  applyExecuteGpsHistory(map, geojson, { routePath });
}

/** Re-apply GPS history markers after map idle (first focus / post-resize). */
export async function refreshExecuteGpsHistory(map, actualPath, { routePath } = {}) {
  if (!map || !actualPath) return;
  await whenMapReady(map);
  applyExecuteGpsHistory(map, actualPath, { routePath });
}

/** @deprecated Use {@link drawExecuteGpsHistory} on Execute focus. */
export function drawBreadcrumb(map, geojson) {
  drawExecuteGpsHistory(map, geojson);
}

/** Locale-friendly capture time for GPS ping popups (`capturedAt` from focus API). */
export function formatPingCapturedAt(raw) {
  if (raw == null || raw === "") return "—";
  const ms = Date.parse(String(raw));
  if (Number.isFinite(ms)) return new Date(ms).toLocaleString();
  return String(raw);
}

/**
 * Glass-style popup body for a GPS ping feature (Execute / Review breadcrumbs).
 * Properties: `latitude`, `longitude`, `capturedAt` (TM `deviceDT` or RR `Timestamp`).
 */
export function gpsPingPopupHtml(properties = {}) {
  const lat = properties.latitude ?? properties.lat;
  const lon = properties.longitude ?? properties.lon;
  const latNum = Number(lat);
  const lonNum = Number(lon);
  const latLabel = Number.isFinite(latNum) ? latNum.toFixed(5) : lat != null ? String(lat) : "—";
  const lonLabel = Number.isFinite(lonNum) ? lonNum.toFixed(5) : lon != null ? String(lon) : "—";
  const when = formatPingCapturedAt(properties.capturedAt ?? properties.timestamp);
  const pingNum = properties.pingNumber;
  const heading =
    pingNum != null && pingNum !== ""
      ? `GPS ping #${String(pingNum)}`
      : "GPS ping";
  return `<div class="per-gps-ping-popup-inner" role="dialog" aria-label="${heading}">
    <div class="per-gps-ping-popup-title">${heading}</div>
    <dl class="per-gps-ping-popup-meta">
      <div><dt>Latitude</dt><dd>${latLabel}</dd></div>
      <div><dt>Longitude</dt><dd>${lonLabel}</dd></div>
      <div><dt>Captured</dt><dd>${when}</dd></div>
    </dl>
  </div>`;
}

/**
 * Show or move the shared Trimble popup for a breadcrumb point click.
 * @param {{ current: import("@trimblemaps/trimblemaps-js").Popup|null }} holder
 */
export function showGpsPingPopup(map, holder, { lngLat, properties } = {}) {
  if (!map || !lngLat) return;
  if (!holder.current) {
    holder.current = new TrimbleMaps.Popup({
      closeButton: true,
      closeOnClick: true,
      offset: 14,
      className: "per-gps-ping-popup",
      maxWidth: "280px",
    });
  }
  holder.current.setLngLat(lngLat).setHTML(gpsPingPopupHtml(properties)).addTo(map);
}

export function clearGpsPingPopup(holder) {
  if (!holder?.current) return;
  try {
    holder.current.remove();
  } catch {
    /* ignore */
  }
}

/**
 * Click + hover on `per-breadcrumb-points` (returns teardown).
 */
export function onBreadcrumbPointClick(map, { onPingClick } = {}) {
  if (!map) return () => {};
  ensureBreadcrumbLayer(map);
  const onClick = (e) => {
    const feat = e.features?.[0];
    if (!feat) return;
    if (e.originalEvent?.stopPropagation) e.originalEvent.stopPropagation();
    onPingClick?.(feat, e);
  };
  const onEnter = () => {
    map.getCanvas().style.cursor = "pointer";
  };
  const onLeave = () => {
    map.getCanvas().style.cursor = "";
  };
  map.on("click", BREADCRUMB_POINT_LAYER, onClick);
  map.on("mouseenter", BREADCRUMB_POINT_LAYER, onEnter);
  map.on("mouseleave", BREADCRUMB_POINT_LAYER, onLeave);
  return () => {
    try {
      map.off("click", BREADCRUMB_POINT_LAYER, onClick);
      map.off("mouseenter", BREADCRUMB_POINT_LAYER, onEnter);
      map.off("mouseleave", BREADCRUMB_POINT_LAYER, onLeave);
      map.getCanvas().style.cursor = "";
    } catch {
      /* ignore */
    }
  };
}

export function clearBreadcrumb(map) {
  if (map?.getSource?.(BREADCRUMB_SOURCE)) {
    map.getSource(BREADCRUMB_SOURCE).setData({
      type: "FeatureCollection",
      features: [],
    });
  }
  if (map?.getSource?.(BREADCRUMB_TRAVELED_SOURCE)) {
    map.getSource(BREADCRUMB_TRAVELED_SOURCE).setData({
      type: "FeatureCollection",
      features: [],
    });
  }
}

/** Point at half the arc length along flattened route geometry. */
export function routeArcMidpoint(routePath) {
  const coords = flattenRouteCoords(routePath);
  if (!coords.length) return null;
  if (coords.length === 1) {
    return { lon: coords[0][0], lat: coords[0][1] };
  }
  let total = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const [ax, ay] = coords[i];
    const [bx, by] = coords[i + 1];
    total += haversineMeters(ax, ay, bx, by);
  }
  if (!total) {
    const [lon, lat] = coords[0];
    return { lon, lat };
  }
  const target = total / 2;
  let along = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const [ax, ay] = coords[i];
    const [bx, by] = coords[i + 1];
    const segLen = haversineMeters(ax, ay, bx, by);
    if (along + segLen >= target) {
      const t = segLen ? (target - along) / segLen : 0;
      return { lon: ax + t * (bx - ax), lat: ay + t * (by - ay) };
    }
    along += segLen;
  }
  const last = coords[coords.length - 1];
  return { lon: last[0], lat: last[1] };
}

export function clearRouteStatsBubble(marker) {
  if (marker) {
    try {
      marker.remove();
    } catch {
      /* ignore */
    }
  }
  return null;
}

/**
 * Glass stats label pinned to the midpoint of a planned route (Plan tab focus).
 * @param {import("@trimblemaps/trimblemaps-js").Map} map
 * @param {import("@trimblemaps/trimblemaps-js").Marker|null} marker existing marker to update
 * @param {{ routePath: object, html: string }} options
 */
export function syncRouteStatsBubble(map, marker, { routePath, html } = {}) {
  if (!map || !routePath || !html) {
    return clearRouteStatsBubble(marker);
  }
  const pt = routeArcMidpoint(routePath);
  if (!pt) return clearRouteStatsBubble(marker);

  if (marker) {
    marker.setLngLat([pt.lon, pt.lat]);
    marker.setOffset?.([0, 0]);
    const root = marker.getElement?.();
    const bubble =
      root?.querySelector?.(".per-route-stats-bubble") ||
      (root?.classList?.contains("per-route-stats-bubble") ? root : null);
    if (bubble) bubble.innerHTML = html;
  return marker;
  }

  const el = document.createElement("div");
  el.className = "per-route-stats-bubble";
  el.setAttribute("role", "status");
  Object.assign(el.style, {
    width: "max-content",
    maxWidth: "min(16rem, 90vw)",
    display: "inline-flex",
  });
  el.innerHTML = html;
  return new TrimbleMaps.Marker({ element: el, anchor: "bottom", offset: [0, 0] })
    .setLngLat([pt.lon, pt.lat])
    .addTo(map);
}

export function makeVehicleMarker(map, { lat, lon }) {
  const el = document.createElement("div");
  el.className = "per-vehicle-marker";
  Object.assign(el.style, {
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    background: ACTUAL_TRACK_COLOR,
    border: "2px solid #fff",
    boxShadow: `0 0 0 2px ${ACTUAL_TRACK_COLOR}, 0 1px 4px rgba(0,0,0,0.35)`,
  });
  return new TrimbleMaps.Marker({ element: el }).setLngLat([lon, lat]).addTo(map);
}

/** Shared Modus circle + arrow (legacy DOM); Execute live vehicle uses canvas below. */
export function createGpsChevronIconElement({
  className = "per-gps-chevron-icon",
  trackColor,
} = {}) {
  const icon = document.createElement("i");
  icon.className = `modus-icon-circle-navigation-arrow-fill ${className}`;
  icon.setAttribute("aria-hidden", "true");
  const fill = trackColor || ACTUAL_TRACK_COLOR;
  icon.style.setProperty("--per-gps-track-color", fill);
  if (trackColor) icon.style.color = trackColor;
  return icon;
}

/** DOM marker: same raster as Review `drawGpsPingChevronCanvas` / map symbol layer. */
export function createGpsPingChevronCanvasElement({
  className = "per-gps-chevron-canvas",
  trackColor,
  displayPx = EXECUTE_VEHICLE_ICON_PX,
  canvasPx = GPS_PING_CHEVRON_CANVAS_PX,
} = {}) {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = canvasPx;
  canvas.height = canvasPx;
  canvas.style.width = `${displayPx}px`;
  canvas.style.height = `${displayPx}px`;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    drawGpsPingChevronCanvas(ctx, canvasPx, {
      trackColor: trackColor || ACTUAL_TRACK_COLOR,
    });
  }
  return canvas;
}

/** Point features that are GPS breadcrumbs on Review (not placeholder / planned pins). */
export function reviewGpsPingPointFilter() {
  return [
    "all",
    ["==", ["geometry-type"], "Point"],
    ["!", ["in", ["get", "kind"], ["literal", ["placeholder", "planned"]]]],
  ];
}

/** Non-GPS Review points (placeholder origin pin, single-point planned path). */
export function reviewNonGpsPointFilter() {
  return [
    "all",
    ["==", ["geometry-type"], "Point"],
    ["in", ["get", "kind"], ["literal", ["placeholder", "planned"]]],
  ];
}

/** Review map raster: white ring, blue disc, white chevron protruding above circle (Route Reporter). */
export function drawGpsPingChevronCanvas(ctx, size, {
  trackColor = ACTUAL_TRACK_COLOR,
  strokePx = GPS_BREADCRUMB_STROKE_WIDTH,
} = {}) {
  const cx = size / 2;
  const cy = size * 0.54;
  const outerR = size * 0.4;
  const stroke = Math.max(1, (strokePx / GPS_BREADCRUMB_RADIUS_MAX) * outerR * 0.55);

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.38)";
  ctx.shadowBlur = size * 0.06;
  ctx.shadowOffsetY = size * 0.04;

  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.shadowColor = "transparent";
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - stroke, 0, Math.PI * 2);
  ctx.fillStyle = trackColor;
  ctx.fill();

  const circleTopY = cy - outerR;
  const tipY = circleTopY - size * 0.14;
  const baseY = circleTopY + stroke * 0.4;
  const halfW = outerR * 0.34;
  const notchY = baseY + outerR * 0.08;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(cx, tipY);
  ctx.lineTo(cx + halfW, baseY);
  ctx.lineTo(cx, notchY);
  ctx.lineTo(cx - halfW, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function addGpsPingChevronMapImage(map) {
  if (!map?.addImage || map.hasImage?.(GPS_PING_CHEVRON_IMAGE_ID)) return;
  const size = GPS_PING_CHEVRON_CANVAS_PX;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  drawGpsPingChevronCanvas(ctx, size);
  try {
    map.addImage(GPS_PING_CHEVRON_IMAGE_ID, ctx.getImageData(0, 0, size, size), {
      pixelRatio: GPS_PING_CHEVRON_PIXEL_RATIO,
    });
  } catch {
    /* ignore — style not ready */
  }
}

/** Execute focus vehicle: Route Reporter canvas chevron + pulse ring, rotated to heading. */
export function makeExecuteVehicleMarker(
  map,
  { lat, lon, headingDeg, heading, trackColor } = {}
) {
  const resolvedHeading = headingDeg ?? heading;
  const el = document.createElement("div");
  el.className = "per-execute-vehicle-marker";
  const fill = trackColor || ACTUAL_TRACK_COLOR;
  el.style.setProperty("--per-gps-track-color", fill);
  el.style.setProperty("--per-execute-vehicle-icon-px", `${EXECUTE_VEHICLE_ICON_PX}px`);
  el.style.setProperty(
    "--per-execute-vehicle-box-px",
    `${Math.round(EXECUTE_VEHICLE_ICON_PX * 1.35)}px`
  );
  const pulse = document.createElement("span");
  pulse.className = "per-execute-vehicle-pulse";
  el.appendChild(pulse);
  const icon = createGpsPingChevronCanvasElement({
    className: "per-execute-vehicle-icon per-gps-chevron-canvas",
    trackColor: fill,
    displayPx: EXECUTE_VEHICLE_ICON_PX,
  });
  el.appendChild(icon);
  setExecuteVehicleIconHeading(el, resolvedHeading);
  return new TrimbleMaps.Marker({ element: el, anchor: "center" })
    .setLngLat([lon, lat])
    .addTo(map);
}

export function setExecuteVehicleIconHeading(markerOrEl, headingDeg) {
  const root =
    markerOrEl?.getElement?.() ||
    (markerOrEl?.classList?.contains("per-execute-vehicle-marker")
      ? markerOrEl
      : null);
  const icon = root?.querySelector?.(".per-execute-vehicle-icon");
  if (!icon) return;
  const h = Number(headingDeg);
  icon.style.transform = Number.isFinite(h) ? `rotate(${h}deg)` : "";
}

export function resolveExecuteVehicleHeading({ latestFeature, historyFeatures } = {}) {
  const heading = Number(latestFeature?.properties?.heading);
  if (Number.isFinite(heading)) return heading;
  const latest = latestFeature?.geometry?.coordinates;
  const prev = historyFeatures?.at(-1)?.geometry?.coordinates;
  if (latest && prev) {
    return bearingDegrees(prev[0], prev[1], latest[0], latest[1]);
  }
  return null;
}

/** Offset a point by distance (meters) along initial bearing (degrees). */
export function offsetLngLatMeters(lon, lat, bearingDeg, meters) {
  if (
    !Number.isFinite(lon) ||
    !Number.isFinite(lat) ||
    !Number.isFinite(bearingDeg) ||
    !Number.isFinite(meters) ||
    meters <= 0
  ) {
    return { lon, lat };
  }
  const earth = 6_371_000;
  const δ = meters / earth;
  const θ = (bearingDeg * Math.PI) / 180;
  const φ1 = (lat * Math.PI) / 180;
  const λ1 = (lon * Math.PI) / 180;
  const φ2 = Math.asin(
    Math.sin(φ1) * Math.cos(δ) + Math.cos(φ1) * Math.sin(δ) * Math.cos(θ)
  );
  const λ2 =
    λ1 +
    Math.atan2(
      Math.sin(θ) * Math.sin(δ) * Math.cos(φ1),
      Math.cos(δ) - Math.sin(φ1) * Math.sin(φ2)
    );
  return { lon: (λ2 * 180) / Math.PI, lat: (φ2 * 180) / Math.PI };
}

/**
 * Live vehicle map position: nudge off origin when latest ping shares origin coords
 * (O marker would otherwise fully hide the chevron).
 */
export function resolveExecuteVehicleDisplayTarget({
  latestFeature,
  historyFeatures,
  origin,
  stops,
  routePath,
} = {}) {
  const coords = latestFeature?.geometry?.coordinates;
  if (!coords?.length) return null;
  const rawLon = coords[0];
  const rawLat = coords[1];
  let lon = rawLon;
  let lat = rawLat;
  let heading = resolveExecuteVehicleHeading({ latestFeature, historyFeatures });
  const pathCoords = routePath ? flattenRouteCoords(routePath) : null;
  if (pathCoords?.length) {
    const snap = nearestPointOnFlattenedPath(pathCoords, lon, lat);
    if (snap) {
      lon = snap.lon;
      lat = snap.lat;
      if (Number.isFinite(snap.headingDeg)) {
        heading = snap.headingDeg;
      }
    }
  }
  const originPt =
    coordsFromStopLike(origin) ||
    (stops?.length ? coordsFromStopLike(stops[0]) : null);
  if (
    originPt &&
    haversineMeters(rawLon, rawLat, originPt.lon, originPt.lat) < 14
  ) {
    const nudged = offsetLngLatMeters(lon, lat, Number.isFinite(heading) ? heading : 35, 20);
    lon = nudged.lon;
    lat = nudged.lat;
  }
  return {
    lon,
    lat,
    heading,
    headingDeg: heading,
  };
}

/**
 * Smoothly move Execute vehicle marker between polls (ease-out).
 * @returns {() => void} cancel
 */
export function lerpExecuteVehicleMarker(
  marker,
  { fromLon, fromLat, toLon, toLat, durationMs = 2800 } = {}
) {
  if (!marker) return () => {};
  const start = performance.now();
  let frame = 0;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / Math.max(200, durationMs));
    const eased = 1 - (1 - t) ** 2;
    const lon = fromLon + (toLon - fromLon) * eased;
    const lat = fromLat + (toLat - fromLat) * eased;
    marker.setLngLat([lon, lat]);
    if (t < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => {
    if (frame) cancelAnimationFrame(frame);
  };
}

/** Multi-route FeatureCollection for Review (clickable). */
export function drawReviewRoutes(map, featureCollection, { fit = true } = {}) {
  ensureReviewLayer(map);
  const stamped = stampRouteColors(featureCollection);
  const data = {
    ...stamped,
    features: snapGpsPingFeaturesToTripRoutes(stamped.features || []),
  };
  map.getSource(REVIEW_SOURCE).setData(data);
  if (fit) fitToGeoJson(map, data);
}

export function clearReviewRoutes(map) {
  if (!map?.getSource?.(REVIEW_SOURCE)) return;
  map.getSource(REVIEW_SOURCE).setData({
    type: "FeatureCollection",
    features: [],
  });
}

export function setReviewRouteFilter(map, selectedTripId) {
  if (!map?.getLayer?.(REVIEW_LAYER)) return;
  const id = selectedTripId ? String(selectedTripId) : null;
  if (!id) {
    map.setFilter(REVIEW_LAYER, [
      "all",
      ["!=", ["get", "kind"], "placeholder"],
      ["==", ["geometry-type"], "LineString"],
    ]);
    map.setFilter(REVIEW_PLACEHOLDER_LAYER, ["==", ["get", "kind"], "placeholder"]);
    map.setFilter(REVIEW_POINT_LAYER, reviewNonGpsPointFilter());
    if (map.getLayer(REVIEW_GPS_PING_LAYER)) {
      map.setFilter(REVIEW_GPS_PING_LAYER, reviewGpsPingPointFilter());
    }
    map.setPaintProperty(REVIEW_LAYER, "line-opacity", ROUTE_LINE_OPACITY);
    map.setPaintProperty(REVIEW_PLACEHOLDER_LAYER, "line-opacity", 0.42);
    return;
  }
  map.setFilter(REVIEW_LAYER, [
    "all",
    ["==", ["get", "tripId"], id],
    ["!=", ["get", "kind"], "placeholder"],
    ["==", ["geometry-type"], "LineString"],
  ]);
  map.setFilter(REVIEW_PLACEHOLDER_LAYER, [
    "all",
    ["==", ["get", "tripId"], id],
    ["==", ["get", "kind"], "placeholder"],
  ]);
  map.setFilter(REVIEW_POINT_LAYER, [
    "all",
    ["==", ["get", "tripId"], id],
    ...reviewNonGpsPointFilter().slice(1),
  ]);
  if (map.getLayer(REVIEW_GPS_PING_LAYER)) {
    map.setFilter(REVIEW_GPS_PING_LAYER, [
      "all",
      ["==", ["get", "tripId"], id],
      ...reviewGpsPingPointFilter().slice(1),
    ]);
  }
  map.setPaintProperty(REVIEW_LAYER, "line-opacity", 0.78);
  map.setPaintProperty(REVIEW_PLACEHOLDER_LAYER, "line-opacity", 0.58);
}

export function onReviewRouteClick(map, handler) {
  if (!map) return () => {};
  ensureReviewLayer(map);
  const layers = [
    REVIEW_HIT_LAYER,
    REVIEW_GPS_PING_LAYER,
    REVIEW_POINT_LAYER,
    REVIEW_LAYER,
    REVIEW_PLACEHOLDER_LAYER,
  ];
  const onClick = (e) => {
    const feats = map.queryRenderedFeatures(e.point, { layers });
    const tripId = feats[0]?.properties?.tripId;
    if (tripId != null) handler(String(tripId), e);
  };
  const onEnter = () => {
    map.getCanvas().style.cursor = "pointer";
  };
  const onLeave = () => {
    map.getCanvas().style.cursor = "";
  };
  for (const layer of layers) {
    map.on("click", layer, onClick);
    map.on("mouseenter", layer, onEnter);
    map.on("mouseleave", layer, onLeave);
  }
  return () => {
    try {
      for (const layer of layers) {
        map.off("click", layer, onClick);
        map.off("mouseenter", layer, onEnter);
        map.off("mouseleave", layer, onLeave);
      }
    } catch {
      /* ignore */
    }
  };
}

function ensureReviewGpsPingLayer(map) {
  if (!map?.getSource?.(REVIEW_SOURCE)) return;
  addGpsPingChevronMapImage(map);
  if (map.getLayer(REVIEW_GPS_PING_LAYER)) {
    map.setFilter(REVIEW_GPS_PING_LAYER, reviewGpsPingPointFilter());
    map.setLayoutProperty(
      REVIEW_GPS_PING_LAYER,
      "icon-size",
      reviewGpsPingChevronMapIconSizeExpr()
    );
    map.setPaintProperty(REVIEW_GPS_PING_LAYER, "icon-opacity", 0.95);
    return;
  }
  map.addLayer({
    id: REVIEW_GPS_PING_LAYER,
    type: "symbol",
    source: REVIEW_SOURCE,
    filter: reviewGpsPingPointFilter(),
    layout: {
      "icon-image": GPS_PING_CHEVRON_IMAGE_ID,
      "icon-size": reviewGpsPingChevronMapIconSizeExpr(),
      "icon-allow-overlap": true,
      "icon-ignore-placement": true,
      "icon-rotate": ["coalesce", ["to-number", ["get", "heading"]], 0],
      "icon-rotation-alignment": "map",
      "icon-pitch-alignment": "map",
    },
    paint: {
      "icon-opacity": 0.95,
    },
  });
}

function syncReviewRouteGlowPaint(map) {
  syncRouteLineCasingPaint(map, REVIEW_PLACEHOLDER_CASING_LAYER, REVIEW_PLACEHOLDER_CASING_WIDTH);
  syncRouteLineCasingPaint(map, REVIEW_CASING_LAYER);
  syncRouteLineCorePaint(map, REVIEW_LAYER);
  if (map.getLayer(REVIEW_PLACEHOLDER_LAYER)) {
    syncRouteLineCorePaint(map, REVIEW_PLACEHOLDER_LAYER, {
      width: REVIEW_PLACEHOLDER_LINE_WIDTH,
      opacity: 0.42,
    });
    map.setPaintProperty(REVIEW_PLACEHOLDER_LAYER, "line-dasharray", [1.2, 1.4]);
  }
}

function ensureReviewLayer(map) {
  if (map.getSource(REVIEW_SOURCE)) {
    ensureReviewGpsPingLayer(map);
    if (map.getLayer(REVIEW_POINT_LAYER)) {
      map.setFilter(REVIEW_POINT_LAYER, reviewNonGpsPointFilter());
    }
    if (!map.getLayer(REVIEW_CASING_LAYER)) {
      ensureRouteLineCasingLayer(map, {
        id: REVIEW_PLACEHOLDER_CASING_LAYER,
        source: REVIEW_SOURCE,
        filter: ["==", ["get", "kind"], "placeholder"],
        width: REVIEW_PLACEHOLDER_CASING_WIDTH,
        beforeId: REVIEW_PLACEHOLDER_LAYER,
      });
      ensureRouteLineCasingLayer(map, {
        id: REVIEW_CASING_LAYER,
        source: REVIEW_SOURCE,
        filter: [
          "all",
          ["!=", ["get", "kind"], "placeholder"],
          ["==", ["geometry-type"], "LineString"],
        ],
        beforeId: REVIEW_LAYER,
      });
    }
    syncReviewRouteGlowPaint(map);
    return;
  }
  map.addSource(REVIEW_SOURCE, {
    type: "geojson",
    data: { type: "FeatureCollection", features: [] },
  });
  ensureRouteLineCasingLayer(map, {
    id: REVIEW_PLACEHOLDER_CASING_LAYER,
    source: REVIEW_SOURCE,
    filter: ["==", ["get", "kind"], "placeholder"],
    width: REVIEW_PLACEHOLDER_CASING_WIDTH,
  });
  map.addLayer({
    id: REVIEW_PLACEHOLDER_LAYER,
    type: "line",
    source: REVIEW_SOURCE,
    filter: ["==", ["get", "kind"], "placeholder"],
    layout: routeLineLayout(),
    paint: {
      ...routeLineCorePaint({
        width: REVIEW_PLACEHOLDER_LINE_WIDTH,
        opacity: 0.42,
      }),
      "line-dasharray": [1.2, 1.4],
    },
  });
  ensureRouteLineCasingLayer(map, {
    id: REVIEW_CASING_LAYER,
    source: REVIEW_SOURCE,
    filter: [
      "all",
      ["!=", ["get", "kind"], "placeholder"],
      ["==", ["geometry-type"], "LineString"],
    ],
  });
  map.addLayer({
    id: REVIEW_LAYER,
    type: "line",
    source: REVIEW_SOURCE,
    filter: [
      "all",
      ["!=", ["get", "kind"], "placeholder"],
      ["==", ["geometry-type"], "LineString"],
    ],
    layout: routeLineLayout(),
    paint: routeLineCorePaint(),
  });
  map.addLayer({
    id: REVIEW_POINT_LAYER,
    type: "circle",
    source: REVIEW_SOURCE,
    filter: reviewNonGpsPointFilter(),
    paint: {
      "circle-radius": 6,
      "circle-color": ROUTE_COLOR_EXPR,
      "circle-stroke-width": 2,
      "circle-stroke-color": "#ffffff",
      "circle-opacity": 0.95,
    },
  });
  ensureReviewGpsPingLayer(map);
  // Wider invisible hit target for easier clicking (lines).
  map.addLayer({
    id: REVIEW_HIT_LAYER,
    type: "line",
    source: REVIEW_SOURCE,
    filter: ["==", ["geometry-type"], "LineString"],
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#000000",
      "line-width": 14,
      "line-opacity": 0,
    },
  });
}

function addBreadcrumbPointLayer(map) {
  addGpsPingChevronMapImage(map);
  upgradeLegacyBreadcrumbCircleLayer(map);
  const historyFilter = breadcrumbHistoryPointFilter();
  if (map.getLayer(BREADCRUMB_POINT_LAYER)) {
    map.setFilter(BREADCRUMB_POINT_LAYER, historyFilter);
    map.setLayoutProperty(BREADCRUMB_POINT_LAYER, "visibility", "visible");
    map.setLayoutProperty(BREADCRUMB_POINT_LAYER, "icon-size", reviewGpsPingChevronMapIconSizeExpr());
    map.setPaintProperty(BREADCRUMB_POINT_LAYER, "icon-opacity", breadcrumbChevronPaint()["icon-opacity"]);
    return;
  }
  map.addLayer({
    id: BREADCRUMB_POINT_LAYER,
    type: "symbol",
    source: BREADCRUMB_SOURCE,
    filter: historyFilter,
    layout: breadcrumbChevronLayout(),
    paint: breadcrumbChevronPaint(),
  });
}

function ensureBreadcrumbLayer(map) {
  hookMapOverlayStyleReload(map);
  if (!map.getSource(BREADCRUMB_SOURCE)) {
    map.addSource(BREADCRUMB_SOURCE, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    addBreadcrumbPointLayer(map);
    raiseExecuteBreadcrumbLayers(map);
    return;
  }
  addBreadcrumbPointLayer(map);
  if (map.getLayer(BREADCRUMB_LAYER)) {
    map.setLayoutProperty(BREADCRUMB_LAYER, "visibility", "none");
  }
  if (!map.getLayer(BREADCRUMB_POINT_LAYER)) {
    addBreadcrumbPointLayer(map);
  }
}

function ensureRouteLayer(map) {
  if (!map.getSource(ROUTE_SOURCE)) {
    map.addSource(ROUTE_SOURCE, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    ensureRouteLineCasingLayer(map, {
      id: ROUTE_CASING_LAYER,
      source: ROUTE_SOURCE,
    });
    map.addLayer({
      id: ROUTE_LAYER,
      type: "line",
      source: ROUTE_SOURCE,
      layout: routeLineLayout(),
      paint: routeLineCorePaint(),
    });
  } else {
    if (!map.getLayer(ROUTE_CASING_LAYER)) {
      ensureRouteLineCasingLayer(map, {
        id: ROUTE_CASING_LAYER,
        source: ROUTE_SOURCE,
        beforeId: ROUTE_LAYER,
      });
    } else {
      syncRouteLineCasingPaint(map, ROUTE_CASING_LAYER);
    }
    syncRouteLineCorePaint(map, ROUTE_LAYER);
  }
  if (map.getLayer(ROUTE_HIT_LAYER)) return;
  // Wider invisible hit target so Plan can drag the polyline to insert vias.
  map.addLayer({
    id: ROUTE_HIT_LAYER,
    type: "line",
    source: ROUTE_SOURCE,
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#000000",
      "line-width": 16,
      "line-opacity": 0,
    },
  });
}

function normalizeRouteGeoJson(routePath) {
  if (!routePath) {
    return { type: "FeatureCollection", features: [] };
  }
  if (routePath.type === "FeatureCollection") return routePath;
  if (routePath.type === "Feature") {
    return { type: "FeatureCollection", features: [routePath] };
  }
  if (routePath.type === "MultiLineString" || routePath.type === "LineString") {
    return {
      type: "FeatureCollection",
      features: [{ type: "Feature", properties: {}, geometry: routePath }],
    };
  }
  // TM sometimes wraps under geometry / routePath keys
  const geom = routePath.geometry || routePath.routePath || routePath.data;
  if (geom) return normalizeRouteGeoJson(geom);
  return { type: "FeatureCollection", features: [] };
}

function fitToGeoJson(map, geojson) {
  const coords = [];
  for (const f of geojson.features || []) {
    collectCoords(f.geometry, coords);
  }
  if (!coords.length) return;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of coords) {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  if (!Number.isFinite(minX)) return;
  map.fitBounds(
    [
      [minX, minY],
      [maxX, maxY],
    ],
    { padding: 48, maxZoom: 12, duration: 600 }
  );
}

function collectCoords(geometry, out) {
  if (!geometry) return;
  if (geometry.type === "Point") out.push(geometry.coordinates);
  else if (geometry.type === "LineString") out.push(...geometry.coordinates);
  else if (geometry.type === "MultiLineString") {
    for (const line of geometry.coordinates) out.push(...line);
  } else if (geometry.type === "Polygon") {
    for (const ring of geometry.coordinates) out.push(...ring);
  } else if (geometry.type === "MultiPolygon") {
    for (const poly of geometry.coordinates) {
      for (const ring of poly) out.push(...ring);
    }
  } else if (geometry.type === "GeometryCollection") {
    for (const g of geometry.geometries || []) collectCoords(g, out);
  }
}
