import { configApi, executeApi, tripsApi } from "../api.js";
import {
  MAP_SPLIT_HANDLE_HTML,
  mountMapDrawerSplit,
  resizeMapIfReady,
} from "../split-resize.js";
import {
  addSingleSearch,
  attachSingleSearchToContainer,
  BREADCRUMB_POINT_LAYER,
  clearBreadcrumb,
  clearGpsPingPopup,
  clearMarkers,
  clearReviewRoutes,
  clearRoutePath,
  coordsFromSearchLocation,
  createMap,
  applyMapStyle,
  clearExecuteRouteProgress,
  drawExecuteGpsHistory,
  drawExecuteRouteProgress,
  drawReviewRoutes,
  drawRoutePath,
  formatSearchLabel,
  lerpExecuteVehicleMarker,
  makeExecuteVehicleMarker,
  onBreadcrumbPointClick,
  orderExecuteFocusMapLayers,
  partitionBreadcrumbFeatures,
  raiseExecuteVehicleMarker,
  resolveExecuteVehicleDisplayTarget,
  setExecuteVehicleIconHeading,
  syncStopMarkers,
  syncRouteEndpointMarkers,
  syncRouteEndpointMarkersBatch,
  onReviewRouteClick,
  routeColorForId,
  showGpsPingPopup,
  refreshExecuteGpsHistory,
  executeFocusPingMapStats,
} from "../map.js";

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(s) {
  return escapeHtml(s).replaceAll("'", "&#39;");
}

/**
 * Focus sidebar: TM samples loaded vs markers actually drawn (history layer + live vehicle).
 * @param {number | { loaded?: number, historyOnMap?: number, liveOnMap?: number }} statsOrCount
 */
export function formatFocusPingHint(statsOrCount) {
  let loaded;
  let historyOnMap;
  let liveOnMap;
  if (typeof statsOrCount === "number") {
    const n = statsOrCount;
    if (!Number.isFinite(n) || n < 0) return `${statsOrCount} ping(s) loaded`;
    loaded = n;
    historyOnMap = Math.max(0, n - 1);
    liveOnMap = n > 0 ? 1 : 0;
  } else {
    loaded = Number(statsOrCount?.loaded);
    historyOnMap = Number(statsOrCount?.historyOnMap);
    liveOnMap = Number(statsOrCount?.liveOnMap);
    if (!Number.isFinite(loaded) || loaded < 0) return "—";
    if (!Number.isFinite(historyOnMap) || historyOnMap < 0) historyOnMap = 0;
    if (!Number.isFinite(liveOnMap) || liveOnMap < 0) liveOnMap = 0;
  }
  if (loaded === 0) return "0 pings loaded";
  if (loaded === 1 && liveOnMap === 1 && historyOnMap === 0) {
    return "1 ping loaded (live vehicle on map)";
  }
  const historyPart =
    historyOnMap === 1 ? "1 history on map" : `${historyOnMap} history on map`;
  const livePart = liveOnMap === 1 ? "1 live vehicle" : `${liveOnMap} live vehicles`;
  return `${loaded} pings loaded (${historyPart} + ${livePart})`;
}

function stopLabel(stop) {
  if (!stop) return "—";
  if (typeof stop === "string") return stop;
  return stop.label || `${stop.lat ?? "?"}, ${stop.lon ?? "?"}`;
}

function formatEta(eta) {
  if (!eta) return "—";
  const ms = Date.parse(eta);
  if (!Number.isFinite(ms)) return String(eta);
  return new Date(ms).toLocaleString();
}

/** Match server join.deriveStale — recompute on focus merge so list poll can't stick stale wrong. */
function deriveStaleClient({ lastPingAt, status, refreshIntervalSec = 300, now = Date.now() } = {}) {
  if (String(status) !== "InProgress") return false;
  if (!lastPingAt) return true;
  const pingMs = Date.parse(lastPingAt);
  if (!Number.isFinite(pingMs)) return true;
  const thresholdMs = Math.max(1, Number(refreshIntervalSec) || 300) * 3 * 1000;
  return now - pingMs > thresholdMs;
}

function scheduleEtaMs(trip) {
  const eta = trip?.eta;
  if (eta && Number.isFinite(Date.parse(eta))) return Date.parse(eta);
  const stops = trip?.stops;
  if (!Array.isArray(stops)) return NaN;
  for (const s of stops) {
    const ms = Date.parse(s?.eta || "");
    if (Number.isFinite(ms)) return ms;
  }
  return NaN;
}

function stopsHaveSchedule(stops) {
  return Array.isArray(stops) && stops.some((s) => s?.eta && Number.isFinite(Date.parse(s.eta)));
}

function statusClass(status) {
  const s = String(status || "").trim();
  if (s === "InProgress" || s === "Modified") return "in-progress";
  if (s === "Planned") return "planned";
  if (s === "Completed") return "completed";
  if (s === "Canceled") return "canceled";
  if (s === "Awaiting CoPilot") return "awaiting";
  return "";
}

function executeStatusLabel(status) {
  const s = status != null ? String(status).trim() : "";
  return s || "—";
}

function renderExecuteStatusPill(status) {
  const label = executeStatusLabel(status);
  const tone = label === "—" ? "" : statusClass(label);
  const cls = tone ? `status-pill ${tone}` : "status-pill";
  return `<span class="${cls}">${escapeHtml(label)}</span>`;
}

