const ROUTE_SOURCE = "per-route";
const ROUTE_LAYER = "per-route-line";
const BREADCRUMB_SOURCE = "per-breadcrumb";
const BREADCRUMB_LAYER = "per-breadcrumb-line";
const REVIEW_SOURCE = "per-review-routes";
const REVIEW_LAYER = "per-review-routes-line";
const REVIEW_PLACEHOLDER_LAYER = "per-review-routes-placeholder";
const REVIEW_POINT_LAYER = "per-review-routes-point";
const REVIEW_HIT_LAYER = "per-review-routes-hit";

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

export function createMap(container, { center = [-104.9903, 39.7392], zoom = 10 } = {}) {
  return new TrimbleMaps.Map({
    container,
    style: TrimbleMaps.Common.Style.TRANSPORTATION,
    center,
    zoom,
  });
}

export function addSingleSearch(map, { onLocation } = {}) {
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
    markerConfig: {
      exclusive: true,
      centerOnMap: true,
      zoomLevel: 12,
    },
    popupConfig: {
      show: false,
      closeBox: false,
    },
  });
  map.addControl(ctrl, "top-left");
  ctrl.on("locationselected", (evt) => {
    const location = evt.location;
    if (typeof ctrl.removeMarker === "function") ctrl.removeMarker();
    if (onLocation) onLocation(location);
  });
  return ctrl;
}

export function makeStopMarker(map, { lat, lon, index, color = "#0063a3" }) {
  const el = document.createElement("div");
  el.className = "per-stop-marker";
  el.textContent = String(index);
  Object.assign(el.style, {
    width: "26px",
    height: "26px",
    borderRadius: "50%",
    background: color,
    color: "#fff",
    display: "grid",
    placeItems: "center",
    fontSize: "12px",
    fontWeight: "700",
    border: "2px solid #fff",
    boxShadow: "0 1px 4px rgba(0,0,0,0.35)",
  });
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
export function drawRoutePath(map, routePath) {
  ensureRouteLayer(map);
  const geojson = normalizeRouteGeoJson(routePath);
  map.getSource(ROUTE_SOURCE).setData(geojson);
  fitToGeoJson(map, geojson);
}

export function clearRoutePath(map) {
  if (!map.getSource(ROUTE_SOURCE)) return;
  map.getSource(ROUTE_SOURCE).setData({
    type: "FeatureCollection",
    features: [],
  });
}

/** Draw RR ping breadcrumb (GeoJSON FeatureCollection / LineString). */
export function drawBreadcrumb(map, geojson) {
  ensureBreadcrumbLayer(map);
  const data = normalizeRouteGeoJson(geojson);
  map.getSource(BREADCRUMB_SOURCE).setData(data);
}

export function clearBreadcrumb(map) {
  if (!map?.getSource?.(BREADCRUMB_SOURCE)) return;
  map.getSource(BREADCRUMB_SOURCE).setData({
    type: "FeatureCollection",
    features: [],
  });
}

export function makeVehicleMarker(map, { lat, lon }) {
  const el = document.createElement("div");
  el.className = "per-vehicle-marker";
  Object.assign(el.style, {
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    background: "#c2410c",
    border: "2px solid #fff",
    boxShadow: "0 0 0 2px #c2410c, 0 1px 4px rgba(0,0,0,0.35)",
  });
  return new TrimbleMaps.Marker({ element: el }).setLngLat([lon, lat]).addTo(map);
}

/** Multi-route FeatureCollection for Review (clickable). */
export function drawReviewRoutes(map, featureCollection, { fit = true } = {}) {
  ensureReviewLayer(map);
  const data = normalizeRouteGeoJson(featureCollection);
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
    map.setFilter(REVIEW_POINT_LAYER, ["==", ["geometry-type"], "Point"]);
    map.setPaintProperty(REVIEW_LAYER, "line-opacity", 0.85);
    map.setPaintProperty(REVIEW_PLACEHOLDER_LAYER, "line-opacity", 0.7);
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
    ["==", ["geometry-type"], "Point"],
  ]);
  map.setPaintProperty(REVIEW_LAYER, "line-opacity", 1);
  map.setPaintProperty(REVIEW_PLACEHOLDER_LAYER, "line-opacity", 1);
}

export function onReviewRouteClick(map, handler) {
  if (!map) return () => {};
  ensureReviewLayer(map);
  const layers = [REVIEW_HIT_LAYER, REVIEW_POINT_LAYER, REVIEW_LAYER, REVIEW_PLACEHOLDER_LAYER];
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

function ensureReviewLayer(map) {
  if (map.getSource(REVIEW_SOURCE)) return;
  map.addSource(REVIEW_SOURCE, {
    type: "geojson",
    data: { type: "FeatureCollection", features: [] },
  });
  map.addLayer({
    id: REVIEW_PLACEHOLDER_LAYER,
    type: "line",
    source: REVIEW_SOURCE,
    filter: ["==", ["get", "kind"], "placeholder"],
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#7a8a99",
      "line-width": 2.5,
      "line-opacity": 0.7,
      "line-dasharray": [1.2, 1.4],
    },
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
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#0063a3",
      "line-width": 4,
      "line-opacity": 0.85,
    },
  });
  map.addLayer({
    id: REVIEW_POINT_LAYER,
    type: "circle",
    source: REVIEW_SOURCE,
    filter: ["==", ["geometry-type"], "Point"],
    paint: {
      "circle-radius": 6,
      "circle-color": "#0063a3",
      "circle-stroke-width": 2,
      "circle-stroke-color": "#ffffff",
      "circle-opacity": 0.95,
    },
  });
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

function ensureBreadcrumbLayer(map) {
  if (map.getSource(BREADCRUMB_SOURCE)) return;
  map.addSource(BREADCRUMB_SOURCE, {
    type: "geojson",
    data: { type: "FeatureCollection", features: [] },
  });
  map.addLayer({
    id: BREADCRUMB_LAYER,
    type: "line",
    source: BREADCRUMB_SOURCE,
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#c2410c",
      "line-width": 3,
      "line-opacity": 0.85,
      "line-dasharray": [1.5, 1.2],
    },
  });
}

function ensureRouteLayer(map) {
  if (map.getSource(ROUTE_SOURCE)) return;
  map.addSource(ROUTE_SOURCE, {
    type: "geojson",
    data: { type: "FeatureCollection", features: [] },
  });
  map.addLayer({
    id: ROUTE_LAYER,
    type: "line",
    source: ROUTE_SOURCE,
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#0063a3",
      "line-width": 4,
      "line-opacity": 0.9,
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
