/**
 * Trimble API clients for PER.
 * - Trip Management uses Authorization: <apiKey> (raw key, not Bearer).
 * - Route Reporter and some other APIs use Bearer tokens from identity endpoints.
 * - Single Search reverse uses authToken query param.
 *
 * TRIMBLE_API_KEY from process.env (shell / optional .env) or a runtime override
 * set via the UI for this process lifetime. Never log the key value.
 */

const TM_BASE = "https://tripmanagement.trimblemaps.com/api";
const RR_BASE = "https://routereporterservice.trimblemaps.com";
const IDENTITY_BASE = "https://api.trimblemaps.com";
const SINGLE_SEARCH_BASE = "https://singlesearch.alk.com";
const ROUTING_API_BASE = "https://api.trimblemaps.com";
const ACCOUNT_MANAGER_BASE = "https://accounts-api.trimblemaps.com/api/v1";

/** In-memory override for this process; takes precedence over process.env. */
let runtimeApiKey = null;

export class TrimbleError extends Error {
  constructor(message, { status, body, service } = {}) {
    super(message);
    this.name = "TrimbleError";
    this.status = status ?? 502;
    this.body = body ?? null;
    this.service = service || "trimble";
  }
}

export function getApiKey() {
  return runtimeApiKey || process.env.TRIMBLE_API_KEY || null;
}

export function hasApiKey() {
  return Boolean(getApiKey());
}

/**
 * Set the API key for this process. Does not log or return the key.
 * Clears cached identity tokens so the next call uses the new key.
 */
export function setApiKey(key) {
  if (typeof key !== "string" || !key.trim()) {
    throw new TrimbleError("API key is required", { status: 400, service: "config" });
  }
  const trimmed = key.trim();
  runtimeApiKey = trimmed;
  // Keep process.env in sync so any direct env reads stay consistent this process.
  process.env.TRIMBLE_API_KEY = trimmed;
  clearTokenCaches();
  return { hasApiKey: true };
}

/** Test helper: drop the in-memory override (does not clear process.env). */
export function clearRuntimeApiKey() {
  runtimeApiKey = null;
  clearTokenCaches();
}

function clearTokenCaches() {
  rrTokenCache = { token: null, expiresAt: 0 };
  routingTokenCache = { token: null, expiresAt: 0 };
  amTokenCache = { token: null, expiresAt: 0 };
}

function requireApiKey() {
  const key = getApiKey();
  if (!key) {
    throw new TrimbleError(
      "TRIMBLE_API_KEY is not set. Set it in Settings, export it in the environment, or use an optional .env.",
      { status: 503, service: "config" }
    );
  }
  return key;
}

async function parseBody(res) {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function tmFetch(pathname, { method = "GET", query, body } = {}) {
  const key = requireApiKey();
  const url = new URL(pathname.startsWith("http") ? pathname : `${TM_BASE}${pathname}`);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v === undefined || v === null || v === "") continue;
      url.searchParams.set(k, String(v));
    }
  }
  const headers = {
    Authorization: key,
    Accept: "application/json",
  };
  let payload;
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  const res = await fetch(url, { method, headers, body: payload });
  const parsed = await parseBody(res);
  if (!res.ok) {
    const description =
      (parsed && (parsed.description || parsed.message || parsed.error)) ||
      `Trip Management ${method} ${url.pathname} failed`;
    throw new TrimbleError(String(description), {
      status: res.status,
      body: parsed,
      service: "trip-management",
    });
  }
  return parsed;
}

/** Trip Management: Plan Trip */
export function planTrip(proposedTrip) {
  return tmFetch("/trip", { method: "POST", body: proposedTrip });
}

/** Trip Management: Get Trip by alkTripId or tmsTripId */
export function getTrip(tripId) {
  return tmFetch("/trip", { query: { tripId } });
}

/** Trip Management: Get Trip by path alkTripId */
export function getTripById(alkTripId) {
  return tmFetch(`/trip/${encodeURIComponent(alkTripId)}`);
}

