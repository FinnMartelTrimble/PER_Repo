const ROUTE_SOURCE = "per-route";
const ROUTE_LAYER = "per-route-line";
const BREADCRUMB_SOURCE = "per-breadcrumb";
const BREADCRUMB_LAYER = "per-breadcrumb-line";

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
