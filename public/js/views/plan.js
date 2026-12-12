import { configApi, tripsApi } from "../api.js";
import { isPlanDrawerTrip } from "../trip-filters.js";
import {
  MAP_SPLIT_HANDLE_HTML,
  mountMapDrawerSplit,
  observeMapContainerResize,
  resizeMapIfReady,
  scheduleMapResize,
  waitForMapHostLayout,
} from "../split-resize.js";
import {
  addSingleSearch,
  clearMarkers,
  clearRoutePath,
  clearRouteStatsBubble,
  coordsFromSearchLocation,
  createMap,
  applyMapStyle,
  drawRoutePath,
  drawRoutePathBatch,
  enableRouteShaping,
  formatSearchLabel,
  syncStopMarkers,
  syncRouteEndpointMarkers,
  syncRouteEndpointMarkersBatch,
  syncRouteStatsBubble,
  routeColorForId,
  stopMarkerColor,
  stopMarkerLabel,
  labelFromMapFeatures,
} from "../map.js";

function defaultTripName() {
  const stamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  return `PER-${stamp}`;
}

function stopRole(index, total) {
  if (index === 0) return "Origin";
  if (index === total - 1) return "Destination";
  return "Stop";
}

function tmStopType(index, total) {
  if (index === 0) return "Origin";
  if (index === total - 1) return "Destination";
  return "Work";
}

function toTmStop(stop, index, total) {
  const plannedDuration = Number(stop.dwellMinutes) || 0;
  return {
    stopType: tmStopType(index, total),
    stopSequence: index,
    plannedDuration,
    location: {
      label: stop.label,
      coords: {
        lat: String(stop.lat),
        lon: String(stop.lon),
      },
      address: stop.address || undefined,
    },
  };
}

function normalizeProfiles(payload) {
  const rows = Array.isArray(payload?.data)
    ? payload.data
    : Array.isArray(payload)
      ? payload
      : [];
  return rows
    .map((p) => ({
      id: String(p.routingProfileId ?? p.id ?? ""),
      name: p.name || p.profileName || `Profile ${p.routingProfileId ?? p.id}`,
    }))
    .filter((p) => p.id);
}

function normalizeAssets(payload) {
  const rows = Array.isArray(payload) ? payload : payload?.users || payload?.data || [];
  const out = [];
  for (const user of rows) {
    const assignments = user.assignments || user.Assignments || [];
    if (Array.isArray(assignments) && assignments.length) {
      for (const a of assignments) {
        const id = a.externalId || a.ExternalId || a.assetId || a.tspDriverId;
        if (id) {
          out.push({
            id: String(id),
            label: `${id}${user.userName || user.name ? ` · ${user.userName || user.name}` : ""}`,
          });
        }
      }
    }
    const direct = user.externalId || user.ExternalId;
    if (direct) {
      out.push({
        id: String(direct),
        label: String(direct),
      });
    }
  }
  const seen = new Set();
  return out.filter((a) => {
    if (seen.has(a.id)) return false;
    seen.add(a.id);
    return true;
  });
}

function formatMiles(n) {
  if (n == null || Number.isNaN(Number(n))) return "—";
  return `${Number(n).toFixed(1)} mi`;
}

function formatMinutes(n) {
  if (n == null || Number.isNaN(Number(n))) return "—";
  const m = Math.round(Number(n));
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return h ? `${h}h ${rem}m` : `${rem} min`;
}

/** Navigation-style duration line for the route stats map bubble. */
function formatDurationBubble(n) {
  if (n == null || Number.isNaN(Number(n))) return "—";
  const m = Math.round(Number(n));
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h) return rem ? `${h} hr ${rem} min` : `${h} hr`;
  return `${rem} min`;
}

function planLabel(local) {
  if (local?.assetId) return "Dispatched";
  return "Planned";
}

/** Display / entry format for Planned start (local, 24h). */
const PLAN_START_PLACEHOLDER = "YYYY-MM-DD HH:mm";

function pad2(n) {
  return String(n).padStart(2, "0");
}

/** Prefill value: local now as `YYYY-MM-DD HH:mm`. */
function formatPlanStartLocal(date = new Date()) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

/**
 * Parse Planned start text into a Date (local wall time).
 * Accepts: `YYYY-MM-DD HH:mm`, optional `:ss`, `T` or space separator,
 * and full ISO strings with offset/`Z`.
 * @param {string} raw
 * @returns {Date|null}
 */
function parsePlanStartInput(raw) {
  const s = String(raw || "").trim();
  if (!s) return null;

  // Local wall-clock: YYYY-MM-DD[ T]HH:mm[:ss]
  const localMatch = s.match(
    /^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?$/
  );
  if (localMatch) {
    const [, y, mo, d, h, mi, sec] = localMatch;
    const year = Number(y);
    const month = Number(mo);
    const day = Number(d);
    const hour = Number(h);
    const minute = Number(mi);
    const second = Number(sec || 0);
    if (
      month < 1 ||
      month > 12 ||
      day < 1 ||
      day > 31 ||
      hour > 23 ||
      minute > 59 ||
      second > 59
    ) {
      return null;
    }
    const dt = new Date(year, month - 1, day, hour, minute, second);
    if (
      dt.getFullYear() !== year ||
      dt.getMonth() !== month - 1 ||
      dt.getDate() !== day
    ) {
      return null;
    }
    return dt;
  }

  // ISO with timezone (Z or ±offset)
  const iso = new Date(s);
  if (!Number.isNaN(iso.getTime())) return iso;
  return null;
}