/** Trip Management: Company Trips */
export function listCompanyTrips({
  startDate,
  endDate,
  pageNumber = 1,
  pageSize = 50,
} = {}) {
  return tmFetch("/trips/query", {
    query: { startDate, endDate, pageNumber, pageSize },
  });
}

/** Trip Management: Delete Trip (path form — query form can 404) */
export function deleteTrip(alkTripId) {
  return tmFetch(`/trip/${encodeURIComponent(alkTripId)}`, { method: "DELETE" });
}

/** Trip Management: Modify Trip (dispatch / insert stops) — used by later steps */
export function modifyTrip(body) {
  return tmFetch("/trip/modify", { method: "PUT", body });
}

/** Trip Management: Recalculate */
export function recalculateTrip(body) {
  return tmFetch("/trip/recalculate", { method: "PUT", body });
}

/** Trip Management: Route Path (latest) */
export function getRoutePathLatest(tripId) {
  return tmFetch("/trip/routePath/latest", { query: { tripId } });
}

/** Trip Management: Update Positions (bridge will use this) */
export function updateGpsPositions(body) {
  return tmFetch("/trip/gpsposition", { method: "POST", body });
}

/** Trip Management: Get GPS Coords by alkTripId */
export function getGpsCoords(tripId) {
  return tmFetch(`/gpsCoords/${encodeURIComponent(tripId)}`);
}

/** Trip Management: Get GPS Coords by integrator tmsTripId (PER trip name) */
export function getGpsCoordsByTmsTripId(tmsTripId) {
  return tmFetch("/gpsCoords", { query: { tmsTripId } });
}

/**
 * Single Search reverse geocode.
 * Query form "lat,lon" per DESIGN §8.1.
 */
export async function reverseGeocode(lat, lon, { region = "NA", maxResults = 1 } = {}) {
  const key = requireApiKey();
  const url = new URL(`${SINGLE_SEARCH_BASE}/${region}/api/search`);
  url.searchParams.set("query", `${lat},${lon}`);
  url.searchParams.set("maxResults", String(maxResults));
  url.searchParams.set("authToken", key);
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new TrimbleError("Single Search reverse geocode failed", {
      status: res.status,
      body: parsed,
      service: "single-search",
    });
  }
  return parsed;
}

