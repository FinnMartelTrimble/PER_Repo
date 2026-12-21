import {
  ROUTING_TYPES,
  VEHICLE_TYPE_OPTIONS,
  TRUCK_PRESETS,
  TOLL_ROAD_OPTIONS,
  FERRY_OPTIONS,
  SIDE_OF_STREET_OPTIONS,
  HAZMAT_OPTIONS,
  STOP_OPTIONS_MODE,
  TIME_MODES,
  formatPlanOptionsSummary,
  labelForTimeMode,
} from "./plan-options.js";

function optHtml(options, selected) {
  return options
    .map((o) => `<option value="${escapeAttr(o.value)}"${o.value === selected ? " selected" : ""}>${escapeHtml(o.label)}</option>`)
    .join("");
}

/**
 * @param {HTMLElement} host
 * @param {{ opts: object, onChange: Function, onOpenRouteOptions: Function }} ctx
 */
export function renderPlanOptionsToolbar(host, { opts, onChange, onOpenRouteOptions }) {
  host.innerHTML = `
    <p id="plan-options-summary" class="plan-options-summary" aria-live="polite"></p>
    <div class="plan-toolbar">
      <label class="plan-toolbar-field">
        <span class="plan-toolbar-label">Routing type</span>
        <select id="plan-routing-type" class="plan-native-select">${optHtml(ROUTING_TYPES, opts.routingType)}</select>
      </label>
      <div class="plan-toolbar-field plan-popover-host">
        <span class="plan-toolbar-label">Arrive/Depart</span>
        <button type="button" id="btn-time-mode" class="plan-toolbar-btn">${escapeHtml(labelForTimeMode(opts.timeMode))}</button>
        <div id="plan-time-popover" class="plan-time-popover" hidden>
          <p class="plan-popover-title">Select a Departure or Arrival Date/Time</p>
          <fieldset class="plan-time-modes">
            ${TIME_MODES.map(
              (m) => `
              <label><input type="radio" name="plan-time-mode" value="${escapeAttr(m.value)}"${
                m.value === opts.timeMode ? " checked" : ""
              } /> ${escapeHtml(m.label)}</label>`
            ).join("")}
          </fieldset>
          <div class="plan-time-pickers">
            <label>Date <input type="date" id="plan-time-date" value="${escapeAttr(opts.timeDate)}" /></label>
            <label>Time <input type="time" id="plan-time-clock" value="${escapeAttr(opts.timeClock)}" /></label>
          </div>
          <label class="plan-check-row">
            <input type="checkbox" id="plan-apply-traffic"${opts.useTraffic ? " checked" : ""} />
            Apply Traffic
          </label>
          <div class="plan-popover-actions">
            <button type="button" id="plan-time-cancel" class="plan-btn-secondary">Cancel</button>
            <button type="button" id="plan-time-set" class="plan-btn-primary">Set</button>
          </div>
        </div>
      </div>
      <label class="plan-toolbar-field">
        <span class="plan-toolbar-label">Stop options</span>
        <select id="plan-stop-options" class="plan-native-select">${optHtml(STOP_OPTIONS_MODE, opts.stopOptionsMode)}</select>
      </label>
      <button type="button" id="btn-route-options" class="plan-toolbar-btn plan-toolbar-gear">Route Options</button>
    </div>
    <div class="plan-toolbar plan-toolbar-secondary">
      <label class="plan-toolbar-field">
        <span class="plan-toolbar-label">Vehicle</span>
        <select id="plan-truck-preset" class="plan-native-select">${optHtml(TRUCK_PRESETS, opts.truckPreset)}</select>
      </label>
      <label class="plan-check-row plan-auto-calc">
        <span>Auto-calculate</span>
        <input type="checkbox" id="plan-auto-calc"${opts.autoCalculate ? " checked" : ""} />
      </label>
      <modus-wc-button id="btn-plan-run" color="secondary" variant="filled" size="sm">Run</modus-wc-button>
    </div>
  `;

  const summary = host.querySelector("#plan-options-summary");
  summary.textContent = formatPlanOptionsSummary(opts);

  host.querySelector("#plan-routing-type").addEventListener("change", (e) => {
    onChange({ routingType: e.target.value });
  });
  host.querySelector("#plan-stop-options").addEventListener("change", (e) => {
    onChange({ stopOptionsMode: e.target.value });
  });
  host.querySelector("#plan-truck-preset").addEventListener("change", (e) => {
    onChange({ truckPreset: e.target.value });
  });
  host.querySelector("#plan-auto-calc").addEventListener("change", (e) => {
    onChange({ autoCalculate: e.target.checked });
  });
  host.querySelector("#btn-route-options").addEventListener("click", onOpenRouteOptions);
  host.querySelector("#btn-plan-run")?.addEventListener("click", () => {
    host.dispatchEvent(new CustomEvent("plan-run", { bubbles: true }));
  });

  const popover = host.querySelector("#plan-time-popover");
  const timeBtn = host.querySelector("#btn-time-mode");
  timeBtn.addEventListener("click", () => {
    popover.hidden = !popover.hidden;
  });
  host.querySelector("#plan-time-cancel").addEventListener("click", () => {
    popover.hidden = true;
  });
  host.querySelector("#plan-time-set").addEventListener("click", () => {
    const mode = host.querySelector('input[name="plan-time-mode"]:checked')?.value || "none";
    const timeDate = host.querySelector("#plan-time-date").value;
    const timeClock = host.querySelector("#plan-time-clock").value;
    const useTraffic = host.querySelector("#plan-apply-traffic").checked;
    onChange({ timeMode: mode, timeDate, timeClock, useTraffic });
    timeBtn.textContent = labelForTimeMode(mode);
    popover.hidden = true;
  });

  return {
    refreshSummary(nextOpts) {
      summary.textContent = formatPlanOptionsSummary(nextOpts);
    },
  };
}

