import { defineCustomElements } from "/vendor/modus/loader/index.js";
import { configApi, connectSse } from "./api.js";
import { mountPlan } from "./views/plan.js";
import { mountExecute } from "./views/execute.js";
import { mountReview } from "./views/review.js";

await defineCustomElements(window, {
  resourcesUrl: "/vendor/modus/modus-wc/",
});

const TAB_ROUTES = ["plan", "execute", "review"];

const state = {
  config: null,
  viewCleanup: null,
  viewApi: null,
  route: "plan",
};

function showToast(variant, title, description) {
  const host = document.getElementById("toast-host");
  const alert = document.createElement("modus-wc-alert");
  alert.variant = variant === "error" ? "error" : variant;
  alert.alertTitle = title;
  if (description) alert.alertDescription = description;
  alert.dismissible = true;
  alert.delay = 6000;
  host.appendChild(alert);
  alert.addEventListener("dismiss", () => alert.remove(), { once: true });
  setTimeout(() => alert.remove(), 6500);
}

function parseRoute() {
  const hash = (location.hash || "#/plan").replace(/^#\/?/, "");
  const [tab] = hash.split("/");
  return TAB_ROUTES.includes(tab) ? tab : "plan";
}

function setTabIndex(route) {
  const tabs = document.getElementById("main-tabs");
  const idx = Math.max(0, TAB_ROUTES.indexOf(route));
  tabs.activeTabIndex = idx;
}

async function renderRoute(route) {
  state.route = route;
  setTabIndex(route);
  const root = document.getElementById("view-root");
  if (typeof state.viewCleanup === "function") state.viewCleanup();
  else if (state.viewApi?.destroy) state.viewApi.destroy();
  state.viewCleanup = null;
  state.viewApi = null;

  if (route === "plan") {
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
  if (route === "execute") {
    state.viewCleanup = mountExecute(root);
    return;
  }
  state.viewCleanup = mountReview(root);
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
    if (`#/${route}` !== location.hash) location.hash = `#/${route}`;
  });

  window.addEventListener("hashchange", () => {
    const route = parseRoute();
    if (route !== state.route) renderRoute(route);
  });

  const units = document.getElementById("setting-units");
  units.options = [
    { label: "Miles", value: "miles" },
    { label: "Kilometers", value: "kilometers" },
  ];

  const panel = document.getElementById("settings-panel");
  document.getElementById("btn-settings").addEventListener("click", () => {
    panel.expanded = !panel.expanded;
  });

  document.getElementById("btn-save-settings").addEventListener("click", async () => {
    try {
      const refreshIntervalSec = Number(document.getElementById("setting-refresh").value) || 300;
      const defaultAssetId = document.getElementById("setting-asset").value || "Test_PRE";
      const unitsVal = document.getElementById("setting-units").value || "miles";
      const saved = await configApi.saveSettings({
        refreshIntervalSec,
        defaultAssetId,
        units: unitsVal,
      });
      state.config = {
        ...state.config,
        defaultAssetId: saved.defaultAssetId,
        refreshIntervalSec: saved.refreshIntervalSec,
      };
      showToast("success", "Settings saved", `Default asset ${saved.defaultAssetId}`);
      panel.expanded = false;
    } catch (err) {
      showToast("error", "Settings", err.message);
    }
  });
}

async function boot() {
  wireShell();

  try {
    state.config = await configApi.get();
    const keyChip = document.getElementById("key-chip");
    keyChip.label = state.config.hasApiKey ? "API key set" : "API key missing";
    if (!state.config.hasApiKey) keyChip.hasError = true;

    const settings = await configApi.settings();
    document.getElementById("setting-refresh").value = String(settings.refreshIntervalSec ?? 300);
    document.getElementById("setting-asset").value = settings.defaultAssetId || "Test_PRE";
    document.getElementById("setting-units").value = settings.units || "miles";
    state.config.defaultAssetId = settings.defaultAssetId || "Test_PRE";
    state.config.refreshIntervalSec = settings.refreshIntervalSec;
  } catch (err) {
    showToast("error", "Config", err.message);
    state.config = { hasApiKey: false, mapsApiKey: null, defaultAssetId: "Test_PRE" };
  }

  connectSse((type, data) => {
    const chip = document.getElementById("refresh-chip");
    if (type === "hello") {
      chip.label = "SSE connected · poller next";
    } else if (type === "trip") {
      chip.label = `Trip event · ${data.action || "update"}`;
      state.viewApi?.onTripEvent?.(data);
    } else if (type === "error") {
      chip.label = "SSE disconnected";
      chip.hasError = true;
    }
  });

  if (!location.hash) location.hash = "#/plan";
  await renderRoute(parseRoute());
}

boot().catch((err) => {
  console.error(err);
  showToast("error", "Startup failed", err.message);
});