export function formatReverseLabel(location) {
  if (!location) return null;
  if (location.ShortString) return location.ShortString;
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

/* -------------------------------------------------------------------------- */
/* Route Reporter — structure for later poller/bridge (step 2)                */
/* -------------------------------------------------------------------------- */

let rrTokenCache = { token: null, expiresAt: 0 };

async function getRrToken() {
  const key = requireApiKey();
  const now = Date.now();
  if (rrTokenCache.token && rrTokenCache.expiresAt > now + 60_000) {
    return rrTokenCache.token;
  }
  // Auth lives on api.trimblemaps.com (not RR_BASE) — see RR OpenAPI auth note.
  const res = await fetch(`${IDENTITY_BASE}/identity/v2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ apiKey: key }),
  });
  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new TrimbleError("Route Reporter token request failed", {
      status: res.status,
      body: parsed,
      service: "route-reporter",
    });
  }
  const token = parsed?.access_token || parsed?.token;
  if (!token) {
    throw new TrimbleError("Route Reporter token response missing token", {
      status: 502,
      body: parsed,
      service: "route-reporter",
    });
  }
  const expiresInSec = Number(parsed?.expires_in);
  const expiresAt = Number.isFinite(expiresInSec) && expiresInSec > 0
    ? now + expiresInSec * 1000
    : parsed?.expires
      ? Date.parse(parsed.expires) || now + 50 * 60_000
      : now + 50 * 60_000;
  rrTokenCache = { token, expiresAt };
  return token;
}

async function rrFetch(pathname, { method = "GET", body } = {}) {
  const token = await getRrToken();
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/json",
  };
  let payload;
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  const res = await fetch(`${RR_BASE}${pathname}`, { method, headers, body: payload });
  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new TrimbleError(`Route Reporter ${method} ${pathname} failed`, {
      status: res.status,
      body: parsed,
      service: "route-reporter",
    });
  }
  return parsed;
}

/** RR search — callers try page 0 then fall back to 1 (KnownIssues #8 / #14). */
export function rrSearch(requestBody) {
  return rrFetch("/api/v2/search", { method: "POST", body: requestBody });
}

export function rrGpsPings(requestBody) {
  return rrFetch("/api/v2/gpspings", { method: "POST", body: requestBody });
}

export function rrGetTrip(copilotTripId) {
  const url = `/api/v1/trip?copilotTripId=${encodeURIComponent(copilotTripId)}`;
  return rrFetch(url);
}

/** RR road events — used for off-route (Left Route / Rejoined Route). */
export function rrRoadEvents(requestBody) {
  return rrFetch("/api/v2/road_events", { method: "POST", body: requestBody });
}

/* -------------------------------------------------------------------------- */
/* Identity / profiles / assets — thin helpers for Plan UI (next step)        */
/* -------------------------------------------------------------------------- */

let routingTokenCache = { token: null, expiresAt: 0 };

async function getRoutingToken() {
  const key = requireApiKey();
  const now = Date.now();
  if (routingTokenCache.token && routingTokenCache.expiresAt > now + 60_000) {
    return routingTokenCache.token;
  }
  const res = await fetch(`${ROUTING_API_BASE}/identity/v1/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ apiKey: key }),
  });
  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new TrimbleError("Routing identity token request failed", {
      status: res.status,
      body: parsed,
      service: "routing-profiles",
    });
  }
  const token = parsed?.token;
  const expires = parsed?.expires ? Date.parse(parsed.expires) : now + 50 * 60_000;
  routingTokenCache = { token, expiresAt: expires || now + 50 * 60_000 };
  return token;
}

export async function listCustomRoutingProfiles({ offset = 0, limit = 1000 } = {}) {
  const token = await getRoutingToken();
  const url = new URL(`${ROUTING_API_BASE}/routing/v1/routingprofiles/`);
  url.searchParams.set("offset", String(offset));
  url.searchParams.set("limit", String(limit));
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
  });
  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new TrimbleError("List routing profiles failed", {
      status: res.status,
      body: parsed,
      service: "routing-profiles",
    });
  }
  return parsed;
}

let amTokenCache = { token: null, expiresAt: 0 };

async function getAccountManagerToken() {
  const key = requireApiKey();
  const now = Date.now();
  if (amTokenCache.token && amTokenCache.expiresAt > now + 60_000) {
    return amTokenCache.token;
  }
  const res = await fetch(`${ACCOUNT_MANAGER_BASE}/authenticate`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ apiKey: key }),
  });
  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new TrimbleError("Account Manager authenticate failed", {
      status: res.status,
      body: parsed,
      service: "account-manager",
    });
  }
  const token = parsed?.token || parsed?.access_token || parsed?.jwt;
  if (!token) {
    throw new TrimbleError("Account Manager response missing token", {
      status: 502,
      body: parsed,
      service: "account-manager",
    });
  }
  amTokenCache = { token, expiresAt: now + 50 * 60_000 };
  return token;
}

export async function listAssets() {
  const token = await getAccountManagerToken();
  const res = await fetch(`${ACCOUNT_MANAGER_BASE}/users`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
  });
  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new TrimbleError("List assets failed", {
      status: res.status,
      body: parsed,
      service: "account-manager",
    });
  }
  return parsed;
}

export const endpoints = {
  TM_BASE,
  RR_BASE,
  IDENTITY_BASE,
  SINGLE_SEARCH_BASE,
  ROUTING_API_BASE,
  ACCOUNT_MANAGER_BASE,
};