/**
 * @param {HTMLElement} root document root for app
 * @param {object} opts
 * @param {(patch: object) => void} onSave
 * @param {() => string} getRouteName
 */
export function openRouteOptionsModal(root, opts, onSave, getRouteName, profiles = []) {
  let backdrop = root.querySelector("#plan-route-options-backdrop");
  if (backdrop) backdrop.remove();

  backdrop = document.createElement("div");
  backdrop.id = "plan-route-options-backdrop";
  backdrop.className = "plan-modal-backdrop";
  backdrop.innerHTML = `
    <div class="plan-modal" role="dialog" aria-labelledby="plan-route-options-title">
      <header class="plan-modal-header">
        <h3 id="plan-route-options-title">Route Options</h3>
        <button type="button" class="plan-modal-close" aria-label="Close">&times;</button>
      </header>
      <p class="plan-modal-hint">Changes apply to this route. Saving a custom profile to Account Manager is not available in this build; inline routing options are sent on Plan.</p>
      <div class="plan-modal-top">
        <modus-wc-text-input id="ro-route-name" label="Route name"></modus-wc-text-input>
        <label class="plan-check-row"><input type="checkbox" id="ro-save-profile"${opts.saveAsCustomProfile ? " checked" : ""} /> Save as new custom profile</label>
        <modus-wc-text-input id="ro-profile-name" label="Vehicle routing profile name" disabled></modus-wc-text-input>
        <label class="plan-field-block">Vehicle type
          <select id="ro-vehicle-type" class="plan-native-select">${optHtml(VEHICLE_TYPE_OPTIONS, opts.vehicleType)}</select>
        </label>
        <modus-wc-select id="ro-saved-profile" label="Account routing profile (optional)"></modus-wc-select>
      </div>
      <details class="plan-accordion" open>
        <summary>Vehicle dimensions</summary>
        <div class="plan-accordion-body plan-form-grid">
          <label>Total weight <input type="number" id="ro-total-weight" min="0" value="${opts.totalWeightLbs}" /> lbs</label>
          <label>Trailer count <input type="number" id="ro-trailer-count" min="0" value="${opts.trailerCount}" /></label>
          <label>Maximum width <input type="number" id="ro-max-width" min="0" value="${opts.maxWidthIn}" /> in</label>
          <label>Truck axles <input type="number" id="ro-truck-axles" min="2" max="14" value="${opts.truckAxles}" /></label>
          <label>Trailer axles <input type="number" id="ro-trailer-axles" min="0" max="14" value="${opts.trailerAxles}" /></label>
          <label>Maximum height
            <span class="plan-ft-in"><input type="number" id="ro-max-h-ft" min="0" value="${opts.maxHeightFt}" /> ft
            <input type="number" id="ro-max-h-in" min="0" max="11" value="${opts.maxHeightIn}" /> in</span>
          </label>
          <label>Length (legacy)
            <span class="plan-ft-in"><input type="number" id="ro-leg-ft" min="0" value="${opts.legacyLengthFt}" disabled /> ft
            <input type="number" id="ro-leg-in" min="0" max="11" value="${opts.legacyLengthIn}" disabled /> in</span>
          </label>
          <label>Max straight length
            <span class="plan-ft-in"><input type="number" id="ro-msl-ft" min="0" value="${opts.maxStraightLengthFt}" /> ft
            <input type="number" id="ro-msl-in" min="0" max="11" value="${opts.maxStraightLengthIn}" /> in</span>
          </label>
          <label>Bumper-to-bumper length
            <span class="plan-ft-in"><input type="number" id="ro-b2b-ft" min="0" value="${opts.bumperToBumperFt}" /> ft
            <input type="number" id="ro-b2b-in" min="0" max="11" value="${opts.bumperToBumperIn}" /> in</span>
          </label>
          <label class="plan-check-row"><input type="checkbox" id="ro-multi-trailer"${opts.multiTrailer ? " checked" : ""} /> Multi trailer</label>
          <label class="plan-check-row"><input type="checkbox" id="ro-state-network"${opts.stateNationalNetwork ? " checked" : ""} /> State + National Network</label>
        </div>
      </details>
      <details class="plan-accordion" open>
        <summary>Routing preferences</summary>
        <div class="plan-accordion-body plan-form-grid">
          <label>Routing type <select id="ro-routing-type" class="plan-native-select">${optHtml(ROUTING_TYPES, opts.routingType)}</select></label>
          <label>Toll roads <select id="ro-toll" class="plan-native-select">${optHtml(TOLL_ROAD_OPTIONS, opts.tollRoads)}</select></label>
          <label>Ferries <select id="ro-ferry" class="plan-native-select">${optHtml(FERRY_OPTIONS, opts.ferries)}</select></label>
          <label>Side of street adherence <select id="ro-side" class="plan-native-select">${optHtml(SIDE_OF_STREET_OPTIONS, opts.sideOfStreetAdherence)}</select></label>
          <label class="plan-check-row"><input type="checkbox" id="ro-borders"${opts.bordersOpen ? " checked" : ""} /> Allow intl. border crossing</label>
          <label class="plan-check-row"><input type="checkbox" id="ro-hub"${opts.hubRouting ? " checked" : ""} /> Hub routing</label>
          <label class="plan-check-row"><input type="checkbox" id="ro-sites"${opts.useSites ? " checked" : ""} /> Use sites</label>
          <label class="plan-check-row"><input type="checkbox" id="ro-highway"${opts.highwayOnly ? " checked" : ""} /> Highway only</label>
          <label class="plan-check-row"><input type="checkbox" id="ro-af"${opts.useAvoidFavors ? " checked" : ""} /> Use avoids &amp; favors</label>
          <label class="plan-check-row"><input type="checkbox" id="ro-gov-en"${opts.governorSpeedEnabled ? " checked" : ""} /> Allow governor speed
            <input type="number" id="ro-gov-mph" min="1" max="99" value="${opts.governorSpeedMph}" /> mph</label>
          <label class="plan-check-row"><input type="checkbox" id="ro-elev-en"${opts.elevationLimitEnabled ? " checked" : ""} /> Discourage elevation above
            <input type="number" id="ro-elev-ft" min="0" value="${opts.elevationLimitFt}" /> ft</label>
        </div>
      </details>
      <details class="plan-accordion" open>
        <summary>Restrictions</summary>
        <div class="plan-accordion-body plan-form-grid">
          <label>Hazmat <select id="ro-hazmat" class="plan-native-select">${optHtml(HAZMAT_OPTIONS, opts.hazmatType)}</select></label>
          <label class="plan-check-row"><input type="checkbox" id="ro-override"${opts.overrideRestrictions ? " checked" : ""} /> Override restrictions</label>
        </div>
      </details>
      <footer class="plan-modal-footer">
        <button type="button" class="plan-btn-secondary" data-ro-cancel>Cancel</button>
        <button type="button" class="plan-btn-primary" data-ro-save>Save</button>
      </footer>
    </div>
  `;

  const modal = backdrop.querySelector(".plan-modal");
  const routeNameEl = backdrop.querySelector("#ro-route-name");
  routeNameEl.value = getRouteName();

  const saveProfileCb = backdrop.querySelector("#ro-save-profile");
  const profileNameEl = backdrop.querySelector("#ro-profile-name");
  saveProfileCb.addEventListener("change", () => {
    profileNameEl.disabled = !saveProfileCb.checked;
  });

  function close() {
    backdrop.remove();
  }

  backdrop.querySelector(".plan-modal-close").addEventListener("click", close);
  backdrop.querySelector("[data-ro-cancel]").addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });

  backdrop.querySelector("[data-ro-save]").addEventListener("click", () => {
    const q = (sel) => backdrop.querySelector(sel);
    const patch = {
      saveAsCustomProfile: q("#ro-save-profile").checked,
      customProfileName: q("#ro-profile-name").value,
      vehicleType: q("#ro-vehicle-type").value,
      savedRoutingProfileId: q("#ro-saved-profile").value || "",
      totalWeightLbs: Number(q("#ro-total-weight").value),
      trailerCount: Number(q("#ro-trailer-count").value),
      maxWidthIn: Number(q("#ro-max-width").value),
      truckAxles: Number(q("#ro-truck-axles").value),
      trailerAxles: Number(q("#ro-trailer-axles").value),
      maxHeightFt: Number(q("#ro-max-h-ft").value),
      maxHeightIn: Number(q("#ro-max-h-in").value),
      maxStraightLengthFt: Number(q("#ro-msl-ft").value),
      maxStraightLengthIn: Number(q("#ro-msl-in").value),
      bumperToBumperFt: Number(q("#ro-b2b-ft").value),
      bumperToBumperIn: Number(q("#ro-b2b-in").value),
      multiTrailer: q("#ro-multi-trailer").checked,
      stateNationalNetwork: q("#ro-state-network").checked,
      routingType: q("#ro-routing-type").value,
      tollRoads: q("#ro-toll").value,
      ferries: q("#ro-ferry").value,
      sideOfStreetAdherence: q("#ro-side").value,
      bordersOpen: q("#ro-borders").checked,
      hubRouting: q("#ro-hub").checked,
      useSites: q("#ro-sites").checked,
      highwayOnly: q("#ro-highway").checked,
      useAvoidFavors: q("#ro-af").checked,
      governorSpeedEnabled: q("#ro-gov-en").checked,
      governorSpeedMph: Number(q("#ro-gov-mph").value),
      elevationLimitEnabled: q("#ro-elev-en").checked,
      elevationLimitFt: Number(q("#ro-elev-ft").value),
      hazmatType: q("#ro-hazmat").value,
      overrideRestrictions: q("#ro-override").checked,
    };
    const newName = (routeNameEl.value || "").trim();
    onSave(patch, newName);
    close();
  });

  const savedSel = backdrop.querySelector("#ro-saved-profile");
  if (savedSel) {
    savedSel.options = [
      { label: "Inline options only", value: "" },
      ...profiles.map((p) => ({ label: p.name, value: p.id })),
    ];
    savedSel.value = opts.savedRoutingProfileId || "";
  }

  root.appendChild(backdrop);
  return { close };
}

/** @param {HTMLElement} modalRoot */
export function fillSavedProfileSelect(modalRoot, profiles, currentId) {
  const sel = modalRoot?.querySelector?.("#ro-saved-profile");
  if (!sel) return;
  sel.options = [
    { label: "Inline options only", value: "" },
    ...profiles.map((p) => ({ label: p.name, value: p.id })),
  ];
  sel.value = currentId || "";
}

export function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(s) {
  return escapeHtml(s).replaceAll("'", "&#39;");
}