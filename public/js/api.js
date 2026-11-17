export async function api(path, { method = "GET", body } = {}) {
  const opts = {
    method,
    headers: { Accept: "application/json" },
  };
  if (body !== undefined) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(path, opts);
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    const err = new Error((data && (data.error || data.description)) || `HTTP ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export function connectSse(onEvent) {
  const es = new EventSource("/api/events");
  es.addEventListener("hello", (e) => onEvent("hello", JSON.parse(e.data)));
  es.addEventListener("trip", (e) => onEvent("trip", JSON.parse(e.data)));
  es.addEventListener("poll", (e) => onEvent("poll", JSON.parse(e.data)));
  es.onerror = () => onEvent("error", { message: "SSE connection error" });
  return es;
}

export const tripsApi = {
  plan: (body) => api("/api/trips/plan", { method: "POST", body }),
  get: (id) => api(`/api/trips/${encodeURIComponent(id)}`),
  local: () => api("/api/trips/local"),
  remove: (id) => api(`/api/trips/${encodeURIComponent(id)}`, { method: "DELETE" }),
  dispatch: (id, assetId) =>
    api(`/api/trips/${encodeURIComponent(id)}/dispatch`, {
      method: "POST",
      body: { assetId },
    }),
  routePath: (id) => api(`/api/trips/${encodeURIComponent(id)}/route-path`),
  recalculate: (id, body) =>
    api(`/api/trips/${encodeURIComponent(id)}/recalculate`, {
      method: "PUT",
      body: body || {},
    }),
  modify: (id, body) =>
    api(`/api/trips/${encodeURIComponent(id)}/modify`, {
      method: "PUT",
      body: body || {},
    }),
  importCandidates: () => api("/api/trips/import-candidates"),
  importTrips: (body) => api("/api/trips/import", { method: "POST", body }),
  clearPerTrips: () => api("/api/trips/clear", { method: "POST", body: { confirm: true } }),
};

export const executeApi = {
  trips: ({ refresh = false } = {}) =>
    api(`/api/execute/trips${refresh ? "?refresh=1" : ""}`),
  focus: (id) => api(`/api/execute/trips/${encodeURIComponent(id)}`),
};

export const reviewApi = {
  trips: (params = {}) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v === undefined || v === null || v === "") continue;
      q.set(k, String(v));
    }
    const qs = q.toString();
    return api(`/api/review/trips${qs ? `?${qs}` : ""}`);
  },
  route: (id, { externalTripId, force = false } = {}) => {
    const q = new URLSearchParams();
    if (externalTripId) q.set("externalTripId", externalTripId);
    if (force) q.set("force", "1");
    const qs = q.toString();
    return api(`/api/review/trips/${encodeURIComponent(id)}/route${qs ? `?${qs}` : ""}`);
  },
  routesBatch: ({ trips, force = false, mode = "full" } = {}) =>
    api("/api/review/routes", {
      method: "POST",
      body: { trips: trips || [], force, mode },
    }),
  detail: (id, { externalTripId, includeActual = false } = {}) => {
    const q = new URLSearchParams();
    if (externalTripId) q.set("externalTripId", externalTripId);
    if (includeActual) q.set("includeActual", "1");
    const qs = q.toString();
    return api(`/api/review/trips/${encodeURIComponent(id)}${qs ? `?${qs}` : ""}`);
  },
};

export const configApi = {
  get: () => api("/api/config"),
  health: () => api("/api/health"),
  settings: () => api("/api/settings"),
  saveSettings: (body) => api("/api/settings", { method: "PUT", body }),
  /** Set TRIMBLE_API_KEY for this process. Never log the key. */
  setApiKey: ({ apiKey, persistToEnv = false }) =>
    api("/api/config/api-key", {
      method: "POST",
      body: { apiKey, persistToEnv: Boolean(persistToEnv) },
    }),
  poll: () => api("/api/poll"),
  refreshNow: () => api("/api/refresh", { method: "POST" }),
  profiles: () => api("/api/profiles"),
  assets: () => api("/api/assets"),
  reverse: (lat, lon) =>
    api(`/api/reverse?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`),
};
