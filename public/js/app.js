import { defineCustomElements } from "/vendor/modus/loader/index.js";
import { configApi, connectSse } from "./api.js";
import { MAP_STYLE_OPTIONS, DEFAULT_MAP_STYLE_ID } from "./map.js";

const GPS_PING_SOURCE_OPTIONS = [
  { label: "CoPilot", value: "copilot" },
  { label: "Samsara", value: "samsara" },
  { label: "Platform Science", value: "platform_science" },
  { label: "Geotab", value: "geotab" },
];

function getGpsPingSourceFromUi() {
  const gpsPingSourceSelect = document.getElementById("setting-gps-ping-source");
  return gpsPingSourceSelect?.value || state?.config?.gpsPingSource || "copilot";
}

function syncEldApiKeyFieldVisibility() {
  const eldKeyWrap = document.getElementById("settings-eld-key-wrap");
  const eldApiKeyInput = document.getElementById("setting-eld-api-key");
  if (!eldKeyWrap || !eldApiKeyInput) return;
  const source = getGpsPingSourceFromUi();
  const needsKey = source !== "copilot";
  eldKeyWrap.hidden = !needsKey;
  const label =
    GPS_PING_SOURCE_OPTIONS.find((o) => o.value === source)?.label || "ELD";
  eldApiKeyInput.label = `${label} API key`;
}
import { mountPlan } from "./views/plan.js";
import { mountExecute } from "./views/execute.js";
import { mountReview } from "./views/review.js";
import { mountAssets } from "./views/assets.js";

await defineCustomElements(window, {
  resourcesUrl: "/vendor/modus/modus-wc/",
});

const TAB_ROUTES = ["plan", "execute", "review"];
const ALL_ROUTES = [...TAB_ROUTES, "assets"];

const state = {
  config: null,
  pollHealth: null,
  viewCleanup: null,
  viewApi: null,
  route: "plan",
};

function showToast(variant, title, description) {
  // Info toasts are too distracting during normal map work; use warnings/errors for real issues.
  if (variant === "info") return;
  const host = document.getElementById("toast-host");
  const alert = document.createElement("modus-wc-alert");
  alert.variant = variant === "error" ? "error" : variant;
  alert.alertTitle = title;
  if (description) alert.alertDescription = description;
  alert.dismissible = true;
  alert.customClass = "per-toast";
  const isSuccess = variant === "success";
  if (isSuccess) {
    alert.disableIcon = true;
    alert.customClass = "per-toast per-toast--success";
  }
  alert.delay = isSuccess ? 3200 : 5000;
  host.appendChild(alert);
  alert.addEventListener("dismiss", () => alert.remove(), { once: true });
  setTimeout(() => alert.remove(), isSuccess ? 3600 : 5500);
}

