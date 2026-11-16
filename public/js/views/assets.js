import { configApi, executeApi, reviewApi, tripsApi } from "../api.js";
import {
  buildAssetRows,
  localDateYmd,
  normalizeAssets,
} from "../assets-metrics.js";

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * @param {HTMLElement} root
 * @param {{ showToast: Function, getConfig: Function }} ctx
 */
export function mountAssets(root, ctx) {
  const state = {
    rows: [],
    todayYmd: localDateYmd(),
    busy: false,
    error: null,
  };

  root.innerHTML = `
    <section class="assets-view" id="assets-root">
      <div class="assets-toolbar">
        <div>
          <h1 class="section-title">Assets</h1>
          <p class="section-sub">Account Manager assets with planned, active, and same-day executed route counts.</p>
        </div>
        <div class="assets-toolbar-actions">
          <span class="hint" id="assets-day-hint"></span>
          <modus-wc-button id="assets-btn-refresh" color="secondary" size="sm">Refresh</modus-wc-button>
        </div>
      </div>
      <div id="assets-table-wrap" class="assets-table-wrap">
        <p class="empty-state">Loading assets…</p>
      </div>
      <p class="hint assets-footnote">
        Planned = open Execute/local trips for the asset (not Completed/Canceled).
        Active = RR <code>InProgress</code>.
        Executed today = RR <code>Completed</code> with start or end on the local calendar day.
      </p>
    </section>
  `;

  const els = {
    wrap: root.querySelector("#assets-table-wrap"),
    dayHint: root.querySelector("#assets-day-hint"),
    btnRefresh: root.querySelector("#assets-btn-refresh"),
  };

  els.dayHint.textContent = `Day ${state.todayYmd} (local)`;

  function renderTable() {
    if (state.error) {
      els.wrap.innerHTML = `<p class="empty-state">${escapeHtml(state.error)}</p>`;
      return;
    }
    if (!state.rows.length) {
      els.wrap.innerHTML = `<p class="empty-state">No assets with assignments found.</p>`;
      return;
    }
    els.wrap.innerHTML = `
      <table class="trips-table assets-table">
        <thead>
          <tr>
            <th>Asset</th>
            <th>Planned routes</th>
            <th>Active dispatched</th>
            <th>Executed today</th>
          </tr>
        </thead>
        <tbody>
          ${state.rows
            .map(
              (r) => `
            <tr>
              <td>
                <div class="assets-id">${escapeHtml(r.id)}</div>
                ${
                  r.label && r.label !== r.id
                    ? `<div class="assets-label">${escapeHtml(r.label)}</div>`
                    : ""
                }
              </td>
              <td class="num">${r.plannedRoutes}</td>
              <td>
                <span class="status-pill ${r.hasActiveDispatch ? "in-progress" : ""}">
                  ${r.hasActiveDispatch ? "Yes" : "No"}
                </span>
              </td>
              <td class="num">${r.executedToday}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  async function load() {
    if (state.busy) return;
    state.busy = true;
    state.error = null;
    state.todayYmd = localDateYmd();
    els.dayHint.textContent = `Day ${state.todayYmd} (local)`;
    els.btnRefresh.disabled = true;
    els.wrap.innerHTML = `<p class="empty-state">Loading assets…</p>`;
    try {
      const [assetsRaw, localPayload, executePayload, reviewPayload] = await Promise.all([
        configApi.assets(),
        tripsApi.local().catch(() => ({ trips: [] })),
        executeApi.trips().catch(() => ({ trips: [] })),
        reviewApi
          .trips({ startDate: state.todayYmd, endDate: state.todayYmd })
          .catch(() => ({ trips: [] })),
      ]);
      const assets = normalizeAssets(assetsRaw);
      const localTrips = Array.isArray(localPayload?.trips) ? localPayload.trips : [];
      const executeTrips = Array.isArray(executePayload?.trips) ? executePayload.trips : [];
      const reviewTrips = Array.isArray(reviewPayload?.trips) ? reviewPayload.trips : [];
      state.rows = buildAssetRows({
        assets,
        localTrips,
        executeTrips,
        reviewTrips,
        todayYmd: state.todayYmd,
      });
      renderTable();
    } catch (err) {
      state.error = err.message || "Failed to load assets";
      renderTable();
      ctx.showToast?.("error", "Assets", state.error);
    } finally {
      state.busy = false;
      els.btnRefresh.disabled = false;
    }
  }

  els.btnRefresh.addEventListener("click", () => {
    load();
  });

  return {
    ready: load(),
    onPoll() {
      load().catch(() => {});
    },
    destroy() {
      root.innerHTML = "";
    },
  };
}