/**
 * @param {HTMLElement} root
 * @param {{ showToast: Function, getConfig: Function }} ctx
 */
export function mountPlan(root, ctx) {
  const state = {
    stops: [],
    markers: [],
    map: null,
    search: null,
    profiles: [],
    assets: [],
    lastTrip: null,
    summary: null,
    busy: false,
    clickHandler: null,
    shapeCtrl: null,
    routeGeoJson: null,
    shapingTripId: null,
    focusedTripId: null,
    modifyEnabled: false,
    overviewTripIds: [],
    routeStatsMarker: null,
  };

  root.innerHTML = `
    <section class="plan-view">
      <div class="plan-map-wrap">
        <div id="plan-map"></div>
        <button type="button" id="plan-map-back" class="plan-map-back" hidden aria-label="Back to route overview">←</button>
        <div class="map-click-hint" id="plan-map-hint">
          Click map to reverse-geocode a stop · Search in the plan panel
        </div>
      </div>
      <aside class="plan-side">
        <div class="plan-side-scroll">
          <div id="plan-search-host" class="plan-search-host" aria-label="Search for a stop"></div>
          <div>
            <h1 class="section-title">Plan a trip</h1>
            <p class="section-sub">Search above or click the map to add stops. First is origin, last is destination.</p>
          </div>
          <div class="field-stack">
            <modus-wc-text-input id="plan-name" label="Trip name"></modus-wc-text-input>
            <modus-wc-text-input id="plan-start" label="Planned start" type="text" placeholder="${PLAN_START_PLACEHOLDER}"></modus-wc-text-input>
            <modus-wc-select id="plan-profile" label="Custom routing profile"></modus-wc-select>
          </div>
          <div>
            <div class="stops-heading">
              <strong>Stops</strong>
              <modus-wc-button id="btn-clear-stops" class="per-btn-clear" color="tertiary" variant="borderless" size="sm">Clear</modus-wc-button>
            </div>
            <ul id="stops-list" class="stops-list"></ul>
          </div>
          <div id="plan-summary" class="summary-box" hidden></div>
        </div>
        <div class="plan-actions">
          <modus-wc-button id="btn-plan" color="secondary" variant="filled" full-width>Plan</modus-wc-button>
          <modus-wc-button id="btn-dispatch" color="primary" variant="filled" full-width>Dispatch</modus-wc-button>
        </div>
        ${MAP_SPLIT_HANDLE_HTML}
      </aside>
      <section class="plan-drawer" id="plan-drawer-pane">
        <div class="plan-drawer-header">
          <h2>Planned Routes</h2>
          <modus-wc-button
            id="btn-refresh-trips"
            color="secondary"
            variant="filled"
            size="sm"
            button-aria-label="Refresh planned trips"
            ><modus-wc-icon name="refresh" size="sm" decorative></modus-wc-icon
          ></modus-wc-button>
        </div>
        <div class="plan-drawer-body">
          <div id="trips-drawer"></div>
        </div>
      </section>
    </section>
  `;

  const els = {
    name: root.querySelector("#plan-name"),
    start: root.querySelector("#plan-start"),
    profile: root.querySelector("#plan-profile"),
    searchHost: root.querySelector("#plan-search-host"),
    mapBack: root.querySelector("#plan-map-back"),
    stopsList: root.querySelector("#stops-list"),
    summary: root.querySelector("#plan-summary"),
    drawer: root.querySelector("#trips-drawer"),
    drawerPane: root.querySelector("#plan-drawer-pane"),
    btnPlan: root.querySelector("#btn-plan"),
    btnDispatch: root.querySelector("#btn-dispatch"),
    btnClearStops: root.querySelector("#btn-clear-stops"),
    btnRefreshTrips: root.querySelector("#btn-refresh-trips"),
    mapHint: root.querySelector("#plan-map-hint"),
  };

  els.name.value = defaultTripName();
  els.start.value = formatPlanStartLocal();

  function setBusy(busy) {
    state.busy = busy;
    els.btnPlan.disabled = busy;
    els.btnDispatch.disabled = busy;
  }

  function renderStops() {
    if (!state.stops.length) {
      els.stopsList.innerHTML = `<li class="empty-state">No stops yet. Use search or click the map.</li>`;
      return;
    }
    const total = state.stops.length;
    els.stopsList.innerHTML = state.stops
      .map((s, i) => {
        const role = stopRole(i, total);
        const badge = stopMarkerLabel(i, total);
        const badgeColor = stopMarkerColor({ index: i, total });
        return `
          <li class="stop-item" data-i="${i}">
            <span class="stop-index" style="background:${badgeColor}">${badge}</span>
            <div class="stop-meta">
              <div class="stop-role">${role}</div>
              <div class="stop-label">${escapeHtml(s.label)}</div>
              <label style="font-size:0.72rem;color:var(--per-muted);display:inline-flex;gap:0.35rem;align-items:center;margin-top:0.25rem;">
                Dwell (min)
                <input type="number" min="0" step="1" value="${s.dwellMinutes || 0}" data-dwell="${i}" style="width:4rem;font:inherit;font-size:0.75rem;padding:0.1rem 0.25rem;border:1px solid var(--per-line);" />
              </label>
            </div>
            <div class="stop-actions">
              <button type="button" data-up="${i}" ${i === 0 ? "disabled" : ""} title="Move up" aria-label="Move stop up">↑</button>
              <button type="button" data-down="${i}" ${i === state.stops.length - 1 ? "disabled" : ""} title="Move down" aria-label="Move stop down">↓</button>
              <button type="button" data-remove="${i}">Remove</button>
            </div>
          </li>`;
      })
      .join("");
  }

  function syncMarkers() {
    syncStopMarkers(state.map, state.markers, state.stops);
  }

  function syncMapMarkersAfterRoute(routePath, tripId) {
    if (!state.map) return;
    const id = tripId ?? state.focusedTripId;
    if (state.stops?.length >= 1) {
      syncMarkers();
      return;
    }
    syncRouteEndpointMarkers(state.map, state.markers, { routePath, tripId: id });
  }

  function addStop({ lat, lon, label, address }) {
    state.stops.push({
      lat,
      lon,
      label: label || `${lat.toFixed(5)}, ${lon.toFixed(5)}`,
      address: address || null,
      dwellMinutes: 0,
    });
    state.summary = null;
    state.lastTrip = null;
    els.summary.hidden = true;
    clearShapeInteraction();
    clearRoutePath(state.map);
    renderStops();
    syncMarkers();
  }

  function renderSummary(trip) {
    if (!trip) {
      els.summary.hidden = true;
      return;
    }
    const stops = trip.stops || [];
    const etaLines = stops
      .map((s, i) => {
        const label = s.location?.label || s.Location?.Label || stopRole(i, stops.length);
        const eta = s.eta || s.ETA || s.plannedArrivalTime || s.earliestArrivalTime;
        return `<li>${escapeHtml(String(label).slice(0, 48))}${eta ? ` — ${escapeHtml(String(eta))}` : ""}</li>`;
      })
      .join("");
    els.summary.hidden = false;
    els.summary.innerHTML = `
      <strong>Route summary</strong>
      Distance ${formatMiles(trip.tripDistance ?? trip.distance)} ·
      Duration ${formatMinutes(trip.tripDuration ?? trip.durationMinutes ?? trip.hoursOfServiceDuration)} ·
      Cost ${trip.tripCost != null ? Number(trip.tripCost).toFixed(2) : "—"} ·
      Tolls ${trip.tollCost != null ? Number(trip.tollCost).toFixed(2) : "—"}
      ${etaLines ? `<ul>${etaLines}</ul>` : ""}
    `;
  }

  function clearShapeInteraction({ resetHint = true, clearGeo = true } = {}) {
    if (state.shapeCtrl) {
      try {
        state.shapeCtrl.dispose();
      } catch {
        /* ignore */
      }
      state.shapeCtrl = null;
    }
    if (clearGeo) state.routeGeoJson = null;
    state.shapingTripId = null;
    if (resetHint && els.mapHint) {
      els.mapHint.textContent =
        "Click map to reverse-geocode a stop · Search in the plan panel";
    }
    state.modifyEnabled = false;
  }

  function syncMapBackButton() {
    if (!els.mapBack) return;
    els.mapBack.hidden = !state.focusedTripId;
  }

  function clearRouteStatsOnMap() {
    state.routeStatsMarker = clearRouteStatsBubble(state.routeStatsMarker);
  }

  function routeStatsBubbleHtml(trip) {
    const miles = formatMiles(trip?.tripDistance ?? trip?.distance);
    const duration = formatDurationBubble(
      trip?.tripDuration ?? trip?.durationMinutes ?? trip?.hoursOfServiceDuration
    );
    return `<span class="per-route-stats-line per-route-stats-line--duration">${escapeHtml(duration)}</span><span class="per-route-stats-line per-route-stats-line--miles">${escapeHtml(miles)}</span>`;
  }

  async function syncRouteStatsForFocusedTrip(alkTripId, routePath) {
    if (
      !state.map ||
      !state.focusedTripId ||
      String(state.focusedTripId) !== String(alkTripId) ||
      !routePath
    ) {
      clearRouteStatsOnMap();
      return;
    }
    let trip = state.lastTrip;
    if (!trip || String(trip.alkTripId) !== String(alkTripId)) {
      try {
        const res = await tripsApi.get(alkTripId);
        trip = res.trip;
        state.lastTrip = trip;
      } catch {
        clearRouteStatsOnMap();
        return;
      }
    }
    state.routeStatsMarker = syncRouteStatsBubble(state.map, state.routeStatsMarker, {
      routePath,
      html: routeStatsBubbleHtml(trip),
    });
  }

  async function recentPlannedTrips(limit = 10) {
    const { trips } = await tripsApi.local();
    const sorted = [...(trips || [])]
      .filter(isPlanDrawerTrip)
      .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    return sorted.slice(0, limit);
  }

  async function enterOverviewMode({ fit = true } = {}) {
    state.focusedTripId = null;
    state.modifyEnabled = false;
    clearShapeInteraction({ resetHint: true, clearGeo: true });
    if (state.map) {
      clearRouteStatsOnMap();
      clearRoutePath(state.map);
      clearMarkers(state.markers);
    }
    syncMapBackButton();
    try {
      const trips = await recentPlannedTrips(10);
      state.overviewTripIds = trips.map((t) => String(t.alkTripId));
      if (state.map && trips.length) {
        const paths = await Promise.all(
          trips.map(async (t) => {
            try {
              const { routePath } = await tripsApi.routePath(t.alkTripId);
              return { tripId: t.alkTripId, routePath };
            } catch {
              return null;
            }
          })
        );
        const withPaths = paths.filter(Boolean);
        drawRoutePathBatch(state.map, withPaths, { fit });
        syncRouteEndpointMarkersBatch(
          state.map,
          state.markers,
          withPaths.map(({ routePath, tripId }) => ({ routePath, tripId }))
        );
      }
      await refreshDrawer();
    } catch (err) {
      ctx.showToast("warning", "Overview", err.message);
    }
  }

  async function exitFocusedToOverview() {
    await enterOverviewMode({ fit: true });
  }

  /** Reconcile map overlays with drawer trip list (overview or focused trip). */
  async function refreshPlanMap({ fit = true } = {}) {
    if (!state.map) return;
    if (!state.focusedTripId) {
      await enterOverviewMode({ fit });
      return;
    }
    await loadRoutePath(state.focusedTripId, {
      fit,
      enableShape: state.modifyEnabled,
    });
  }

  function tmStopsFromTrip(trip) {
    const raw = trip?.stops || [];
    return raw
      .map((s, i) => {
        const c = s.location?.coords || s.Location?.Coords || {};
        const lat = Number(c.lat ?? c.Lat ?? s.lat);
        const lon = Number(c.lon ?? c.Lon ?? s.lon);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
        return {
          lat,
          lon,
          label: s.location?.label || s.Location?.Label || s.label || `Stop ${i + 1}`,
          address: s.location?.address || s.Location?.Address || null,
          stopType: s.stopType || s.StopType || null,
          waypoint: s.waypoint === true || String(s.stopType || "").toLowerCase() === "waypoint",
          plannedDuration: Number(s.plannedDuration ?? s.PlannedDuration) || 0,
          stopStatus: s.stopStatus || s.StopStatus || null,
        };
      })
      .filter(Boolean);
  }

  async function loadRoutePath(alkTripId, { fit = true, enableShape = false } = {}) {
    try {
      const { routePath } = await tripsApi.routePath(alkTripId);
      if (state.map) {
        state.routeGeoJson = drawRoutePath(state.map, routePath, {
          fit,
          tripId: alkTripId,
          color: routeColorForId(alkTripId),
        });
        syncMapMarkersAfterRoute(routePath, alkTripId);
        await syncRouteStatsForFocusedTrip(alkTripId, routePath);
      }
      if (enableShape && state.modifyEnabled) {
        await enableShapingForTrip(alkTripId);
      }
    } catch (err) {
      ctx.showToast("warning", "Route path", err.message);
    }
  }

  async function toggleModifyForFocused() {
    const tripId = state.focusedTripId || state.lastTrip?.alkTripId;
    if (!tripId) {
      ctx.showToast("info", "Modify", "Select a planned trip first.");
      return;
    }
    state.modifyEnabled = !state.modifyEnabled;
    if (state.modifyEnabled) {
      await enableShapingForTrip(tripId);
      ctx.showToast("info", "Modify", "Drag the route to shape it.");
    } else {
      clearShapeInteraction({ resetHint: false, clearGeo: false });
      if (els.mapHint) {
        els.mapHint.textContent = "Focused trip · click Modify to shape the route";
      }
    }
    await refreshDrawer();
  }

  async function enableShapingForTrip(alkTripId) {
    if (!state.map || !alkTripId) return;
    // Keep the current route GeoJSON; only tear down prior handles/listeners.
    clearShapeInteraction({ resetHint: false, clearGeo: false });
    let trip = state.lastTrip;
    if (!trip || String(trip.alkTripId) !== String(alkTripId)) {
      try {
        const res = await tripsApi.get(alkTripId);
        trip = res.trip;
        state.lastTrip = trip;
      } catch (err) {
        ctx.showToast("warning", "Trip", err.message);
        return;
      }
    }
    const stops = tmStopsFromTrip(trip);
    if (stops.length < 2) return;
    state.shapingTripId = String(alkTripId);
    if (els.mapHint) {
      els.mapHint.textContent =
        "Drag the route or white handles to shape it (via waypoints) · Click map to add stops";
    }
    state.shapeCtrl = enableRouteShaping(state.map, {
      stops,
      routeGeoJson: state.routeGeoJson,
      isBusy: () => state.busy,
      onInsertVia: async ({ lat, lon, insertAt }) => {
        await applyViaShape({ lat, lon, insertAt, mode: "insert" });
      },
      onMoveVia: async ({ lat, lon, stopIndex }) => {
        await applyViaShape({ lat, lon, stopIndex, mode: "move" });
      },
    });
  }

  async function applyViaShape({ lat, lon, insertAt, stopIndex, mode }) {
    const tripId = state.shapingTripId || state.lastTrip?.alkTripId;
    if (!tripId || state.busy) return;
    setBusy(true);
    ctx.showToast("info", "Shaping route", "Updating via waypoint…");
    try {
      let result;
      if (mode === "move") {
        const current = state.lastTrip || (await tripsApi.get(tripId)).trip;
        const stops = tmStopsFromTrip(current);
        if (stopIndex <= 0 || stopIndex >= stops.length - 1) {
          throw new Error("Cannot move origin or destination via route drag");
        }
        stops[stopIndex] = {
          ...stops[stopIndex],
          lat,
          lon,
          label: `Via ${lat.toFixed(5)}, ${lon.toFixed(5)}`,
          stopType: "Waypoint",
          waypoint: true,
        };
        result = await tripsApi.modify(tripId, {
          stops: stops.map((s, i) => ({
            stopType:
              i === 0
                ? "Origin"
                : i === stops.length - 1
                  ? "Destination"
                  : s.waypoint || String(s.stopType).toLowerCase() === "waypoint"
                    ? "Waypoint"
                    : s.stopType || "Work",
            plannedDuration: s.plannedDuration || 0,
            location: {
              label: s.label,
              coords: { lat: String(s.lat), lon: String(s.lon) },
              address: s.address || undefined,
            },
          })),
          recalculate: true,
        });
      } else {
        result = await tripsApi.modify(tripId, {
          insertAt,
          insert: {
            lat,
            lon,
            label: `Via ${lat.toFixed(5)}, ${lon.toFixed(5)}`,
            stopType: "Waypoint",
            waypoint: true,
          },
          asWaypoint: true,
          recalculate: true,
        });
      }
      const trip = result.trip || result.modify;
      if (result.recalculate?.error) {
        ctx.showToast("warning", "Via saved", `Recalculate: ${result.recalculate.error}`);
      } else {
        ctx.showToast("success", "Route shaped", "Via waypoint applied");
      }
      state.lastTrip = trip;
      renderSummary(trip);
      const tmStops = tmStopsFromTrip(trip);
      if (tmStops.length) {
        state.stops = tmStops.map((s) => ({
          lat: s.lat,
          lon: s.lon,
          label: s.label,
          address: s.address,
          dwellMinutes: s.plannedDuration || 0,
        }));
        renderStops();
        syncMarkers();
      }
      clearShapeInteraction({ resetHint: false, clearGeo: false });
      state.modifyEnabled = true;
      await loadRoutePath(tripId, { fit: false, enableShape: true });
      await refreshDrawer();
    } catch (err) {
      ctx.showToast("error", "Shape failed", err.message);
      // Re-enable handles on the previous path.
      try {
        await enableShapingForTrip(tripId);
      } catch {
        /* ignore */
      }
    } finally {
      setBusy(false);
    }
  }

  async function selectPlannedTrip(alkTripId) {
    if (!alkTripId || state.busy) return;
    setBusy(true);
    try {
      state.focusedTripId = String(alkTripId);
      state.modifyEnabled = false;
      syncMapBackButton();
      clearShapeInteraction({ resetHint: false, clearGeo: false });
      const { trip } = await tripsApi.get(alkTripId);
      state.lastTrip = trip;
      renderSummary(trip);
      // Mirror TM stops into the side list for context (read-only selection).
      const tmStops = tmStopsFromTrip(trip);
      if (tmStops.length) {
        state.stops = tmStops.map((s) => ({
          lat: s.lat,
          lon: s.lon,
          label: s.label,
          address: s.address,
          dwellMinutes: s.plannedDuration || 0,
        }));
        renderStops();
        syncMarkers();
      }
      await loadRoutePath(alkTripId, { fit: true, enableShape: false });
      if (els.mapHint) {
        els.mapHint.textContent = "Focused trip · click Modify to shape the route";
      }
      await refreshDrawer();
      ctx.showToast("info", "Trip selected", trip.name || String(alkTripId));
    } catch (err) {
      ctx.showToast("error", "Select failed", err.message);
    } finally {
      setBusy(false);
    }
  }

  async function refreshDrawer() {
    try {
      const sorted = await recentPlannedTrips(100);
      if (!sorted.length) {
        els.drawer.innerHTML = `<p class="empty-state">No planned trips yet. Plan a route to see it here.</p>`;
        return;
      }
      const defaultAsset = ctx.getConfig()?.defaultAssetId || "Test_PRE";
      els.drawer.innerHTML = `
        <table class="trips-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Asset</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${sorted
              .map((t) => {
                const status = planLabel(t);
                const statusTone = t.assetId ? "dispatched" : "planned";
                const isFocused =
                  state.focusedTripId && String(state.focusedTripId) === String(t.alkTripId);
                const selectedRow = isFocused ? "is-selected" : "";
                return `
                <tr data-id="${escapeAttr(t.alkTripId)}" class="${selectedRow}">
                  <td>
                    <button type="button" class="plan-route-link" data-focus-trip="${escapeAttr(t.alkTripId)}">
                      ${escapeHtml(t.name || t.tmsTripId || t.alkTripId)}
                    </button>
                    <div class="hint trip-id-hint">${escapeHtml(String(t.alkTripId))}</div>
                  </td>
                  <td><span class="status-pill ${statusTone}">${status}</span></td>
                  <td class="table-asset-cell">
                    <span class="table-asset-field">
                      <i class="modus-icon-truck-fill table-asset-truck" aria-hidden="true"></i>
                      <input type="text" class="table-asset-input" data-asset="${escapeAttr(t.alkTripId)}" value="${escapeAttr(t.assetId || defaultAsset)}" aria-label="Asset for ${escapeAttr(t.name || t.alkTripId)}" />
                      <i class="modus-icon-caret-down-fill table-asset-chevron" aria-hidden="true"></i>
                    </span>
                  </td>
                  <td class="row-actions">
                    <modus-wc-button data-dispatch="${escapeAttr(t.alkTripId)}" color="primary" variant="filled" size="sm">Dispatch</modus-wc-button>
                    ${
                      isFocused
                        ? `<modus-wc-button data-modify="${escapeAttr(t.alkTripId)}" color="secondary" variant="filled" size="sm" ${
                            state.modifyEnabled ? 'data-active="1"' : ""
                          }>Modify</modus-wc-button>`
                        : ""
                    }
                    <modus-wc-button data-clear="${escapeAttr(t.alkTripId)}" class="per-btn-clear" color="tertiary" variant="borderless" size="sm">Clear</modus-wc-button>
                    ${
                      isFocused
                        ? `<modus-wc-button data-recalc="${escapeAttr(t.alkTripId)}" color="secondary" variant="filled" size="sm">Recalc</modus-wc-button>`
                        : ""
                    }
                  </td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>`;
    } catch (err) {
      els.drawer.innerHTML = `<p class="empty-state">Could not load trips: ${escapeHtml(err.message)}</p>`;
    }
  }

  async function planTrip({ dispatchAfter = false } = {}) {
    if (state.busy) return;
    if (state.stops.length < 2) {
      ctx.showToast("warning", "Need stops", "Add at least an origin and destination.");
      return;
    }
    setBusy(true);
    try {
      const name = (els.name.value || "").trim() || defaultTripName();
      const startRaw = (els.start.value || "").trim();
      let plannedStartTime;
      if (!startRaw) {
        plannedStartTime = new Date().toISOString();
      } else {
        const parsed = parsePlanStartInput(startRaw);
        if (!parsed) {
          ctx.showToast(
            "warning",
            "Invalid start time",
            `Use ${PLAN_START_PLACEHOLDER} (24-hour local).`
          );
          return;
        }
        plannedStartTime = parsed.toISOString();
      }
      const profileId = els.profile.value;
      const body = {
        name,
        tmsTripId: name,
        region: "NA",
        plannedStartTime,
        stops: state.stops.map((s, i) => toTmStop(s, i, state.stops.length)),
      };
      if (profileId) body.routingProfile = { routingProfileId: Number(profileId) || profileId };

      // Plan keeps origin for preview/routing. Dispatch (D15) drops origin + sets asset —
      // never put tspDriverId on Plan itself or CoPilot may receive Origin before the drop.
      let dispatchAsset = null;
      if (dispatchAfter) {
        const asset =
          prompt("Dispatch asset ID", ctx.getConfig()?.defaultAssetId || "Test_PRE") || "";
        if (!asset.trim()) {
          ctx.showToast("info", "Dispatch canceled", "No asset provided.");
          return;
        }
        dispatchAsset = asset.trim();
      }

      const result = await tripsApi.plan(body);

      if (dispatchAfter && dispatchAsset) {
        await tripsApi.dispatch(result.trip.alkTripId, dispatchAsset);
        ctx.showToast("success", "Dispatched", `${name} → ${dispatchAsset}`);
      } else {
        ctx.showToast("success", "Planned", `${name} (${result.trip.alkTripId})`);
      }

      const plannedId = result.trip.alkTripId;
      state.summary = null;
      state.modifyEnabled = false;
      clearShapeInteraction();
      state.stops = [];
      renderStops();
      syncMarkers();
      clearRouteStatsOnMap();
      if (state.map) clearRoutePath(state.map);
      els.summary.hidden = true;
      els.name.value = defaultTripName();
      await refreshDrawer();
      state.busy = false;
      setBusy(false);
      await selectPlannedTrip(plannedId);
    } catch (err) {
      ctx.showToast("error", "Plan failed", err.message);
    } finally {
      setBusy(false);
    }
  }

  async function initMap() {
    const cfg = ctx.getConfig();
    if (!cfg?.mapsApiKey) {
      ctx.showToast("error", "Maps key missing", "TRIMBLE_API_KEY is not available via /api/config.");
      return;
    }
    TrimbleMaps.setAPIKey(cfg.mapsApiKey);
    const mapHost = document.getElementById("plan-map");
    await waitForMapHostLayout(mapHost, { minPx: 520 });
    const mapWrap = mapHost.closest(".plan-map-wrap");
    const hostH = mapWrap?.clientHeight || mapHost.clientHeight;
    const hostW = mapWrap?.clientWidth || mapHost.clientWidth;
    if (hostH > 0) mapHost.style.height = `${hostH}px`;
    if (hostW > 0) mapHost.style.width = `${hostW}px`;
    state.map = createMap(mapHost, { style: cfg.mapStyle });
    mapResizeTeardown = observeMapContainerResize(mapHost, state.map);
    await new Promise((resolve) => state.map.on("load", resolve));
    scheduleMapResize(state.map);
    state.map.once("idle", () => {
      scheduleMapResize(state.map);
      try {
        state.map.jumpTo({ center: [-104.9903, 39.7392], zoom: 10 });
      } catch {
        /* ignore */
      }
    });
    for (const delay of [50, 200, 500, 1000]) {
      setTimeout(() => scheduleMapResize(state.map), delay);
    }
    state.search = addSingleSearch(state.map, {
      container: els.searchHost,
      onLocation: (location) => {
        const coords = coordsFromSearchLocation(location);
        if (!coords) {
          ctx.showToast("warning", "Search", "Selected location had no coordinates.");
          return;
        }
        const address = location.Address
          ? {
              streetAddress: location.Address.StreetAddress,
              city: location.Address.City,
              state: location.Address.State,
              zip: location.Address.Zip,
              county: location.Address.County,
              country: location.Address.Country,
            }
          : null;
        addStop({
          ...coords,
          label: formatSearchLabel(location),
          address,
        });
      },
    });
    state.clickHandler = async (e) => {
      if (state.busy) return;
      if (state.shapeCtrl?.shouldSuppressMapClick?.()) return;
      const { lng, lat } = e.lngLat;
      const poiLabel = labelFromMapFeatures(state.map, e.point);
      try {
        const rev = await configApi.reverse(lat, lng);
        addStop({
          lat,
          lon: lng,
          label: poiLabel || rev.label || `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
          address: rev.location?.Address
            ? {
                streetAddress: rev.location.Address.StreetAddress,
                city: rev.location.Address.City,
                state: rev.location.Address.State,
                zip: rev.location.Address.Zip,
                county: rev.location.Address.County,
                country: rev.location.Address.Country,
              }
            : null,
        });
      } catch (err) {
        ctx.showToast("error", "Reverse geocode", err.message);
      }
    };
    state.map.on("click", state.clickHandler);
  }

  async function loadOptions() {
    try {
      const [profilesRaw, assetsRaw] = await Promise.all([
        configApi.profiles(),
        configApi.assets(),
      ]);
      state.profiles = normalizeProfiles(profilesRaw);
      state.assets = normalizeAssets(assetsRaw);
      els.profile.options = [
        { label: "Account default", value: "" },
        ...state.profiles.map((p) => ({ label: p.name, value: p.id })),
      ];
      els.profile.value = "";
      const hasTest = state.assets.some((a) => a.id === "Test_PRE");
      if (!hasTest) {
        // Still allow typing Test_PRE in dispatch prompts / drawer.
      }
    } catch (err) {
      ctx.showToast("warning", "Options", `Profiles/assets: ${err.message}`);
      els.profile.options = [{ label: "Account default", value: "" }];
    }
  }

  function clearStopsUi() {
    state.stops = [];
    state.lastTrip = null;
    clearShapeInteraction();
    renderStops();
    syncMarkers();
    if (state.map) clearRoutePath(state.map);
    els.summary.hidden = true;
  }

  // Events
  els.btnClearStops.addEventListener("buttonClick", clearStopsUi);
  // Modus buttons may emit custom events; also listen to click for reliability.
  els.btnClearStops.addEventListener("click", clearStopsUi);

  els.btnPlan.addEventListener("click", () => planTrip({ dispatchAfter: false }));
  els.btnDispatch.addEventListener("click", () => planTrip({ dispatchAfter: true }));
  els.btnRefreshTrips.addEventListener("click", () => refreshPlanMap({ fit: false }));
  els.mapBack?.addEventListener("click", () => exitFocusedToOverview());

  root.addEventListener("click", (e) => {
    const focusBtn = e.target.closest("[data-focus-trip]");
    if (!focusBtn) return;
    const id = focusBtn.getAttribute("data-focus-trip");
    if (id) selectPlannedTrip(id);
  });

  els.stopsList.addEventListener("click", (e) => {
    const up = e.target.closest("[data-up]");
    const down = e.target.closest("[data-down]");
    const remove = e.target.closest("[data-remove]");
    if (up) {
      const i = Number(up.getAttribute("data-up"));
      if (i > 0) {
        const tmp = state.stops[i - 1];
        state.stops[i - 1] = state.stops[i];
        state.stops[i] = tmp;
        renderStops();
        syncMarkers();
      }
    } else if (down) {
      const i = Number(down.getAttribute("data-down"));
      if (i < state.stops.length - 1) {
        const tmp = state.stops[i + 1];
        state.stops[i + 1] = state.stops[i];
        state.stops[i] = tmp;
        renderStops();
        syncMarkers();
      }
    } else if (remove) {
      const i = Number(remove.getAttribute("data-remove"));
      state.stops.splice(i, 1);
      state.lastTrip = null;
      clearShapeInteraction();
      renderStops();
      syncMarkers();
      if (state.map) clearRoutePath(state.map);
    }
  });

  els.stopsList.addEventListener("change", (e) => {
    const dwell = e.target.closest("[data-dwell]");
    if (!dwell) return;
    const i = Number(dwell.getAttribute("data-dwell"));
    state.stops[i].dwellMinutes = Number(dwell.value) || 0;
  });

  els.drawer.addEventListener("click", async (e) => {
    const dispatchBtn = e.target.closest("[data-dispatch]");
    const modifyBtn = e.target.closest("[data-modify]");
    const recalcBtn = e.target.closest("[data-recalc]");
    const clearBtn = e.target.closest("[data-clear]");
    const row = e.target.closest("tr[data-id]");
    if (dispatchBtn) {
      const id = dispatchBtn.getAttribute("data-dispatch");
      const input = els.drawer.querySelector(`input[data-asset="${CSS.escape(id)}"]`);
      const assetId = (input?.value || ctx.getConfig()?.defaultAssetId || "Test_PRE").trim();
      try {
        setBusy(true);
        await tripsApi.dispatch(id, assetId);
        ctx.showToast("success", "Dispatched", `${id} → ${assetId}`);
        await refreshDrawer();
        if (!state.focusedTripId) await refreshPlanMap({ fit: false });
      } catch (err) {
        ctx.showToast("error", "Dispatch failed", err.message);
      } finally {
        setBusy(false);
      }
    } else if (modifyBtn) {
      await toggleModifyForFocused();
    } else if (recalcBtn) {
      const id = recalcBtn.getAttribute("data-recalc");
      try {
        setBusy(true);
        const { trip } = await tripsApi.recalculate(id);
        state.lastTrip = trip;
        ctx.showToast("success", "Recalculated", String(id));
        renderSummary(trip);
        await loadRoutePath(id, { fit: true, enableShape: true });
        await refreshDrawer();
      } catch (err) {
        ctx.showToast("error", "Recalculate failed", err.message);
      } finally {
        setBusy(false);
      }
    } else if (clearBtn) {
      const id = clearBtn.getAttribute("data-clear");
      if (!confirm(`Clear PER trip ${id}? This deletes it from Trip Management.`)) return;
      try {
        setBusy(true);
        await tripsApi.remove(id);
        ctx.showToast("success", "Cleared", String(id));
        if (state.lastTrip && String(state.lastTrip.alkTripId) === String(id)) {
          state.lastTrip = null;
          els.summary.hidden = true;
        }
        if (state.focusedTripId && String(state.focusedTripId) === String(id)) {
          state.focusedTripId = null;
          syncMapBackButton();
        }
        await refreshDrawer();
        await refreshPlanMap({ fit: !state.focusedTripId });
      } catch (err) {
        ctx.showToast("error", "Clear failed", err.message);
      } finally {
        setBusy(false);
      }
    } else if (row && !e.target.closest("input, button, modus-wc-button, a")) {
      const id = row.getAttribute("data-id");
      if (id) await selectPlannedTrip(id);
    }
  });

  renderStops();
  let splitTeardown = () => {};
  let mapResizeTeardown = () => {};
  splitTeardown = mountMapDrawerSplit(root.querySelector(".plan-view"), {
    storageKey: "plan",
    defaultDrawerPx: 216,
    drawerEl: els.drawerPane,
    minSidePx: 180,
    minMapPx: 200,
    onLayout: () => scheduleMapResize(state.map),
  });
  async function onMapStyleChanged() {
    if (!state.map) return;
    const styleId = ctx.getConfig()?.mapStyle;
    await applyMapStyle(state.map, styleId);
    await refreshPlanMap({ fit: false });
    resizeMapIfReady(state.map);
  }

  const onMapStyleEvent = (e) => {
    void onMapStyleChanged(e.detail?.mapStyle);
  };
  window.addEventListener("per:map-style-changed", onMapStyleEvent);

  const boot = Promise.all([initMap(), loadOptions()]).then(async () => {
    scheduleMapResize(state.map);
    await enterOverviewMode({ fit: true });
    scheduleMapResize(state.map);
  });

  return {
    destroy() {
      window.removeEventListener("per:map-style-changed", onMapStyleEvent);
      mapResizeTeardown();
      splitTeardown();
      clearShapeInteraction();
      if (state.map && state.clickHandler) state.map.off("click", state.clickHandler);
      clearMarkers(state.markers);
      if (state.map) {
        try {
          state.map.remove();
        } catch {
          /* ignore */
        }
      }
      root.innerHTML = "";
    },
    onTripEvent() {
      refreshDrawer();
    },
    ready: boot,
  };
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(s) {
  return escapeHtml(s).replaceAll("'", "&#39;");
}