function mergePollTrips(incoming, previous) {
  if (!Array.isArray(incoming)) return [];
  const prevById = new Map((previous || []).map((t) => [String(t.id ?? ""), t]));
  return incoming.map((trip) => {
    const id = String(trip.id ?? "");
    const prior = prevById.get(id);
    const nextStatus = trip.status != null ? String(trip.status).trim() : "";
    if (nextStatus) return trip;
    const prevStatus = prior?.status != null ? String(prior.status).trim() : "";
    if (prevStatus) return { ...trip, status: prior.status };
    return trip;
  });
}

function stopCoords(stop) {
  if (!stop) return null;
  const lat = Number(stop.lat);
  const lon = Number(stop.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return { lat, lon };
}

function coordsFromRoutePath(routePath) {
  if (!routePath) return null;
  const g =
    routePath.geometry ||
    (routePath.type === "Feature" ? routePath.geometry : null) ||
    (routePath.type === "FeatureCollection" ? routePath.features?.[0]?.geometry : null);
  if (!g?.coordinates?.length) return null;
  return g;
}

function plannedPathFeatureForTrip(trip, localMap) {
  const id = trip?.id;
  if (id == null) return null;
  const local = localMap?.get(String(id));
  const routePath = trip.plannedPath || local?.plannedRoutePath;
  const geom = coordsFromRoutePath(routePath);
  if (!geom) return null;
  if (geom.type === "LineString" && geom.coordinates.length >= 2) {
    return {
      type: "Feature",
      properties: { tripId: String(id), kind: "planned" },
      geometry: geom,
    };
  }
  if (geom.type === "Point") {
    return {
      type: "Feature",
      properties: { tripId: String(id), kind: "planned" },
      geometry: geom,
    };
  }
  if (geom.type === "MultiLineString" && geom.coordinates?.[0]?.length >= 2) {
    return {
      type: "Feature",
      properties: { tripId: String(id), kind: "planned" },
      geometry: { type: "LineString", coordinates: geom.coordinates[0] },
    };
  }
  return null;
}

function placeholderPathForTrip(trip) {
  const id = trip?.id;
  if (id == null) return null;
  const o = stopCoords(trip.origin);
  const d = stopCoords(trip.destination);
  if (!o && !d) return null;
  if (!o || !d) {
    const c = o || d;
    return {
      type: "Feature",
      properties: { tripId: String(id), kind: "placeholder" },
      geometry: { type: "Point", coordinates: [c.lon, c.lat] },
    };
  }
  return {
    type: "Feature",
    properties: { tripId: String(id), kind: "placeholder" },
    geometry: {
      type: "LineString",
      coordinates: [
        [o.lon, o.lat],
        [d.lon, d.lat],
      ],
    },
  };
}

function overviewPathForTrip(trip, localMap) {
  return plannedPathFeatureForTrip(trip, localMap) || placeholderPathForTrip(trip);
}

function isExecuteListTrip(trip) {
  if (String(trip?.status || "") !== "InProgress") return false;
  const asset = String(trip?.assetId || "").trim();
  return asset.length > 0;
}

function isPerClearable(trip, localMap) {
  const local = trip?.id ? localMap?.get(String(trip.id)) : null;
  const tms = local?.tmsTripId || trip?.name || "";
  const name = trip?.name || local?.name || "";
  if (local?.perCreated === true) return true;
  return String(tms).startsWith("PER-") || String(name).startsWith("PER-");
}

/**
 * @param {HTMLElement} root
 * @param {{ showToast: Function, getConfig: Function, tripId?: string|null }} ctx
 */
export function mountExecute(root, ctx) {
  const state = {
    trips: [],
    localById: new Map(),
    filterAsset: "",
    routeClickTeardown: null,
    breadcrumbClickTeardown: null,
    gpsPingPopup: { current: null },
    focusId: ctx.tripId || null,
    focus: null,
    map: null,
    search: null,
    markers: [],
    paintedFocusTripId: null,
    vehicle: null,
    vehicleDisplayPos: null,
    vehicleLerpCancel: null,
    clickHandler: null,
    pendingInsert: null,
    busy: false,
    importOpen: false,
    candidates: [],
  };

  root.innerHTML = `
    <section class="execute-view" id="execute-root">
      <div class="execute-map-wrap">
        <div id="execute-map"></div>
        <div class="execute-map-overview per-float-card" id="ex-overview" hidden></div>
        <modus-wc-button id="ex-map-back" class="execute-map-back" color="secondary" size="sm" hidden>← Overview</modus-wc-button>
        <div class="map-click-hint" id="ex-map-hint" hidden>Search or click map to pick an insert stop</div>
      </div>
      <aside class="execute-side" id="execute-side" hidden></aside>
      <div class="execute-table-pane per-map-dock" id="execute-table-pane">
        ${MAP_SPLIT_HANDLE_HTML}
        <div class="execute-toolbar">
          <div>
            <h1 class="section-title">Routes in Progress</h1>
          </div>
          <div class="execute-filters">
            <div class="filter-field filter-field--compact">
              <input
                id="ex-filter-asset"
                type="text"
                placeholder="Asset ID"
                aria-label="Asset ID"
              />
            </div>
            <modus-wc-button id="ex-btn-refresh" color="secondary" size="sm">Refresh</modus-wc-button>
            <modus-wc-button id="ex-btn-import" color="secondary" size="sm">Import</modus-wc-button>
          </div>
        </div>
        <div id="ex-import-panel" class="import-panel" hidden></div>
        <div id="ex-table-wrap" class="execute-table-wrap">
          <p class="empty-state">Loading trips…</p>
        </div>
        <div class="execute-footer">
          <modus-wc-button id="ex-btn-clear" class="per-btn-clear" color="tertiary" variant="borderless" size="sm">Clear PER trips</modus-wc-button>
        </div>
      </div>
    </section>
  `;

  const els = {
    tablePane: root.querySelector("#execute-table-pane"),
    tableWrap: root.querySelector("#ex-table-wrap"),
    importPanel: root.querySelector("#ex-import-panel"),
    side: root.querySelector("#execute-side"),
    overview: root.querySelector("#ex-overview"),
    mapBack: root.querySelector("#ex-map-back"),
    filterAsset: root.querySelector("#ex-filter-asset"),
    btnRefresh: root.querySelector("#ex-btn-refresh"),
    btnImport: root.querySelector("#ex-btn-import"),
    btnClear: root.querySelector("#ex-btn-clear"),
    mapHint: root.querySelector("#ex-map-hint"),
    mapEl: root.querySelector("#execute-map"),
  };

  function filteredTrips() {
    return state.trips.filter((t) => {
      if (!isExecuteListTrip(t)) return false;
      if (state.filterAsset) {
        const asset = String(t.assetId || "").toLowerCase();
        if (!asset.includes(state.filterAsset.toLowerCase())) return false;
      }
      return true;
    });
  }

  function recentOverviewTrips(limit = 10) {
    return filteredTrips()
      .slice()
      .sort((a, b) => {
        const ta = Date.parse(a.lastPingAt || a.rr?.startTime || "") || 0;
        const tb = Date.parse(b.lastPingAt || b.rr?.startTime || "") || 0;
        return tb - ta;
      })
      .slice(0, limit);
  }

  function overviewFeatureCollection() {
    const features = filteredTrips()
      .map((t) => {
        const feat = overviewPathForTrip(t, state.localById);
        if (!feat) return null;
        return {
          ...feat,
          properties: {
            ...feat.properties,
            routeColor: routeColorForId(t.id),
          },
        };
      })
      .filter(Boolean);
    return { type: "FeatureCollection", features };
  }

  function renderOverviewCard() {
    const rows = recentOverviewTrips(10);
    if (!els.overview) return;
    if (!rows.length) {
      els.overview.hidden = true;
      els.overview.innerHTML = "";
      return;
    }
    els.overview.hidden = false;
    els.overview.innerHTML = `
      <h3>In progress</h3>
      <ul>
        ${rows
          .map(
            (t) => `
          <li>
            <button type="button" data-open="${escapeAttr(t.id || "")}">${escapeHtml(t.name || t.id)}</button>
            <span class="hint"> · ${escapeHtml(t.assetId || "")}</span>
          </li>`
          )
          .join("")}
      </ul>`;
    els.overview.querySelectorAll("[data-open]").forEach((btn) => {
      btn.addEventListener("click", () => openFocus(btn.getAttribute("data-open")));
    });
  }

  function setFocusChrome(active) {
    const view = root.querySelector(".execute-view");
    view?.classList.toggle("execute-view--focus", Boolean(active));
    if (els.side) els.side.hidden = !active;
    if (els.overview) els.overview.hidden = active;
    if (els.mapBack) els.mapBack.hidden = !active;
    if (els.mapHint) els.mapHint.hidden = !active;
    els.mapEl?.classList.toggle("execute-map--trip-focus", Boolean(active));
    resizeMapIfReady(state.map);
  }

  function cancelVehicleLerp() {
    if (state.vehicleLerpCancel) {
      state.vehicleLerpCancel();
      state.vehicleLerpCancel = null;
    }
  }

  function placeExecuteVehicle(map, target, { animate = false } = {}) {
    cancelVehicleLerp();
    if (!target || !Number.isFinite(target.lon) || !Number.isFinite(target.lat)) {
      if (state.vehicle) {
        try {
          state.vehicle.remove();
        } catch {
          /* ignore */
        }
        state.vehicle = null;
      }
      state.vehicleDisplayPos = null;
      return;
    }
    const refreshSec = Number(ctx.getConfig()?.refreshIntervalSec) || 300;
    const prev = state.vehicleDisplayPos;
    if (!state.vehicle) {
      state.vehicle = makeExecuteVehicleMarker(map, target);
      state.vehicleDisplayPos = { lon: target.lon, lat: target.lat };
      raiseExecuteVehicleMarker(state.vehicle, map);
      return;
    }
    setExecuteVehicleIconHeading(state.vehicle, target.headingDeg ?? target.heading);
    const moved =
      !prev || Math.abs(prev.lon - target.lon) > 1e-7 || Math.abs(prev.lat - target.lat) > 1e-7;
    if (animate && moved && prev) {
      state.vehicleLerpCancel = lerpExecuteVehicleMarker(state.vehicle, {
        fromLon: prev.lon,
        fromLat: prev.lat,
        toLon: target.lon,
        toLat: target.lat,
        durationMs: Math.min(4000, refreshSec * 850),
      });
    } else {
      state.vehicle.setLngLat([target.lon, target.lat]);
    }
    state.vehicleDisplayPos = { lon: target.lon, lat: target.lat };
    raiseExecuteVehicleMarker(state.vehicle, map);
  }

  function renderTable() {
    const rows = filteredTrips();
    if (!rows.length) {
      els.tableWrap.innerHTML = `<p class="empty-state">No in-progress trips with a dispatched asset. Plan and dispatch a trip, then wait for Route Reporter <code>InProgress</code> (and RR pings for live tracking).</p>`;
      return;
    }
    els.tableWrap.innerHTML = `
      <table class="trips-table execute-trips">
        <thead>
          <tr>
            <th>Trip</th>
            <th>Asset</th>
            <th>Origin</th>
            <th>Destination</th>
            <th>Status</th>
            <th>OOR mi</th>
            <th>ETA</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map((t) => {
              const flags = [
                t.offRoute ? "Off route" : null,
                t.stale ? "No signal" : null,
              ]
                .filter(Boolean)
                .join(" · ");
              const swatch = routeColorForId(t.id || t.alkTripId);
              return `
              <tr data-focus="${escapeAttr(t.id || "")}">
                <td>
                  <div class="route-trip-label">
                    <span class="route-color-swatch" style="background:${escapeAttr(swatch)}" title="Route color"></span>
                    <span>${escapeHtml(t.name || t.id)}</span>
                  </div>
                  <div class="hint">${escapeHtml(String(t.id || ""))}</div>
                </td>
                <td>${escapeHtml(t.assetId || "—")}</td>
                <td>${escapeHtml(stopLabel(t.origin))}</td>
                <td>${escapeHtml(stopLabel(t.destination))}</td>
                <td>
                  ${renderExecuteStatusPill(t.status)}
                  ${flags ? `<div class="flag-line">${escapeHtml(flags)}</div>` : ""}
                </td>
                <td>${t.oorMiles != null ? escapeHtml(Number(t.oorMiles).toFixed(1)) : "—"}</td>
                <td>
                  <div>${escapeHtml(formatEta(t.eta))}</div>
                  ${
                    t.remainingMinutes != null
                      ? `<div class="hint">${escapeHtml(String(t.remainingMinutes))} min</div>`
                      : ""
                  }
                </td>
                <td class="row-actions">
                  <modus-wc-button data-open="${escapeAttr(t.id || "")}" color="primary" size="sm" ${t.id ? "" : "disabled"}>Focus</modus-wc-button>
                </td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>`;
  }

  function showTable() {
    state.focusId = null;
    state.focus = null;
    state.pendingInsert = null;
    setFocusChrome(false);
    if (state.routeClickTeardown) {
      state.routeClickTeardown();
      state.routeClickTeardown = null;
    }
    if (state.breadcrumbClickTeardown) {
      state.breadcrumbClickTeardown();
      state.breadcrumbClickTeardown = null;
    }
    clearGpsPingPopup(state.gpsPingPopup);
    void paintOverviewMap();
    if (location.hash.startsWith("#/execute/")) {
      location.hash = "#/execute";
    }
  }

  function renderSide() {
    const f = state.focus;
    if (!f) {
      els.side.innerHTML = "";
      return;
    }
    const trip = f.trip || {};
    const modify = f.modify || {};
    const stops = trip.stops || [];
    const minInsert = modify.minInsertAt ?? 0;
    const insertOptions = [];
    for (let i = minInsert; i <= stops.length; i++) {
      const label =
        i >= stops.length
          ? `End (new destination)`
          : `Before stop ${i + 1} (${escapeHtml(stopLabel(stops[i]).slice(0, 32))})`;
      insertOptions.push(`<option value="${i}">${label}</option>`);
    }

    const changelog = (f.changelog || [])
      .slice()
      .reverse()
      .slice(0, 40)
      .map(
        (c) =>
          `<li><span class="hint">${escapeHtml(c.at)}</span> <strong>${escapeHtml(c.action)}</strong> ${escapeHtml(c.source || "")}</li>`
      )
      .join("");

    const pending = state.pendingInsert
      ? `<div class="summary-box">
          <strong>Pending insert</strong>
          ${escapeHtml(state.pendingInsert.label)}
          <div class="hint">${escapeHtml(String(state.pendingInsert.lat))}, ${escapeHtml(String(state.pendingInsert.lon))}</div>
        </div>`
      : `<p class="hint">Search above or click the map to choose a stop to insert.</p>`;

    els.side.innerHTML = `
      <div class="execute-side-scroll">
      <div id="ex-search-host" class="per-search-host"></div>
      <div class="execute-side-header">
        <h2 class="section-title">${escapeHtml(trip.name || trip.id)}</h2>
        <p class="section-sub">ID ${escapeHtml(String(trip.id || ""))} · Asset ${escapeHtml(trip.assetId || "—")}</p>
      </div>
      <div class="flag-row">
        ${renderExecuteStatusPill(trip.status)}
        ${trip.offRoute ? `<span class="status-pill danger">Off route</span>` : ""}
        ${trip.stale ? `<span class="status-pill warn">No signal</span>` : ""}
      </div>
      ${
        !trip.plannedPath && f.errors?.plannedPath
          ? `<p class="hint">Planned route unavailable from Trip Management; map may show stops only.</p>`
          : trip.plannedPathFromSnapshot
            ? `<p class="hint">Planned route from last saved snapshot (pre-dispatch).</p>`
            : ""
      }
      <div class="summary-box">
        <strong>TM ETA / OOR</strong>
        ETA ${escapeHtml(formatEta(trip.eta))}
        ${trip.remainingMinutes != null ? ` · ${escapeHtml(String(trip.remainingMinutes))} min left` : ""}
        · OOR ${trip.oorMiles != null ? escapeHtml(Number(trip.oorMiles).toFixed(1)) : "—"} mi
        ${trip.lastPingAt ? `<div class="hint">Last ping ${escapeHtml(formatEta(trip.lastPingAt))}</div>` : `<div class="hint">No TM GPS signal yet</div>`}
        ${
          trip.actualPath
            ? `<div class="hint">${escapeHtml(
                formatFocusPingHint(
                  executeFocusPingMapStats(trip.actualPath, { routePath: trip.plannedPath })
                )
              )}</div>`
            : f.pingCount != null
              ? `<div class="hint">${escapeHtml(formatFocusPingHint(f.pingCount))}</div>`
              : ""
        }
      </div>
      <div>
        <strong class="section-title" style="font-size:0.85rem;">Stops</strong>
        <ul class="stops-list" id="ex-stops">
          ${
            trip.origin?.departed
              ? `<li class="stop-item">
                  <span class="stop-index">–</span>
                  <div class="stop-meta">
                    <div class="stop-role">Origin · departed</div>
                    <div class="stop-label">${escapeHtml(stopLabel(trip.origin))}</div>
                    <div class="hint">Departed ${escapeHtml(formatEta(trip.origin.eta))}</div>
                  </div>
                </li>`
              : ""
          }
          ${
            stops.length
              ? stops
                  .map((s, i) => {
                    const done = String(s.status || "").toLowerCase() === "completed";
                    return `<li class="stop-item">
                      <span class="stop-index">${i + 1}</span>
                      <div class="stop-meta">
                        <div class="stop-role">${escapeHtml(s.stopType || "Stop")}${done ? " · done" : ""}</div>
                        <div class="stop-label">${escapeHtml(stopLabel(s))}</div>
                        <div class="hint">ETA ${escapeHtml(formatEta(s.eta))}</div>
                      </div>
                    </li>`;
                  })
                  .join("")
              : `<li class="empty-state">No stops</li>`
          }
        </ul>
      </div>
      <div class="modify-box">
        <strong class="section-title" style="font-size:0.85rem;">Insert stop</strong>
        ${pending}
        <label class="filter-field" style="margin-top:0.5rem;">
          <span>Insert at</span>
          <select id="ex-insert-at">${insertOptions.join("")}</select>
        </label>
        <div class="plan-actions" style="margin-top:0.5rem;">
          <modus-wc-button id="ex-btn-apply-insert" color="primary" size="sm" ${state.pendingInsert ? "" : "disabled"}>Apply insert</modus-wc-button>
          <modus-wc-button id="ex-btn-clear-pending" color="tertiary" size="sm">Clear pick</modus-wc-button>
        </div>
        <p class="hint">Completed stops cannot be changed (TM). Index choices start after the last completed stop.</p>
      </div>
      <div>
        <strong class="section-title" style="font-size:0.85rem;">Change log</strong>
        <ul class="changelog-list">${changelog || `<li class="empty-state">No entries</li>`}</ul>
      </div>
      </div>
      ${MAP_SPLIT_HANDLE_HTML}
    `;

    const searchHost = els.side.querySelector("#ex-search-host");
    if (searchHost && state.search) attachSingleSearchToContainer(state.map, searchHost);

    els.side.querySelector("#ex-btn-clear-pending")?.addEventListener("click", () => {
      state.pendingInsert = null;
      renderSide();
    });
    els.side.querySelector("#ex-btn-apply-insert")?.addEventListener("click", () => applyInsert());
  }

  async function paintOverviewMap() {
    const map = await ensureMap({ enableSearch: false });
    if (!map) return;
    clearMarkers(state.markers);
    if (state.vehicle) {
      try {
        state.vehicle.remove();
      } catch {
        /* ignore */
      }
      state.vehicle = null;
    }
    clearRoutePath(map);
    clearBreadcrumb(map);
    drawReviewRoutes(map, overviewFeatureCollection(), { fit: true });
    syncRouteEndpointMarkersBatch(
      map,
      state.markers,
      filteredTrips().map((t) => ({
        tripId: t.id,
        origin: t.origin,
        destination: t.destination,
        routePath: overviewPathForTrip(t, state.localById),
      }))
    );
    renderOverviewCard();
    if (!state.routeClickTeardown) {
      state.routeClickTeardown = onReviewRouteClick(map, (tripId) => {
        if (tripId) openFocus(tripId);
      });
    }
  }

  function teardownMap() {
    if (state.routeClickTeardown) {
      state.routeClickTeardown();
      state.routeClickTeardown = null;
    }
    if (state.breadcrumbClickTeardown) {
      state.breadcrumbClickTeardown();
      state.breadcrumbClickTeardown = null;
    }
    clearGpsPingPopup(state.gpsPingPopup);
    cancelVehicleLerp();
    if (state.map) clearExecuteRouteProgress(state.map);
    if (state.map && state.clickHandler) {
      try {
        state.map.off("click", state.clickHandler);
      } catch {
        /* ignore */
      }
    }
    clearMarkers(state.markers);
    if (state.vehicle) {
      try {
        state.vehicle.remove();
      } catch {
        /* ignore */
      }
      state.vehicle = null;
    }
    if (state.map) {
      try {
        clearRoutePath(state.map);
        clearBreadcrumb(state.map);
        state.map.remove();
      } catch {
        /* ignore */
      }
      state.map = null;
    }
    state.search = null;
    state.clickHandler = null;
  }

  async function ensureMap({ enableSearch = true } = {}) {
    if (state.map) {
      if (enableSearch && !state.search) {
        state.search = addSingleSearch(state.map, {
          onLocation: (location) => {
            const coords = coordsFromSearchLocation(location);
            if (!coords) {
              ctx.showToast("warning", "Search", "Selected location had no coordinates.");
              return;
            }
            state.pendingInsert = {
              ...coords,
              label: formatSearchLabel(location),
              address: location.Address || null,
            };
            renderSide();
            ctx.showToast("info", "Stop picked", state.pendingInsert.label);
          },
        });
        const host = els.side.querySelector("#ex-search-host");
        if (host) attachSingleSearchToContainer(state.map, host);
      }
      return state.map;
    }
    const cfg = ctx.getConfig();
    if (!cfg?.mapsApiKey) {
      ctx.showToast("error", "Maps key missing", "TRIMBLE_API_KEY is not available via /api/config.");
      return null;
    }
    TrimbleMaps.setAPIKey(cfg.mapsApiKey);
    state.map = createMap("execute-map", { style: cfg.mapStyle });
    await new Promise((resolve) => state.map.on("load", resolve));
    if (enableSearch) {
      state.search = addSingleSearch(state.map, {
        onLocation: (location) => {
          const coords = coordsFromSearchLocation(location);
          if (!coords) {
            ctx.showToast("warning", "Search", "Selected location had no coordinates.");
            return;
          }
          state.pendingInsert = {
            ...coords,
            label: formatSearchLabel(location),
            address: location.Address || null,
          };
          renderSide();
          ctx.showToast("info", "Stop picked", state.pendingInsert.label);
        },
      });
    }
    state.clickHandler = async (e) => {
      if (!state.focusId || state.busy) return;
      try {
        const pingHit = state.map.queryRenderedFeatures(e.point, {
          layers: [BREADCRUMB_POINT_LAYER],
        });
        if (pingHit.length) return;
      } catch {
        /* ignore */
      }
      const { lng, lat } = e.lngLat;
      try {
        const rev = await configApi.reverse(lat, lng);
        state.pendingInsert = {
          lat,
          lon: lng,
          label: rev.label || `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
          address: rev.location?.Address || null,
        };
        renderSide();
      } catch (err) {
        ctx.showToast("error", "Reverse geocode", err.message);
      }
    };
    state.map.on("click", state.clickHandler);
    return state.map;
  }

  async function paintFocusMap({ animateVehicle = false } = {}) {
    const map = await ensureMap({ enableSearch: true });
    if (!map || !state.focus) return;
    if (
      state.paintedFocusTripId &&
      state.paintedFocusTripId !== state.focusId &&
      state.vehicle
    ) {
      try {
        state.vehicle.remove();
      } catch {
        /* ignore */
      }
      state.vehicle = null;
      state.vehicleDisplayPos = null;
    }
    state.paintedFocusTripId = state.focusId;
    clearReviewRoutes(map);
    clearMarkers(state.markers);
    cancelVehicleLerp();
    const trip = state.focus.trip || {};
    const stops = trip.stops || [];
    const tripColor = routeColorForId(trip.id || trip.alkTripId || state.focusId);
    const { history, latest } = partitionBreadcrumbFeatures(trip.actualPath);
    const vehicleTarget = resolveExecuteVehicleDisplayTarget({
      latestFeature: latest,
      historyFeatures: history,
      origin: trip.origin,
      stops,
      routePath: trip.plannedPath,
    });
    clearExecuteRouteProgress(map, { restoreRouteLayer: false });
    if (trip.plannedPath) {
      try {
        if (vehicleTarget) {
          drawExecuteRouteProgress(map, trip.plannedPath, {
            fit: true,
            tripId: trip.id || trip.alkTripId || state.focusId,
            color: tripColor,
            vehicleLon: vehicleTarget.lon,
            vehicleLat: vehicleTarget.lat,
          });
        } else {
          drawRoutePath(map, trip.plannedPath, {
            fit: true,
            tripId: trip.id || trip.alkTripId || state.focusId,
            color: tripColor,
          });
        }
      } catch {
        /* ignore */
      }
    } else {
      clearRoutePath(map);
    }
    if (trip.actualPath) {
      try {
        drawExecuteGpsHistory(map, trip.actualPath, { routePath: trip.plannedPath });
      } catch {
        /* ignore */
      }
    } else {
      clearBreadcrumb(map);
    }
    const tripKey = trip.id || trip.alkTripId || state.focusId;
    if (stops.length >= 2) {
      syncStopMarkers(map, state.markers, stops, { tripId: tripKey });
    } else {
      syncRouteEndpointMarkers(map, state.markers, {
        routePath: trip.plannedPath,
        origin: trip.origin,
        destination: trip.destination,
        stops,
        tripId: trip.id || trip.alkTripId || state.focusId,
      });
    }
    placeExecuteVehicle(map, vehicleTarget, { animate: animateVehicle });
    orderExecuteFocusMapLayers(map);
    if (state.breadcrumbClickTeardown) {
      state.breadcrumbClickTeardown();
      state.breadcrumbClickTeardown = null;
    }
    clearGpsPingPopup(state.gpsPingPopup);
    if (trip.actualPath?.features?.length) {
      state.breadcrumbClickTeardown = onBreadcrumbPointClick(map, {
        onPingClick: (feature, ev) => {
          showGpsPingPopup(map, state.gpsPingPopup, {
            lngLat: ev.lngLat,
            properties: feature.properties || {},
          });
        },
      });
    }
    resizeMapIfReady(map);
    await refreshExecuteGpsHistory(map, trip.actualPath, {
      routePath: trip.plannedPath,
    });
  }

  async function openFocus(tripId, { animateVehicle = false } = {}) {
    if (!tripId) return;
    state.focusId = String(tripId);
    setFocusChrome(true);
    els.side.innerHTML = `<p class="empty-state">Loading focus…</p>`;
    if (state.routeClickTeardown) {
      state.routeClickTeardown();
      state.routeClickTeardown = null;
    }
    if (state.breadcrumbClickTeardown) {
      state.breadcrumbClickTeardown();
      state.breadcrumbClickTeardown = null;
    }
    clearGpsPingPopup(state.gpsPingPopup);
    if (`#/execute/${tripId}` !== location.hash) {
      location.hash = `#/execute/${encodeURIComponent(tripId)}`;
    }
    try {
      state.busy = true;
      const detail = await executeApi.focus(tripId);
      state.focus = detail;
      renderSide();
      await paintFocusMap({ animateVehicle });
      if (detail.errors?.plannedPath && !detail.trip?.plannedPath) {
        ctx.showToast("warning", "Route path", detail.errors.plannedPath);
      }
      const pingWarn = detail.errors?.pingFetch || detail.errors?.actualPath;
      if (pingWarn) {
        ctx.showToast("warning", "Breadcrumb", pingWarn);
      }
    } catch (err) {
      ctx.showToast("error", "Focus failed", err.message);
      showTable();
    } finally {
      state.busy = false;
    }
  }

  async function applyInsert() {
    if (!state.focusId || !state.pendingInsert) return;
    const select = els.side.querySelector("#ex-insert-at");
    const insertAt = Number(select?.value);
    if (!Number.isFinite(insertAt)) {
      ctx.showToast("warning", "Insert", "Choose an insert index.");
      return;
    }
    state.busy = true;
    try {
      await tripsApi.modify(state.focusId, {
        insertAt,
        insert: {
          lat: state.pendingInsert.lat,
          lon: state.pendingInsert.lon,
          label: state.pendingInsert.label,
          address: state.pendingInsert.address,
        },
        recalculate: true,
      });
      ctx.showToast("success", "Stop inserted", `At index ${insertAt}`);
      state.pendingInsert = null;
      await openFocus(state.focusId);
      await loadTrips({ soft: true });
    } catch (err) {
      ctx.showToast("error", "Modify failed", err.message);
    } finally {
      state.busy = false;
    }
  }

  async function loadLocalMap() {
    try {
      const { trips } = await tripsApi.local();
      state.localById = new Map((trips || []).map((t) => [String(t.alkTripId), t]));
    } catch {
      state.localById = new Map();
    }
  }

  async function loadTrips({ refresh = false, soft = false } = {}) {
    if (!soft) {
      els.tableWrap.innerHTML = `<p class="empty-state">Loading trips…</p>`;
    }
    try {
      await loadLocalMap();
      const data = await executeApi.trips({ refresh });
      state.trips = Array.isArray(data.trips) ? data.trips : [];
      renderTable();
      if (!state.focusId) await paintOverviewMap();
    } catch (err) {
      els.tableWrap.innerHTML = `<p class="empty-state">Could not load Execute trips: ${escapeHtml(err.message)}</p>`;
      ctx.showToast("error", "Execute trips", err.message);
    }
  }

  async function loadImportPanel() {
    try {
      const data = await tripsApi.importCandidates();
      state.candidates = data.candidates || [];
      state.importOpen = true;
      if (!state.candidates.length) {
        els.importPanel.hidden = false;
        els.importPanel.innerHTML = `<p class="hint">No Company Trips outside the local store in the current window (${escapeHtml(data.window?.startDate || "")} → ${escapeHtml(data.window?.endDate || "")}). Company count: ${escapeHtml(String(data.companyCount ?? 0))}.</p>`;
        return;
      }
      els.importPanel.hidden = false;
      els.importPanel.innerHTML = `
        <div class="import-header">
          <strong>Import Company Trips</strong>
          <span class="hint">${state.candidates.length} not in local store</span>
        </div>
        <ul class="import-list">
          ${state.candidates
            .map(
              (c) => `
            <li>
              <label>
                <input type="checkbox" data-import-id="${escapeAttr(c.alkTripId)}" checked />
                <span>${escapeHtml(c.name || c.alkTripId)} <span class="hint">${escapeHtml(c.alkTripId)}${c.assetId ? ` · ${escapeHtml(c.assetId)}` : ""}</span></span>
              </label>
            </li>`
            )
            .join("")}
        </ul>
        <div class="import-actions">
          <modus-wc-button id="ex-btn-import-run" color="primary" size="sm">Import selected</modus-wc-button>
          <modus-wc-button id="ex-btn-import-close" color="tertiary" size="sm">Close</modus-wc-button>
        </div>
        <p class="hint">Imported trips are listed for Execute/join. Clear still only deletes PER-* / perCreated trips.</p>
      `;
      els.importPanel.querySelector("#ex-btn-import-close")?.addEventListener("click", () => {
        state.importOpen = false;
        els.importPanel.hidden = true;
      });
      els.importPanel.querySelector("#ex-btn-import-run")?.addEventListener("click", async () => {
        const ids = [...els.importPanel.querySelectorAll("input[data-import-id]:checked")].map(
          (el) => el.getAttribute("data-import-id")
        );
        if (!ids.length) {
          ctx.showToast("info", "Import", "Nothing selected.");
          return;
        }
        try {
          const result = await tripsApi.importTrips({ tripIds: ids });
          ctx.showToast("success", "Imported", `${result.count} trip(s)`);
          els.importPanel.hidden = true;
          state.importOpen = false;
          await loadTrips({ refresh: true });
        } catch (err) {
          ctx.showToast("error", "Import failed", err.message);
        }
      });
    } catch (err) {
      ctx.showToast("error", "Import candidates", err.message);
    }
  }

  els.mapBack?.addEventListener("click", () => showTable());
  els.filterAsset.addEventListener("input", () => {
    state.filterAsset = els.filterAsset.value.trim();
    renderTable();
    if (!state.focusId) void paintOverviewMap();
  });
  els.btnRefresh.addEventListener("click", async () => {
    els.btnRefresh.disabled = true;
    try {
      await loadTrips({ refresh: true });
      if (state.focusId) await openFocus(state.focusId);
    } finally {
      els.btnRefresh.disabled = false;
    }
  });
  els.btnImport.addEventListener("click", () => loadImportPanel());
  els.btnClear.addEventListener("click", async () => {
    const perCount = state.trips.filter((t) => isPerClearable(t, state.localById)).length;
    const localPer = [...state.localById.values()].filter(
      (t) =>
        t.perCreated === true ||
        String(t.tmsTripId || "").startsWith("PER-") ||
        String(t.name || "").startsWith("PER-")
    ).length;
    if (
      !confirm(
        `Clear PER-created trips only?\n\nThis deletes trips whose tmsTripId/name starts with PER- from Trip Management and the local store.\nApprox. local PER trips: ${localPer} (table PER-visible: ${perCount}).\n\nOther shared-account trips are never deleted.`
      )
    ) {
      return;
    }
    try {
      const result = await tripsApi.clearPerTrips();
      ctx.showToast(
        "success",
        "Cleared",
        `Deleted ${result.deleted?.length || 0}; skipped ${result.skipped?.length || 0}`
      );
      await loadTrips({ refresh: true });
      const deleted = (result.deleted || []).map(String);
      if (
        state.focusId &&
        (deleted.includes(String(state.focusId)) ||
          !state.trips.some((t) => String(t.id) === String(state.focusId)))
      ) {
        showTable();
      } else if (state.focusId) {
        await paintFocusMap();
      }
    } catch (err) {
      ctx.showToast("error", "Clear failed", err.message);
    }
  });

  els.tableWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open]");
    const row = e.target.closest("tr[data-focus]");
    const id = btn?.getAttribute("data-open") || row?.getAttribute("data-focus");
    if (id) openFocus(id);
  });

  let splitTeardown = () => {};
  splitTeardown = mountMapDrawerSplit(root.querySelector(".execute-view"), {
    storageKey: "execute",
    defaultDrawerPx: 288,
    drawerEl: els.tablePane,
    minSidePx: 180,
    minMapPx: 200,
    onLayout: () => resizeMapIfReady(state.map),
  });

  async function onMapStyleChanged() {
    if (!state.map) return;
    await applyMapStyle(state.map, ctx.getConfig()?.mapStyle);
    if (state.focusId) await paintFocusMap();
    else await paintOverviewMap();
    resizeMapIfReady(state.map);
  }

  const onMapStyleEvent = () => {
    void onMapStyleChanged();
  };
  window.addEventListener("per:map-style-changed", onMapStyleEvent);

  const boot = (async () => {
    await loadTrips({ refresh: false });
    // If cache empty (server just started before first poll finished), soft-refresh once.
    if (!state.trips.length) {
      try {
        await loadTrips({ refresh: true });
      } catch {
        /* already toasted */
      }
    }
    if (state.focusId) {
      await openFocus(state.focusId);
    } else {
      await paintOverviewMap();
    }
  })();

  return {
    destroy() {
      window.removeEventListener("per:map-style-changed", onMapStyleEvent);
      splitTeardown();
      teardownMap();
      root.innerHTML = "";
    },
    onPoll(data) {
      if (Array.isArray(data?.trips)) {
        state.trips = mergePollTrips(data.trips, state.trips);
        renderTable();
        if (state.focusId) {
          const polled = data.trips.find((t) => String(t.id) === String(state.focusId));
          if (polled && state.focus?.trip) {
            const prev = state.focus.trip;
            const lastPingAt = polled.lastPingAt ?? prev.lastPingAt;
            const status = polled.status ?? prev.status;
            const refreshSec = Number(ctx.getConfig()?.refreshIntervalSec) || 300;
            const stale = deriveStaleClient({
              lastPingAt,
              status,
              refreshIntervalSec: refreshSec,
            });
            const keepSchedule = !Number.isFinite(scheduleEtaMs(polled));
            state.focus.trip = {
              ...prev,
              eta: keepSchedule ? prev.eta : polled.eta,
              remainingMinutes: keepSchedule
                ? prev.remainingMinutes
                : polled.remainingMinutes,
              stops: stopsHaveSchedule(polled.stops)
                ? polled.stops
                : prev.stops?.length
                  ? prev.stops
                  : polled.stops,
              oorMiles: polled.oorMiles ?? prev.oorMiles,
              offRoute: polled.offRoute,
              stale,
              lastPingAt,
              status,
            };
            renderSide();
          }
        }
        if (!state.focusId) void paintOverviewMap();
      }
      if (state.focusId && !state.busy) {
        void openFocus(state.focusId, { animateVehicle: true });
      }
    },
    onTripEvent() {
      loadTrips({ soft: true });
    },
    setTripId(tripId) {
      if (tripId) openFocus(tripId);
      else showTable();
    },
    ready: boot,
  };
}