function parseRoute() {
  const hash = (location.hash || "#/plan").replace(/^#\/?/, "");
  const parts = hash.split("/").filter(Boolean);
  const tab = ALL_ROUTES.includes(parts[0]) ? parts[0] : "plan";
  const tripId = tab === "execute" && parts[1] ? decodeURIComponent(parts[1]) : null;
  return { tab, tripId };
}

function setTabIndex(route) {
  const tabs = document.getElementById("main-tabs");
  if (!TAB_ROUTES.includes(route)) return;
  const idx = Math.max(0, TAB_ROUTES.indexOf(route));
  tabs.activeTabIndex = idx;
}

function setAssetsNavActive(active) {
  const btn = document.getElementById("btn-assets");
  if (!btn) return;
  btn.classList.toggle("is-active", active);
  btn.setAttribute("aria-current", active ? "page" : "false");
}

function formatChipTime(iso) {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatPollChip(health, _summary) {
  if (!health) return "last refresh …";
  if (health.inFlight) return "refreshing…";
  if (health.lastError) return `poll error · ${health.lastError.slice(0, 48)}`;
  const last = health.lastFinishedAt ? formatChipTime(health.lastFinishedAt) : "—";
  return `last refresh ${last}`;
}

function applyPollHealth(health, summary) {
  const caption = document.getElementById("settings-last-refresh");
  if (caption) {
    caption.textContent = formatPollChip(health, summary);
    caption.classList.toggle("is-error", Boolean(health?.lastError));
  }
  if (health?.refreshIntervalSec != null) {
    state.config = { ...state.config, refreshIntervalSec: health.refreshIntervalSec };
  }
}

/** Missing-key signal on Settings (no duplicate key chip). Never prints the key. */
function applyApiKeyState(hasApiKey) {
  const settingsBtn = document.getElementById("btn-settings");
  if (!settingsBtn) return;
  settingsBtn.color = "tertiary";
  settingsBtn.classList.toggle("header-settings--needs-key", !hasApiKey);
  settingsBtn.title = hasApiKey
    ? "Open settings"
    : "API key missing — open Settings to enter a key";
}

async function renderRoute({ tab, tripId }) {
  const sameExecute =
    tab === "execute" && state.route === "execute" && state.viewApi?.setTripId;
  if (sameExecute) {
    state.viewApi.setTripId(tripId);
    return;
  }

  state.route = tab;
  setTabIndex(tab);
  setAssetsNavActive(tab === "assets");
  const root = document.getElementById("view-root");
  if (typeof state.viewCleanup === "function") state.viewCleanup();
  else if (state.viewApi?.destroy) state.viewApi.destroy();
  state.viewCleanup = null;
  state.viewApi = null;

  if (tab === "plan") {
    state.viewApi = mountPlan(root, {
      showToast,
      getConfig: () => state.config,
    });
    state.viewCleanup = () => state.viewApi?.destroy();
    try {
      await state.viewApi.ready;
    } catch (err) {
      showToast("error", "Plan view", err.message);
    }
    return;
  }
  if (tab === "execute") {
    state.viewApi = mountExecute(root, {
      showToast,
      getConfig: () => state.config,
      tripId,
    });
    state.viewCleanup = () => state.viewApi?.destroy();
    try {
      await state.viewApi.ready;
    } catch (err) {
      showToast("error", "Execute view", err.message);
    }
    return;
  }
  if (tab === "assets") {
    state.viewApi = mountAssets(root, {
      showToast,
      getConfig: () => state.config,
    });
    state.viewCleanup = () => state.viewApi?.destroy();
    try {
      await state.viewApi.ready;
    } catch (err) {
      showToast("error", "Assets view", err.message);
    }
    return;
  }
  state.viewApi = mountReview(root, {
    showToast,
    getConfig: () => state.config,
  });
  state.viewCleanup = () => state.viewApi?.destroy();
  try {
    await state.viewApi.ready;
  } catch (err) {
    showToast("error", "Review view", err.message);
  }
}

function wireShell() {
  const tabs = document.getElementById("main-tabs");
  tabs.tabs = [
    { label: "Plan", icon: "map" },
    { label: "Execute", icon: "truck" },
    { label: "Review", icon: "list" },
  ];
  tabs.addEventListener("tabChange", (e) => {
    const idx = e.detail?.newTab ?? 0;
    const route = TAB_ROUTES[idx] || "plan";
    const target = `#/${route}`;
    if (!location.hash.startsWith(target)) location.hash = target;
  });

  window.addEventListener("hashchange", () => {
    const next = parseRoute();
    if (next.tab !== state.route) {
      renderRoute(next);
      return;
    }
    if (next.tab === "execute" && state.viewApi?.setTripId) {
      state.viewApi.setTripId(next.tripId);
    }
  });

  const units = document.getElementById("setting-units");
  units.options = [
    { label: "Miles", value: "miles" },
    { label: "Kilometers", value: "kilometers" },
  ];

  const mapStyleSelect = document.getElementById("setting-map-style");
  mapStyleSelect.options = MAP_STYLE_OPTIONS.map(({ id, label }) => ({
    label,
    value: id,
  }));

  const gpsPingSourceSelect = document.getElementById("setting-gps-ping-source");
  gpsPingSourceSelect.options = GPS_PING_SOURCE_OPTIONS;

  const eldApiKeyInput = document.getElementById("setting-eld-api-key");

  gpsPingSourceSelect.addEventListener("inputChange", syncEldApiKeyFieldVisibility);
  gpsPingSourceSelect.addEventListener("inputBlur", syncEldApiKeyFieldVisibility);

  const banner = document.getElementById("settings-banner");
  const shell = document.getElementById("app");
  const settingsBtn = document.getElementById("btn-settings");
  const assetsBtn = document.getElementById("btn-assets");
  const apiKeyInput = document.getElementById("setting-api-key");
  const persistEnv = document.getElementById("setting-persist-env");

  const settingsLabel = document.getElementById("btn-settings-label");

  function setSettingsOpen(open, { focusKey = false } = {}) {
    banner.hidden = !open;
    shell.classList.toggle("settings-open", open);
    settingsBtn.setAttribute("button-aria-label", open ? "Close settings" : "Open settings");
    // Update the slotted label node — avoid host textContent, which can drop
    // the filled button chrome / leave Settings looking like plain text.
    if (settingsLabel) {
      settingsLabel.textContent = open ? "Close settings" : "Settings";
    }
    if (open) {
      syncEldApiKeyFieldVisibility();
      if (focusKey) {
        requestAnimationFrame(() => {
          try {
            apiKeyInput.focus?.();
          } catch {
            /* ignore */
          }
        });
      }
    }
  }

  settingsBtn.addEventListener("click", () => {
    const opening = banner.hidden;
    setSettingsOpen(opening, { focusKey: opening && !state.config?.hasApiKey });
  });

  assetsBtn.addEventListener("click", () => {
    if (location.hash !== "#/assets") location.hash = "#/assets";
    else renderRoute({ tab: "assets", tripId: null });
  });

  document.getElementById("btn-refresh-now").addEventListener("click", async () => {
    const btn = document.getElementById("btn-refresh-now");
    btn.disabled = true;
    applyPollHealth({ ...(state.pollHealth || {}), inFlight: true });
    try {
      const result = await configApi.refreshNow();
      state.pollHealth = result.health || result;
      applyPollHealth(state.pollHealth, result.summary);
      if (result.ok === false) {
        showToast("error", "Refresh failed", result.error || "Poll error");
      }
      state.viewApi?.onPoll?.(result);
    } catch (err) {
      showToast("error", "Refresh", err.message);
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("btn-save-settings").addEventListener("click", async () => {
    try {
      const refreshIntervalSec = Number(document.getElementById("setting-refresh").value) || 300;
      const defaultAssetId = document.getElementById("setting-asset").value || "Test_PRE";
      const unitsVal = document.getElementById("setting-units").value || "miles";
      const mapStyleVal =
        document.getElementById("setting-map-style").value || DEFAULT_MAP_STYLE_ID;
      const gpsPingSourceVal = getGpsPingSourceFromUi();
      const eldKeyVal = (eldApiKeyInput.value || "").trim();
      const keyVal = (apiKeyInput.value || "").trim();
      const wantPersist = persistEnv.value === true;

      let keyNote = "";
      if (keyVal) {
        const keyResult = await configApi.setApiKey({
          apiKey: keyVal,
          persistToEnv: wantPersist,
        });
        state.config = {
          ...state.config,
          hasApiKey: true,
          mapsApiKey: keyResult.mapsApiKey || state.config?.mapsApiKey,
        };
        applyApiKeyState(true);
        apiKeyInput.value = "";
        persistEnv.value = false;
        keyNote = keyResult.persisted ? " · API key saved to .env" : " · API key set (runtime)";
        // Never log keyVal / mapsApiKey.
      }

      const settingsPayload = {
        refreshIntervalSec,
        defaultAssetId,
        units: unitsVal,
        mapStyle: mapStyleVal,
        gpsPingSource: gpsPingSourceVal,
      };
      if (eldKeyVal && gpsPingSourceVal !== "copilot") {
        settingsPayload.eldApiKeys = { [gpsPingSourceVal]: eldKeyVal };
      }
      const saved = await configApi.saveSettings(settingsPayload);
      state.config = {
        ...state.config,
        defaultAssetId: saved.defaultAssetId,
        refreshIntervalSec: saved.refreshIntervalSec,
        mapStyle: saved.mapStyle || mapStyleVal,
        units: saved.units || unitsVal,
        gpsPingSource: saved.gpsPingSource || gpsPingSourceVal,
      };
      if (eldKeyVal) {
        eldApiKeyInput.value = "";
      }
      if (saved.poll) {
        state.pollHealth = saved.poll;
        applyPollHealth(saved.poll);
      }
      window.dispatchEvent(
        new CustomEvent("per:map-style-changed", {
          detail: { mapStyle: state.config.mapStyle },
        })
      );

      showToast(
        "success",
        "Settings saved",
        `Interval ${saved.refreshIntervalSec}s · asset ${saved.defaultAssetId}${keyNote}`
      );
      setSettingsOpen(false);
    } catch (err) {
      // Do not include submitted key material in toasts.
      showToast("error", "Settings", err.message);
    }
  });
}

async function boot() {
  wireShell();
  state.pollHealth = null;

  try {
    state.config = await configApi.get();
    applyApiKeyState(Boolean(state.config.hasApiKey));
    if (!state.config.hasApiKey) {
      showToast("warning", "API key missing", "Open Settings to enter a Trimble API key.");
    }

    const settings = await configApi.settings();
    document.getElementById("setting-refresh").value = String(settings.refreshIntervalSec ?? 300);
    document.getElementById("setting-asset").value = settings.defaultAssetId || "Test_PRE";
    document.getElementById("setting-units").value = settings.units || "miles";
    document.getElementById("setting-map-style").value =
      settings.mapStyle || DEFAULT_MAP_STYLE_ID;
    const gpsPingSource = settings.gpsPingSource || "copilot";
    document.getElementById("setting-gps-ping-source").value = gpsPingSource;
    state.config = {
      ...state.config,
      defaultAssetId: settings.defaultAssetId || "Test_PRE",
      refreshIntervalSec: settings.refreshIntervalSec,
      units: settings.units || "miles",
      mapStyle: settings.mapStyle || DEFAULT_MAP_STYLE_ID,
      gpsPingSource,
    };
    requestAnimationFrame(() => syncEldApiKeyFieldVisibility());
    setTimeout(() => syncEldApiKeyFieldVisibility(), 50);

    if (state.config.poll) {
      state.pollHealth = state.config.poll;
      applyPollHealth(state.pollHealth, state.pollHealth.lastSummary);
    } else {
      const poll = await configApi.poll();
      state.pollHealth = poll.health;
      applyPollHealth(state.pollHealth, state.pollHealth?.lastSummary);
    }
  } catch (err) {
    showToast("error", "Config", err.message);
    state.config = { hasApiKey: false, mapsApiKey: null, defaultAssetId: "Test_PRE" };
    applyApiKeyState(false);
  }

  connectSse((type, data) => {
    if (type === "hello") {
      if (data.health) {
        state.pollHealth = data.health;
        applyPollHealth(data.health, data.health.lastSummary);
      }
    } else if (type === "poll") {
      state.pollHealth = data.health || state.pollHealth;
      applyPollHealth(state.pollHealth, data.summary);
      state.viewApi?.onPoll?.(data);
    } else if (type === "trip") {
      state.viewApi?.onTripEvent?.(data);
    } else if (type === "error") {
      const caption = document.getElementById("settings-last-refresh");
      if (caption) {
        caption.textContent = "sse disconnected";
        caption.classList.add("is-error");
      }
    }
  });

  if (!location.hash) location.hash = "#/plan";
  await renderRoute(parseRoute());
}

boot().catch((err) => {
  console.error(err);
  showToast("error", "Startup failed", err.message);
});
