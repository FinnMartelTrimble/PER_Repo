import { reviewApi } from "../api.js";
import {
  MAP_SPLIT_HANDLE_HTML,
  mountMapDrawerSplit,
  resizeMapIfReady,
} from "../split-resize.js";
import {
  clearMarkers,
  clearReviewRoutes,
  createMap,
  applyMapStyle,
  drawReviewRoutes,
  mergeReviewTripRouteFeatures,
  onReviewRouteClick,
  routeColorForId,
  setReviewRouteFilter,
  syncRouteEndpointMarkersBatch,
} from "../map.js";
import { formatReviewPlaceDisplay } from "../review-place-format.js";

const RR_STATUSES = ["Planned", "Completed", "Canceled", "Modified"];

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

function statusClass(status) {
  const s = String(status || "");
  if (s === "InProgress") return "in-progress";
  if (s === "Completed") return "completed";
  if (s === "Canceled") return "canceled";
  if (s === "Modified") return "in-progress";
  return "";
}

function fmtMiles(n) {
  if (n == null || !Number.isFinite(Number(n))) return "—";
  return Number(n).toFixed(1);
}

function fmtMin(n) {
  if (n == null || !Number.isFinite(Number(n))) return "—";
  const m = Math.round(Number(n));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

function fmtWhen(iso) {
  if (!iso) return "—";
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return String(iso);
  return new Date(ms).toLocaleString();
}

function fmtStarted(iso) {
  if (!iso) return "—";
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return String(iso);
  return new Date(ms).toLocaleString(undefined, {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function deltaClass(delta) {
  if (!Number.isFinite(delta) || Math.abs(delta) < 0.05) return "delta-zero";
  return delta > 0 ? "delta-over" : "delta-under";
}

function fmtDeltaMiles(planned, actual) {
  const p = Number(planned);
  const a = Number(actual);
  if (!Number.isFinite(p) || !Number.isFinite(a)) return "—";
  const delta = a - p;
  const sign = delta > 0 ? "+" : "";
  const text = `${sign}${delta.toFixed(1)}`;
  return `<span class="review-delta ${deltaClass(delta)}">${escapeHtml(text)}</span>`;
}

function fmtDeltaTime(plannedMin, actualMin) {
  const p = Number(plannedMin);
  const a = Number(actualMin);
  if (!Number.isFinite(p) || !Number.isFinite(a)) return "—";
  const delta = Math.round(a - p);
  const sign = delta > 0 ? "+" : "";
  const text = `${sign}${delta} min`;
  return `<span class="review-delta ${deltaClass(delta)}">${escapeHtml(text)}</span>`;
}

function defaultDates() {
  const end = new Date();
  const start = new Date(end.getTime() - 7 * 24 * 60 * 60_000);
  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
}

function placeCellHtml(place) {
  const { primary, secondary, title } = formatReviewPlaceDisplay(place);
  const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
  const secondaryLine = secondary
    ? `<div class="review-place-secondary hint">${escapeHtml(secondary)}</div>`
    : "";
  return `<td class="review-place-cell"${titleAttr}><div class="review-place-primary">${escapeHtml(primary)}</div>${secondaryLine}</td>`;
}

function placeSummaryLine(place) {
  const { primary, secondary } = formatReviewPlaceDisplay(place);
  if (!secondary) return primary;
  return `${primary} · ${secondary}`;
}

/**
 * @param {HTMLElement} root
 * @param {{ showToast: Function, getConfig: Function }} ctx
 */
export function mountReview(root, ctx) {
  const dates = defaultDates();
  const state = {
    trips: [],
    window: dates,
    filterStatus: "",
    filterVehicle: "",
    filterEvents: "",
    selectedId: null,
    tableFullscreen: false,
    detail: null,
    map: null,
    mapReady: null,
    markers: [],
    routeUnsub: null,
    routeFeatures: new Map(), // tripId -> Feature | FeatureCollection
    loadingRoutes: new Set(),
    routesLoading: false,
    uiRefreshTimer: null,
    busy: false,
    loadToken: 0,
  };

  root.innerHTML = `
    <section class="review-view" id="review-root">
      <div class="review-map-wrap">
        <div id="review-map"></div>
        <aside id="rv-detail" class="review-detail review-detail-map" hidden></aside>
        <div class="map-click-hint" id="rv-map-hint">Click a route or table row for detail</div>
      </div>
      <div class="review-table-pane per-map-dock" id="review-table-pane">
        ${MAP_SPLIT_HANDLE_HTML}
        <div class="review-toolbar">
          <div class="review-toolbar-leading">
            <h1 class="section-title">Historical Routes</h1>
          </div>
          <div class="review-filters">
            <label class="filter-field">
              <span>From</span>
              <input id="rv-start" type="date" value="${escapeAttr(dates.startDate)}" />
            </label>
            <label class="filter-field">
              <span>To</span>
              <input id="rv-end" type="date" value="${escapeAttr(dates.endDate)}" />
            </label>
            <label class="filter-field">
              <span>Status</span>
              <select id="rv-status">
                <option value="">All</option>
                ${RR_STATUSES.map((s) => `<option value="${escapeAttr(s)}">${escapeHtml(s)}</option>`).join("")}
              </select>
            </label>
            <label class="filter-field">
              <span>Vehicle / asset</span>
              <input id="rv-vehicle" type="text" placeholder="Name or ID" />
            </label>
            <label class="filter-field">
              <span>Events</span>
              <select id="rv-events">
                <option value="">Any</option>
                <option value="true">Has events</option>
                <option value="false">No events</option>
              </select>
            </label>
            <modus-wc-button id="rv-btn-clear-sel" class="per-btn-text" color="tertiary" variant="borderless" size="sm">Show all</modus-wc-button>
          </div>
          <div class="review-toolbar-actions">
            <modus-wc-button id="rv-btn-search" color="primary" variant="filled" size="sm">Search</modus-wc-button>
            <modus-wc-button id="rv-btn-fullscreen" color="tertiary" size="sm" aria-pressed="false">Full screen</modus-wc-button>
          </div>
        </div>
        <div id="rv-table-wrap" class="review-table-wrap">
          <p class="empty-state">Searching Route Reporter…</p>
        </div>
      </div>
    </section>
  `;

  const els = {
    tableWrap: root.querySelector("#rv-table-wrap"),
    detail: root.querySelector("#rv-detail"),
    start: root.querySelector("#rv-start"),
    end: root.querySelector("#rv-end"),
    status: root.querySelector("#rv-status"),
    vehicle: root.querySelector("#rv-vehicle"),
    events: root.querySelector("#rv-events"),
    btnSearch: root.querySelector("#rv-btn-search"),
    btnClearSel: root.querySelector("#rv-btn-clear-sel"),
    btnFullscreen: root.querySelector("#rv-btn-fullscreen"),
    mapHint: root.querySelector("#rv-map-hint"),
    reviewView: root.querySelector(".review-view"),
    tablePane: root.querySelector("#review-table-pane"),
  };

  let splitApplyLayout = () => {};

  function setTableFullscreen(on) {
    state.tableFullscreen = on;
    els.reviewView?.classList.toggle("is-table-fullscreen", on);
    if (els.btnFullscreen) {
      els.btnFullscreen.setAttribute("aria-pressed", on ? "true" : "false");
      els.btnFullscreen.textContent = on ? "Exit full screen" : "Full screen";
    }
    splitApplyLayout();
    resizeMapIfReady(state.map);
  }

  function withRouteColor(feat, tripId) {
    if (!feat) return null;
    const id = tripId || feat.properties?.tripId;
    const routeColor = routeColorForId(id);
    return {
      ...feat,
      properties: {
        ...(feat.properties || {}),
        tripId: id != null ? String(id) : feat.properties?.tripId,
        routeColor,
      },
    };
  }

  function routeFeaturesForTrip(tripId) {
    const stored = state.routeFeatures.get(tripId);
    if (!stored) return [];
    if (stored.type === "FeatureCollection") return stored.features || [];
    return [stored];
  }

  function storeRouteGeoJson(tripId, geojson, { defaultKind } = {}) {
    const raw = geojson?.features?.length ? geojson.features : geojson ? [geojson] : [];
    if (!raw.length) return;
    const features = raw.map((f) => ({
      ...f,
      properties: {
        ...(f.properties || {}),
        tripId,
        kind:
          f.properties?.kind ||
          (f.geometry?.type === "Point" && f.properties?.pingCount === 1
            ? "partial"
            : defaultKind || "actual"),
        loaded: true,
      },
    }));
    const merged = mergeReviewTripRouteFeatures(
      routeFeaturesForTrip(tripId),
      features
    );
    state.routeFeatures.set(tripId, { type: "FeatureCollection", features: merged });
  }

  function buildFeatureCollection(selectedOnly = false) {
    const features = [];
    for (const trip of state.trips) {
      if (selectedOnly && state.selectedId && trip.id !== state.selectedId) continue;
      const tripFeats = routeFeaturesForTrip(trip.id);
      if (tripFeats.length) {
        for (const feat of tripFeats) features.push(withRouteColor(feat, trip.id));
        continue;
      }
      if (trip.placeholderPath) {
        features.push(withRouteColor(trip.placeholderPath, trip.id));
      }
    }
    return { type: "FeatureCollection", features };
  }

  function endpointItemsForMap(selectedOnly = false) {
    const trips = selectedOnly
      ? state.trips.filter((t) => t.id === state.selectedId)
      : state.trips;
    return trips
      .map((trip) => {
        const routePath =
          state.routeFeatures.get(trip.id) || trip.placeholderPath || null;
        const detail = state.selectedId === trip.id ? state.detail : null;
        return {
          tripId: trip.id,
          origin: detail?.origin ?? trip.origin,
          destination: detail?.destination ?? trip.destination,
          stops: detail?.stops ?? trip.stops,
          routePath,
        };
      })
      .filter((item) => item.routePath || item.origin || item.destination);
  }

  function refreshMap({ fit = false } = {}) {
    if (!state.map) return;
    const selectedOnly = Boolean(state.selectedId);
    drawReviewRoutes(state.map, buildFeatureCollection(selectedOnly), { fit });
    setReviewRouteFilter(state.map, null);
    syncRouteEndpointMarkersBatch(state.map, state.markers, endpointItemsForMap(selectedOnly));
  }

  function renderTable() {
    const rows = state.trips;
    if (!rows.length) {
      els.tableWrap.innerHTML = `<p class="empty-state">No RR trips in this window. Try a ≤7 day range on this account, or run trips through CoPilot / the GPS simulator.</p>`;
      return;
    }
    els.tableWrap.innerHTML = `
      <table class="trips-table review-trips">
        <thead>
          <tr>
            <th>Trip</th>
            <th>Vehicle</th>
            <th>Origin</th>
            <th>Destination</th>
            <th>Status</th>
            <th class="review-num">Mileage Δ</th>
            <th class="review-num">Time Δ</th>
            <th class="review-num">OOR</th>
            <th class="review-num">Events</th>
            <th>Started</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map((t) => {
              const selected = t.id === state.selectedId ? "is-selected" : "";
              const swatch = routeColorForId(t.id);
              return `
              <tr class="${selected}" data-trip="${escapeAttr(t.id || "")}">
                <td>
                  <div class="route-trip-label">
                    <span class="route-color-swatch" style="background:${escapeAttr(swatch)}" title="Route color"></span>
                    <span>${escapeHtml(t.externalTripId || t.id || "—")}</span>
                  </div>
                  <div class="hint">${escapeHtml(t.id || "")}</div>
                </td>
                <td>${escapeHtml(t.vehicleName || t.vehicleId || "—")}</td>
                ${placeCellHtml(t.origin)}
                ${placeCellHtml(t.destination)}
                <td><span class="status-pill ${statusClass(t.status)}">${escapeHtml(t.status || "—")}</span></td>
                <td class="review-num">${fmtDeltaMiles(t.plannedDistance, t.actualDistance)}</td>
                <td class="review-num">${fmtDeltaTime(t.plannedDuration, t.actualDuration)}</td>
                <td class="review-num">${escapeHtml(fmtMiles(t.oorMiles))}</td>
                <td class="review-num">${escapeHtml(String((t.numberOfRoutingEvents || 0) + (t.numberOfSafetyEvents || 0)))}</td>
                <td>${escapeHtml(fmtStarted(t.startTime))}</td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;
    els.tableWrap.querySelectorAll("tr[data-trip]").forEach((tr) => {
      tr.addEventListener("click", () => selectTrip(tr.getAttribute("data-trip")));
    });
  }

  function renderDetail() {
    if (!state.selectedId) {
      els.detail.hidden = true;
      els.detail.innerHTML = "";
      return;
    }
    const trip = state.trips.find((t) => t.id === state.selectedId);
    const d = state.detail;
    const t = d?.trip || trip;
    if (!t) {
      els.detail.hidden = true;
      return;
    }
    const events = d?.events || [];
    const eventLines = events.length
      ? events
          .slice(0, 12)
          .map(
            (ev) =>
              `<li><strong>${escapeHtml(ev.eventType || "event")}</strong> · ${escapeHtml(fmtWhen(ev.timestamp))}${
                ev.oorMileage != null ? ` · OOR ${escapeHtml(String(ev.oorMileage))}` : ""
              }</li>`
          )
          .join("")
      : `<li class="hint">No road events loaded${d?.errors?.detail ? ` (${escapeHtml(d.errors.detail)})` : ""}.</li>`;

    els.detail.hidden = false;
    els.detail.innerHTML = `
      <div class="review-detail-header">
        <div>
          <strong>${escapeHtml(t.externalTripId || t.id)}</strong>
          <div class="hint">${escapeHtml(t.id || "")}</div>
        </div>
        <span class="status-pill ${statusClass(t.status)}">${escapeHtml(t.status || "—")}</span>
      </div>
      <dl class="review-stats">
        <div><dt>Planned</dt><dd>${escapeHtml(fmtMiles(t.plannedDistance))} mi · ${escapeHtml(fmtMin(t.plannedDuration))}</dd></div>
        <div><dt>Actual</dt><dd>${escapeHtml(fmtMiles(t.actualDistance))} mi · ${escapeHtml(fmtMin(t.actualDuration))}</dd></div>
        <div><dt>OOR</dt><dd>${escapeHtml(fmtMiles(t.oorMiles))} mi</dd></div>
        <div><dt>Tolls</dt><dd>$${escapeHtml(
          t.actualTollCost != null ? Number(t.actualTollCost).toFixed(2) : t.plannedTollCost != null ? Number(t.plannedTollCost).toFixed(2) : "—"
        )}</dd></div>
        <div><dt>Stops</dt><dd>${escapeHtml(t.numberOfStops != null ? String(t.numberOfStops) : "—")}</dd></div>
        <div><dt>Pings</dt><dd>${escapeHtml(String(d?.pingCount ?? "…"))}${d?.offRoute ? " · off route" : ""}</dd></div>
      </dl>
      <p class="hint">${escapeHtml(placeSummaryLine(t.origin))} → ${escapeHtml(placeSummaryLine(t.destination))}</p>
      <h3 class="side-heading">Events</h3>
      <ul class="changelog-list">${eventLines}</ul>
    `;
  }

  async function ensureMap() {
    if (state.map) return state.map;
    const cfg = ctx.getConfig?.() || {};
    if (!cfg.mapsApiKey || typeof TrimbleMaps === "undefined") {
      throw new Error("Maps SDK or maps API key unavailable");
    }
    TrimbleMaps.setAPIKey(cfg.mapsApiKey);
    state.map = createMap(root.querySelector("#review-map"), {
      center: [-76.62, 39.32],
      zoom: 8,
      style: cfg.mapStyle,
    });
    state.mapReady = new Promise((resolve) => {
      state.map.on("load", () => resolve());
    });
    await state.mapReady;
    state.routeUnsub = onReviewRouteClick(state.map, (tripId) => selectTrip(tripId));
    return state.map;
  }

  function applyRouteResult(tripId, result, trip) {
    const geojson = result?.geojson;
    if (geojson?.features?.length) {
      storeRouteGeoJson(tripId, geojson);
    } else if (trip?.placeholderPath) {
      state.routeFeatures.set(tripId, trip.placeholderPath);
    }
  }

  function scheduleUiRefresh({ fit = false } = {}) {
    if (state.uiRefreshTimer) clearTimeout(state.uiRefreshTimer);
    state.uiRefreshTimer = setTimeout(() => {
      state.uiRefreshTimer = null;
      renderTable();
      refreshMap({ fit });
    }, 80);
  }

  async function loadOverviewPlannedLines() {
    if (!state.trips.length || state.routesLoading) return;
    const token = state.loadToken;
    state.routesLoading = true;

    const tripsPayload = state.trips.map((t) => ({
      copilotTripId: t.id,
      externalTripId: t.externalTripId || undefined,
    }));

    try {
      const batch = await reviewApi.routesBatch({ trips: tripsPayload, mode: "lines" });
      if (token !== state.loadToken) return;
      const routes = batch?.routes || {};
      for (const trip of state.trips) {
        const row = routes[trip.id];
        if (row) applyRouteResult(trip.id, row, trip);
      }
      const planned = batch?.total ?? Object.keys(routes).length;
      els.mapHint.textContent =
        planned > 0
          ? `${state.trips.length} trips — ${planned} with saved plan paths; click for GPS breadcrumb`
          : `${state.trips.length} trips on map — click a row for GPS breadcrumb`;
      scheduleUiRefresh();
    } catch (err) {
      if (token !== state.loadToken) return;
      ctx.showToast?.("error", "Planned paths", err.message);
      scheduleUiRefresh();
    } finally {
      state.routesLoading = false;
    }
  }

  async function selectTrip(tripId) {
    if (!tripId) return;
    state.selectedId = tripId;
    state.detail = null;
    renderTable();
    renderDetail();
    refreshMap({ fit: true });
    els.mapHint.textContent = "Loading route detail…";
    try {
      const detail = await reviewApi.detail(tripId, {
        externalTripId: state.trips.find((t) => t.id === tripId)?.externalTripId || undefined,
        includeActual: true,
      });
      state.detail = detail;
      if (detail?.route?.features?.length) {
        storeRouteGeoJson(tripId, detail.route);
      }
      renderDetail();
      renderTable();
      refreshMap({ fit: true });
      els.mapHint.textContent = "Click Show all to restore every route";
    } catch (err) {
      ctx.showToast?.("error", "Review detail", err.message);
      els.mapHint.textContent = "Detail failed — try another trip";
    }
  }

  function clearSelection() {
    state.selectedId = null;
    state.detail = null;
    renderTable();
    renderDetail();
    refreshMap({ fit: true });
    els.mapHint.textContent = "Click a route or table row for detail";
  }

  async function runSearch() {
    if (state.busy) return;
    state.busy = true;
    const token = ++state.loadToken;
    els.btnSearch.disabled = true;
    state.selectedId = null;
    state.detail = null;
    state.routeFeatures.clear();
    state.trips = [];
    renderTable();
    renderDetail();
    els.tableWrap.innerHTML = `<p class="empty-state">Searching Route Reporter…</p>`;

    const params = {
      startDate: els.start.value,
      endDate: els.end.value,
      status: els.status.value,
      vehicle: els.vehicle.value.trim(),
      hasEvents: els.events.value,
    };

    try {
      await ensureMap();
      const result = await reviewApi.trips(params);
      if (token !== state.loadToken) return;
      state.trips = Array.isArray(result.trips) ? result.trips : [];
      state.window = result.window || params;
      renderTable();
      renderDetail();
      refreshMap({ fit: true });
      if (!state.trips.length) {
        els.mapHint.textContent = "No trips — try a shorter date range (≤7 days on this account)";
        ctx.showToast?.(
          "warning",
          "No RR trips",
          `Window ${state.window.startDate} → ${state.window.endDate}`
        );
      } else {
        els.mapHint.textContent = `${state.trips.length} trips on map — click for GPS breadcrumb`;
        void loadOverviewPlannedLines();
        ctx.showToast?.(
          "success",
          "Review search",
          `${state.trips.length} trip${state.trips.length === 1 ? "" : "s"}`
        );
      }
    } catch (err) {
      if (token !== state.loadToken) return;
      els.tableWrap.innerHTML = `<p class="empty-state">Search failed: ${escapeHtml(err.message)}</p>`;
      ctx.showToast?.("error", "Review search", err.message);
    } finally {
      state.busy = false;
      els.btnSearch.disabled = false;
    }
  }

  els.btnSearch.addEventListener("click", () => runSearch());
  els.btnClearSel.addEventListener("click", () => clearSelection());
  els.btnFullscreen?.addEventListener("click", () => setTableFullscreen(!state.tableFullscreen));
  els.vehicle.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch();
  });

  let splitTeardown = () => {};
  splitTeardown = mountMapDrawerSplit(els.reviewView, {
    storageKey: "review",
    defaultDrawerPx: 248,
    drawerEl: els.tablePane,
    onLayout: () => resizeMapIfReady(state.map),
  });
  splitApplyLayout = splitTeardown.applyLayout ?? (() => {});

  async function onMapStyleChanged() {
    if (!state.map) return;
    await applyMapStyle(state.map, ctx.getConfig()?.mapStyle);
    refreshMap({ fit: false });
    resizeMapIfReady(state.map);
  }

  const onMapStyleEvent = () => {
    void onMapStyleChanged();
  };
  window.addEventListener("per:map-style-changed", onMapStyleEvent);

  const ready = runSearch();

  return {
    ready,
    destroy() {
      window.removeEventListener("per:map-style-changed", onMapStyleEvent);
      splitTeardown();
      state.loadToken += 1;
      if (typeof state.routeUnsub === "function") state.routeUnsub();
      clearReviewRoutes(state.map);
      try {
        state.map?.remove?.();
      } catch {
        /* ignore */
      }
      state.map = null;
      root.innerHTML = "";
    },
    onPoll() {
      /* Review uses its own RR search; poller cache is Execute-only. */
    },
  };
}
