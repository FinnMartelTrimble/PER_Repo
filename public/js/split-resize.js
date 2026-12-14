/**
 * Draggable split between map (grid row 1) and drawer/table (row 2) on Plan / Execute / Review.
 * Drag the handle down to give the map more room.
 */

const STORAGE_PREFIX = "per-split-drawer:";

function readStoredPx(storageKey, fallbackPx) {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${storageKey}`);
    const n = Number(raw);
    if (Number.isFinite(n) && n > 0) return n;
  } catch {
    /* ignore */
  }
  return fallbackPx;
}

function storePx(storageKey, px) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${storageKey}`, String(Math.round(px)));
  } catch {
    /* ignore */
  }
}

function clampDrawerPx(container, drawerPx, { minDrawerPx, minMapPx, minSidePx = 0 }) {
  const maxH = container.getBoundingClientRect().height;
  let chrome = 0;
  let mainMinPx = minMapPx + minSidePx;
  if (
    container.classList.contains("plan-view") ||
    container.classList.contains("execute-view")
  ) {
    const cs = getComputedStyle(container);
    chrome =
      (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    /* Row 1 is shared by the side column and map — not additive mins. */
    if (container.classList.contains("execute-view") && !container.classList.contains("execute-view--focus")) {
      mainMinPx = minMapPx;
    } else {
      mainMinPx = Math.max(minMapPx, minSidePx);
    }
  }
  const cap = Math.max(minDrawerPx, maxH - chrome - mainMinPx);
  return Math.min(Math.max(drawerPx, minDrawerPx), cap);
}

function applyDrawerHeight(viewEl, drawerPx, { drawerEl }) {
  const px = `${Math.round(drawerPx)}px`;
  if (viewEl.classList.contains("plan-view")) {
    viewEl.style.setProperty("--per-plan-drawer-h", px);
    if (drawerEl) {
      drawerEl.style.height = "";
      drawerEl.style.maxHeight = "";
    }
    return;
  }
  if (viewEl.classList.contains("execute-view")) {
    viewEl.style.setProperty("--per-execute-drawer-h", px);
    if (drawerEl) {
      drawerEl.style.height = "";
      drawerEl.style.maxHeight = "";
    }
    return;
  }
  if (drawerEl) {
    drawerEl.style.height = px;
    drawerEl.style.maxHeight = px;
  } else {
    viewEl.style.gridTemplateRows = `1fr ${px}`;
  }
}

export const MAP_SPLIT_HANDLE_HTML = `<div
  class="per-map-split-handle"
  data-per-split-handle
  role="separator"
  aria-orientation="horizontal"
  aria-label="Drag to resize map"
  tabindex="0"
></div>`;

/**
 * @param {HTMLElement} viewEl Root grid (`.plan-view` | `.execute-view` | `.review-view`)
 * @param {{
 *   storageKey: string,
 *   defaultDrawerPx?: number,
 *   minDrawerPx?: number,
 *   minMapPx?: number,
 *   minSidePx?: number,
 *   drawerEl?: HTMLElement,
 *   onLayout?: () => void,
 * }} opts
 */
export function mountMapDrawerSplit(viewEl, opts) {
  const handle = viewEl.querySelector("[data-per-split-handle]");
  const drawerEl = opts.drawerEl ?? null;
  if (!viewEl || !handle) return () => {};

  const minDrawerPx = opts.minDrawerPx ?? 140;
  const minMapPx = opts.minMapPx ?? 200;
  const minSidePx = opts.minSidePx ?? 0;
  const defaultDrawerPx = opts.defaultDrawerPx ?? 288;
  let drawerPx = readStoredPx(opts.storageKey, defaultDrawerPx);

  function apply() {
    if (viewEl.classList.contains("is-table-fullscreen")) {
      if (drawerEl) {
        drawerEl.style.height = "";
        drawerEl.style.maxHeight = "";
      }
      opts.onLayout?.();
      return;
    }
    drawerPx = clampDrawerPx(viewEl, drawerPx, { minDrawerPx, minMapPx, minSidePx });
    applyDrawerHeight(viewEl, drawerPx, { drawerEl });
    storePx(opts.storageKey, drawerPx);
    opts.onLayout?.();
  }

  apply();

  const ro = new ResizeObserver(() => {
    apply();
  });
  ro.observe(viewEl);

  let dragging = false;
  let startY = 0;
  let startDrawer = 0;

  const onMove = (ev) => {
    if (!dragging) return;
    const dy = ev.clientY - startY;
    drawerPx = startDrawer - dy;
    apply();
  };

  const endDrag = (ev) => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove("is-dragging");
    handle.releasePointerCapture(ev.pointerId);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", endDrag);
    window.removeEventListener("pointercancel", endDrag);
  };

  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    dragging = true;
    startY = e.clientY;
    startDrawer = drawerPx;
    handle.classList.add("is-dragging");
    handle.setPointerCapture(e.pointerId);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
  });

  handle.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 40 : 16;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      drawerPx += step;
      apply();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      drawerPx -= step;
      apply();
    }
  });

  const teardown = () => {
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", endDrag);
    window.removeEventListener("pointercancel", endDrag);
  };
  teardown.applyLayout = apply;
  return teardown;
}

export function resizeMapIfReady(map) {
  if (map && typeof map.resize === "function") {
    try {
      map.resize();
    } catch {
      /* ignore */
    }
  }
}

/** After layout or first paint, Trimble/Mapbox can letterbox with a black band until resize runs. */
export function scheduleMapResize(map) {
  if (!map) return;
  resizeMapIfReady(map);
  requestAnimationFrame(() => {
    resizeMapIfReady(map);
    requestAnimationFrame(() => resizeMapIfReady(map));
  });
}

/** Trimble Map can letterbox until the host has a stable non-zero layout. */
export function waitForMapHostLayout(host, { minPx = 240 } = {}) {
  return new Promise((resolve) => {
    if (!host) {
      resolve();
      return;
    }
    let attempts = 0;
    const done = () => resolve();
    const check = () => {
      attempts += 1;
      const h = host.clientHeight;
      const viewH = host.closest(".plan-view, .execute-view, .review-view")?.clientHeight ?? 0;
      if (h >= minPx && viewH >= minPx) return done();
      if (attempts >= 30) return done();
      requestAnimationFrame(check);
    };
    check();
  });
}

export function observeMapContainerResize(container, map) {
  if (!container || !map || typeof ResizeObserver === "undefined") {
    return () => {};
  }
  const ro = new ResizeObserver(() => scheduleMapResize(map));
  ro.observe(container);
  return () => ro.disconnect();
}