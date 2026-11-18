# PER (Plan, Execute, Review): design

Status: Review UI shipped (build order §12 step 4). Plan UI is steps 0–1; poller / RR→TM bridge is step 2; Execute is
step 3. A first Plan build was made and then deleted so the design could be revisited; what it taught us is recorded in
section 14. Section 15 records the server foundation; section 16 the Plan UI; section 17 the poller/bridge; section 18
the Execute UI; section 19 the Review UI.

## 1. Purpose and audience

A demo for internal review at Trimble. It shows one login and one UI covering the three phases of a route, built only by
orchestrating APIs that already exist. It must look and feel like a finished product so a viewer can picture it as a
customer. The visual standard is Trimble Modus Web Components 2.0.

Out of scope: a custom navigation app (stock CoPilot is used), commercial and licensing questions, authentication beyond
a single API key, multi-user accounts, hosting. Everything runs locally at no cost.

## 2. Decisions already made

| # | Decision |
|---|----------|
| D1 | Stock CoPilot runs the trip. There is no device-side code and no NNSDK callbacks. |
| D2 | Route Reporter (RR) is the single source of truth for trip status. Stop-level status from Trip Management (TM) is a later addition. |
| D3 | Execute live breadcrumbs come from TM `GET /gpsCoords` (CoPilot posts positions to TM). RR `POST /api/v2/gpspings` remains for Review history and optional bridge/backfill. |
| D4 | When CoPilot does not post to TM, PER may still forward new RR pings into TM `POST /trip/gpsposition`. ETA and planned route visuals come from TM; Execute actual path reads TM Get GPS Coords. |
| D5 | The two systems are joined on `TM trip name == RR externalTripId`. |
| D6 | RR is polled every 5 minutes by default. The interval is a setting, and there is a Refresh now button. RR's polling cost is still unknown. |
| D7 | Local Node server plus plain HTML and JavaScript front end. `TRIMBLE_API_KEY` from `process.env` (shell / cloud secrets), optional `.env` via dotenv if present, or a runtime value entered in Settings (process lifetime by default; optional “Save to .env”). Never required at startup — missing key yields 503s until set. Never log the key. |
| D8 | Last write wins. Every change PER makes is written to a change log. |
| D9 | Order of work: Plan, then Execute, then Review. |
| D10 | A GPS simulator, owned by the user, pushes fake pings to RR. PER ships no simulator. |
| D11 | The clear trips button deletes a trip from TM and from the UI. It may only delete trips PER created (`tmsTripId` starts with `PER-`). |
| D12 | Stop search uses the Single Search map add-on in the browser. |
| D13 | Plan offers custom routing profiles only. Trimble default profiles are not pulled down (Known Issues #9). |
| D14 | The default asset for dispatch is `Test_PRE`. The user loads the test data. |
| D15 | On CoPilot dispatch, PER silently drops the planned Origin stop. CoPilot uses device GPS as the trip start; dispatching Origin would yield GPS → Origin → Destination. Plan UI still uses Origin for preview/routing; only the Modify payload for dispatch omits it (destination and any real intermediate stops remain). |

## 3. Systems and responsibilities

| System | Used for | Direction |
|--------|----------|-----------|
| TM Plan Trip, Modify, Recalculate | Create routes, insert stops, traffic-aware recalculation | PER writes |
| TM Get Trip, Route Path, Get GPS Coords | Planned route geometry, stops, ETA per stop, live breadcrumb (Execute) | PER reads |
| TM Update Positions | Receive pings forwarded by PER (the bridge) | PER writes |
| TM Company Trips | Discover trips created elsewhere (URL launch flow) | PER reads |
| TM Delete Trip | Clear trips button (PER-created only) | PER writes |
| RR Search, Get Trip | Status, distances, OOR miles, vehicle, times | PER reads |
| RR GPS Pings | Historical breadcrumb (Review); optional bridge source when TM has no coords | PER reads |
| RR Road Events, Safety Events, Stops | Off-route flag, event list, stop detail | PER reads |
| Single Search (map add-on) | Place search in Plan and in the Execute stop insert | Browser reads |
| Custom Routing Profiles, Account Manager (assets) | Plan options and asset picker | PER reads |
| Maps JS SDK 4.x and add-ons | All map rendering and the search add-on (CDN, as in the demo app) | Browser |

## 4. Architecture

```
 CoPilot (stock) ──> Route Reporter <── GPS simulator
                          │  ▲
              poll (5 min)  │  │ status, OOR, pings
                          ▼  │
   Browser  <── SSE ──  PER server (localhost:3000)  ──>  Trip Management
   (Modus UI,           │  poller · bridge · store          Plan / Modify / Recalc
    Maps SDK)           │  rate limiter · API proxy         Update Positions (ETA)
                        └─ data/per.json (change log, per-trip settings, cursors)
```

The browser talks to Trimble only for map tiles and the Single Search add-on, both of which use the maps key. The server
proxies everything else, keeps the change log, and is the only component that polls.

## 5. Data model

PER stores very little. TM and RR own the data; PER stores only what neither does.

`data/per.json`
- `settings`: `refreshIntervalSec` (default 300), `units`, `mapStyle` (default `TRANSPORTATION`; `TRANSPORTATION_DARK`, `DATALIGHT`, `DATADARK`), defaults for Plan.
- `trips[alkTripId]`: `tmsTripId`, `name`, `assetId`, `createdAt`, `perCreated`.
- `cursors[alkTripId]`: `lastForwardedPingNumber`, `lastForwardedAt`, `lastRrCopilotTripId`.
- `changelog[]`: `{at, tripId, action, source, detail}`. Capped at 5000 rows.

Joined trip view model (what the UI receives):

```
{ id, name,                       // TM alkTripId and TM name (also the RR externalTripId)
  assetId,                        // TM tspDriverId
  origin, destination, stops[],   // TM
  status,                         // RR status, or "Awaiting CoPilot" when no RR trip matches
  offRoute,                       // derived from RR road events
  oorMiles,                       // RR oorDistance
  eta, remainingMinutes,          // TM, next open stop and destination
  plannedPath, actualPath,        // TM route path, TM GPS coords (Execute focus)
  lastPingAt, stale }             // TM Get GPS Coords only; stale when lastPingAt is older than 3 refresh intervals
```

Join rule: `tm.name === rr.externalTripID`. If several RR trips share an externalTripId (RR allows this), take the one
with the latest `startTime` as current and list the others as modified or child trips.

## 6. Status model

RR status values: `Planned`, `InProgress`, `Completed`, `Canceled`, `Modified`.

- When an RR trip matches, show its status. This is the single source of truth.
- When no RR trip matches yet, show "Awaiting CoPilot". This is not a TM status. It means PER has not seen the trip in
  RR.
- Off route: true when the latest RR road event for the trip is "Left Route" with no later "Rejoined Route".
- No signal: when the newest ping is more than three refresh intervals old while the status is `InProgress`.
- No manual status override. RR's API is read-only, and TM status is not displayed (D2). A dispatcher's actions are
  limited to plan, dispatch, modify stops, recalculate and clear, and all of them go to the change log.

## 7. Server design

Shipped (steps 0–3): `server/trimble.js` (TM + RR + Single Search + identity helpers), `server/store.js` (`data/per.json`),
`server/limiter.js`, `server/join.js`, `server/bridge.js`, `server/poller.js`, `server/index.js` (Plan + Execute proxies +
poller routes + SSE, static `public/` plus `/vendor/modus/` for Modus WC 2.0).

1. `server/limiter.js` — token bucket per RR endpoint: `gpspings` 1/s, `search` 100/min, `trip` / `road_events` 5/s.
2. `server/join.js` — join on `TM name === RR externalTripId`, RR status (or "Awaiting CoPilot"), off-route / stale,
   ping → TM location conversion (offset, compass, decimals).
3. `server/bridge.js` — for InProgress trips: fetch RR pings, cursor filter, `POST /trip/gpsposition`, advance cursor
   only after accept; log region rejections and continue.
4. `server/poller.js` — timer (default 300s) + `POST /api/refresh`; company+local TM universe, RR search, join, bridge,
   SSE `poll` event with health + joined trips; caches last joined list for Execute. On-demand refresh is **queued**
   behind any in-flight poll (never a deferred no-op with a stale cache — Known Issues #17).
5. Execute routes: joined trip list/focus, modify (insert stop + optional recalculate), Company Trips import, bulk clear
   (PER-created only).
6. Review routes: RR search (32-day windows), overview batch (`POST /api/review/routes` `mode: "lines"`) for local planned
   only; focus loads TM GPS → RR `gpspings` (1/s), in-memory route cache, road events for detail.

Bridge details that matter:
- RR ping `Timestamp` is local time with a separate `utcOffset` (for example `-0400`). Combine them into ISO-8601 with
  offset before sending TM `deviceDT`.
- RR `Direction` is a compass string (`NE`). TM `heading` is an integer. Convert to degrees or omit it.
- TM requires lat and lon strings with at least 4 and ideally 6 decimals.
- TM rejects pings outside the region set at planning time. Log the rejection and keep going.
- RR speed units are not documented. Pass it through and check against the simulator.
- RR `/api/v2/search` paging has flipped on this account: **page 0 returns trips**; page 1 may be empty. Review and the
  poller both try page 0 first, then fall back to 1 on soft-error (Known Issues #8 / #14). Check `gpspings` the same way.
- RR search accepts at most a 32-day range. Longer Review ranges are split into 32-day requests.

Polling cost (D6): default 300 seconds, one search plus one `gpspings` call per in-progress trip. `gpspings` has no "since"
parameter, so each call returns the whole trip. Cache by trip and only forward the difference. The cost is configurable and
the number is pending from the RR product manager.

Demo note: at 300 seconds, live updates look slow. The Refresh now control and the setting exist so you can tighten it
while presenting.

## 8. Front end design

Plain HTML and ES modules, no bundler. Modus Web Components 2.0 (`@trimble-oss/moduswebcomponents`) is installed with npm
and served by the local server. The Maps SDK and its add-ons (Single Search, plus any others we need) load from the
Trimble CDN as in the demo app. Component details are checked against the updated Modus package before use. Route
modifiers are not used.

Shell: top navigation with Plan, Execute and Review tabs, a refresh status chip (**last refresh** time only; poller still
tracks next run / forwarded / limiter queue server-side), a **Refresh now** button, an **Assets** header control
(`#/assets`), and a settings bottom banner
(interval / default asset / units / map style / API key; Save reschedules the poller). Settings toggles the banner — there is no
separate API key chip; a missing key shows on the Settings button (danger) and a toast. Hash routes: `#/plan`,
`#/execute`, `#/review`, `#/execute/<tripId>`, `#/assets`.

Folders:

```
public/
  index.html
  css/app.css          layout + `--per-*` aliases to Modus WC semantic tokens (`light-dark` / OS `prefers-color-scheme`; do not force light-only). Remaps filled secondary (Modern yellow) → light primary blue + white / dark Classic gray-6 + white via `--modus-wc-color-secondary*` and DaisyUI `--s`/`--sc`.
  js/app.js            shell and router
  js/api.js            fetch wrapper and SSE client
  js/map.js            shared map helpers (routes, markers, breadcrumb); `ROUTE_PALETTE` / `routeColorForId` for planned lines; `ACTUAL_TRACK_COLOR` for GPS breadcrumb (no yellow-orange-amber — poor contrast on Trimble highway symbology)
  js/assets-metrics.js pure join helpers for the Assets table
  js/views/plan.js
  js/views/execute.js
  js/views/review.js
  js/views/assets.js
```

### 8.1 Plan (built first)

- Full-height map with a left panel. The panel opens with a fresh route and the options.
- Options: trip name (becomes the join key, defaults to a readable ID), planned start, custom routing profile (or the
  account default when none is picked), OOC threshold.
- Stops: search with the Single Search add-on, or click the map to add one (reverse geocoded for the label).
  Labels keep everything Single Search returns: place name, street, city, state, country, county and ZIP, for example
  `Trimble Inc, 10368 Westmoor Drive, Westminster, CO, US, Jefferson 80021`.
- Search box (add-on behavior, from the SDK docs): `TrimbleMapsControl.SingleSearch` is a control added to the map with
  `map.addControl(ctrl, "top-left")`, so the search box sits on the map, not in the stop list panel. Options in use:
  `searchOption.region` (required, `NA`), `locationRelevance: "mapCenter"`, `hideResults: true`, `doneTypingInterval`
  and `minSearchTextLength` (defaults 700 ms and 3), `searchOption.maxResults`. The `locationselected` event delivers
  `evt.location`. PER adds the pin and stop itself, then calls `removeMarker()` so the control's own marker and popup
  do not duplicate it (`markerConfig.exclusive`, `popupConfig.show` can also be tuned).
- The add-on only does forward search. Map-click labels need a reverse geocode (Single Search REST with the query
  `"lat,lon"`), so the server keeps one small `reverse` route. Drag to reorder, remove, set dwell time. The first
  stop is the origin and the last is the destination.
- Plan route: calls TM Plan Trip and draws the TM route path. A summary shows distance, duration, cost, tolls, and an ETA
  per stop. When a planned trip is focused (including immediately after Plan), a glass distance/duration bubble is pinned to the route polyline midpoint.
- Route shaping (after Plan, or when selecting a planned trip that has a path): drag the drawn polyline or its midpoint
  handles to insert a TM `Waypoint` via; drag an existing via marker to move it. Each gesture calls
  `PUT /api/trips/:id/modify` (insert or full `stops[]`) with `recalculate: true`, then redraws `routePath`. Loading and
  error toasts; map-click add-stop is suppressed during a drag. Changelog entries follow D8.
- Two actions: Plan (keeps it in the planned trips drawer) and Dispatch (asks for an asset ID, default `Test_PRE`).
- Planned trips drawer: table of planned trips. Click a row to load its path and enable shaping. Each row can enter an
  asset ID and dispatch at any time, recalculate for traffic, or be cleared.
- Dispatch: TM Modify Trip with `tspDriverId` and stops that omit the planned Origin (D15). CoPilot receives it through the existing TM connection and starts from device GPS.

### 8.2 Execute (shipped)

- Standard view: table with trip ID, asset ID, origin, destination, **RR status** (never TM status), OOR miles, ETA.
  Filters for status and asset. Updated by SSE `poll` and an Execute Refresh that runs the poller. The overview map draws every
  in-progress trip immediately from the local `plannedRoutePath` snapshot when present, otherwise straight origin→destination
  placeholders — the joined list never includes TM GPS breadcrumbs (`actualPath` is focus-only).
- Trip focus (`#/execute/<alkTripId>`): map with TM planned route, TM GPS breadcrumb and last position (`GET /gpsCoords` by alkTripId, then `tmsTripId`). Side panel with stops,
  ETA per stop, OOR miles, off-route / no-signal flags, and the change log for the trip.
- Modify: search or click the map, choose the insert index, `PUT /api/trips/:id/modify`. TM forbids changing completed
  stops on an in-progress trip, so index choices start after the last completed stop. Recalculate runs afterwards by
  default. Every write goes to the change log (D8).
- Import: `GET /api/trips/import-candidates` + `POST /api/trips/import` pull Company Trips not yet in the local store
  (`perCreated: false`). Clear still ignores non-`PER-*` imports.
- Clear: `POST /api/trips/clear` with `{ confirm: true }` deletes only PER-created trips (`tmsTripId` / name starts with
  `PER-`, or `perCreated`). Confirmed in the UI first.

### 8.3 Review (shipped)

- Filters: date range, asset or vehicle, status, has events. Search hits RR directly (not the Execute join cache).
- Layout: table alongside the map (same filters). Selecting a row or route zooms to that trip and hides the others;
  **Show all** restores the full set. A detail strip under the table shows planned versus actual distance and duration,
  OOR miles, tolls, stops, ping count, and road events.
- Loading: the list comes from RR search (summary fields only). Search paints every trip immediately from RR
  `placeholderPath` (origin→destination dash or origin pin). A lightweight `POST /api/review/routes` with `{ mode: "lines" }`
  overlays saved **live** local `plannedRoutePath` rows when `externalTripId` still matches `data/per.json`. TM `GET /gpsCoords`
  and RR `gpspings` run only when a trip is focused (`GET /api/review/trips/:id?includeActual=1` or per-trip route with `force`).

### 8.4 Assets (header control)

- Header **Assets** button opens `#/assets` (not a fourth main tab). Table rows are Account Manager assets
  (`GET /api/assets`, `externalId` / assignment external IDs — same normalization as Plan).
- Columns (client join of existing APIs; no new server route):
  1. **Planned routes** — distinct open Execute + local trips for the asset (RR status not Completed/Canceled).
  2. **Active dispatched** — Yes when any Execute trip for the asset has RR status `InProgress`.
  3. **Executed today** — count of RR Review trips for the local calendar day with status `Completed` whose
     `startTime` or `endTime` falls on that day and whose `vehicleName` / `vehicleId` matches the asset id.
- Data sources: `/api/assets`, `/api/trips/local`, `/api/execute/trips`, `/api/review/trips?startDate=&endDate=` (today).

## 9. Error handling and observability

- Every Trimble error becomes a clear message in the UI with the HTTP status. Nothing fails silently.
- Server log lines for each poll: trips seen, pings forwarded, errors, duration.
- Rate-limit waits are logged and shown in the refresh chip when the queue is long.
- If RR is unreachable, the UI keeps the last data and marks it stale.

## 10. Security and configuration

- `TRIMBLE_API_KEY` is held on the server. Sources (in precedence): a runtime value set via Settings /
  `POST /api/config/api-key`, then `process.env` (shell / cloud secrets). An optional `.env` (gitignored) may be loaded
  via dotenv at startup; missing `.env` must not crash startup. The Settings UI can supply the key for this process
  without restart (default); “Save to .env” is an explicit opt-in for local persistence. Never log or print the key
  value, and never echo it in error messages.
- The server listens on `127.0.0.1` only.
- The Maps SDK needs a key in the browser, so `/api/config` returns `mapsApiKey` when the server-held key is present
  (also returned once from the set-key response so the UI can refresh Maps without a second round trip). A maps-only
  key would be better beyond the demo.
- Clear and delete are restricted to PER-created trips on the server (`PER-` name / `tmsTripId`, or `perCreated` in the
  local store), not only in the UI.

## 11. Testing

- Pure logic is unit tested with `node:test`: join rule, off-route and no-signal derivation, ping conversion (time zone,
  compass, decimals), limiter, cursor handling.
- Manual end-to-end with the user's GPS simulator: plan, dispatch, run, watch Execute, then find it in Review.
- A short test-trip checklist is kept in `docs/`.

## 12. Build order

| Step | Content | Result |
|------|---------|--------|
| 0 | Server foundation: Trimble API clients, store, routes, SSE | Plan, get, list, delete against live TM |
| 1 | Plan module, plus routing profiles, assets, route path, recalculate | Plan and dispatch from the UI |
| 2 | Poller, limiter, join, bridge, SSE | RR data and ETA flowing |
| 3 | Execute: table, focus, modify, import, clear | Live operations view |
| 4 | Review: filters, map, table, lazy route loading | History and analysis |
| 5 | Polish, demo script, tests | Ready for the internal review |

## 13. Open items and later work

- Integrate stop-level status from TM later (D2).
- Joining by name only works for URL launches. A route typed into CoPilot does not set `externalTripId`. Needs the CoPilot
  product manager.
- RR polling cost is unknown. Revisit the default interval when it is known.
- Two dispatchers acting at once, and dispatch to an offline tablet, are in `Files/Instructions/KnownIssues.md`.
- Hours of service and rest stops are available in TM Plan Trip but are not in the first version.
- Trimble default routing profiles are not offered (Known Issues #9).

## 14. Notes from the first Plan build (discarded)

Behavior confirmed against the live APIs, to save rediscovery:

- Dispatch is a TM Modify Trip that sets `tspDriverId` and replaces stops without the planned Origin (D15). The trip
  stays `Planned` in TM until CoPilot receives it. PER labels a planned trip with an asset as "Dispatched" itself. This
  is only a Plan table label, not a status source (D2). After dispatch, TM/Execute show destination (and intermediates)
  only — the Plan-time Origin is gone from the trip record.
- Custom routing profiles come from `GET https://api.trimblemaps.com/routing/v1/routingprofiles/?offset=0&limit=1000`
  (response `data[]`) with a token from `POST /identity/v1/token`. Pass the choice to TM Plan Trip as
  `routingProfile: {routingProfileId}`; TM echoes the ID and name back.
- Assets come from Account Manager users with at least one assignment; `externalId` is the asset ID. This account has
  `CPIK_Asset`, `NNSDK_Demo_Asset`, `Tablet` and `Test_PRE`.
- TM Recalculate needs the origin as `currentLocation` and the current time.
- TM Route Path (`routePath/latest`) returns a GeoJSON `Feature` whose `geometry` is a `MultiLineString` (plus
  `tMinutes` / `tDistance`).
- Single Search labels arrive as `<place>, <street>, <city>, <state>, US, <county> <ZIP>`. We keep them whole (section 8.1).
- The add-on docs show SDK 4.2.10 with add-on 2.1.0; Plan UI uses those CDN versions consistently.
- `evt.location` from the Single Search add-on includes `Coords.Lat` / `Coords.Lon`, `ShortString`, `Address`, and
  `ResultType`. PER maps those into stops and calls `removeMarker()` so the control marker does not duplicate ours.
- The map loads with `TrimbleMaps.Map` and the `TRANSPORTATION` style, and uses `[lon, lat]` order throughout.
- Test data: use asset `Test_PRE`; the user loads the data.
- TM Modify (dispatch) often returns `{ success, message }` only — re-GET the trip to read `tspDriverId` / stops.
- TM Modify accepts a single Destination stop (and Work+Destination with no Origin). Confirmed for D15.

## 15. Server foundation (shipped) and setup

### What exists

| Piece | Notes |
|-------|--------|
| `server/trimble.js` | TM plan/get/list/delete/modify/recalc/routePath/gpsCoords/gpsposition; Single Search reverse; RR token + search/gpspings/getTrip helpers; routing-profile + Account Manager token helpers |
| `server/store.js` | `data/per.json` (gitignored): settings, trips, cursors, changelog (cap 5000) |
| `server/index.js` | `127.0.0.1:3000`, static `public/` + `/vendor/modus/`, SSE `/api/events`, proxies listed below |
| `scripts/smoke-tm.js` | Live plan → get → list → reverse → delete against TM |

### HTTP surface (foundation + Plan)

- `GET /api/health`, `GET /api/config`, `POST /api/config/api-key` (runtime key; optional `persistToEnv`), `GET|PUT /api/settings`
- `GET /api/events` (SSE)
- `GET /api/reverse?lat=&lon=`
- `POST /api/trips/plan`, `GET /api/trips`, `GET /api/trips/local`, `GET /api/trips/:id`, `DELETE /api/trips/:id` (PER-created only)
- `POST /api/trips/:id/dispatch`, `GET /api/trips/:id/route-path`, `PUT /api/trips/:id/recalculate`
- `GET /api/profiles`, `GET /api/assets`, `GET /api/changelog`

### Setup (local / cloud agent)

1. Node 20+ (`npm` available).
2. `npm install` at repo root (`dotenv` + `@trimble-oss/moduswebcomponents`; no bundler). Maps SDK / Single Search load from the Trimble CDN.
3. Export `TRIMBLE_API_KEY` in the environment, or copy `.env.example` → `.env`, or start without a key and enter it in
   Settings (password field → Save; runtime-only unless “Save to .env” is checked).
4. Confirm key presence without printing it: `[ -n "$TRIMBLE_API_KEY" ] && echo set` (Settings is no longer danger-colored after a successful save).
5. `npm start` → http://127.0.0.1:3000/
6. Live smoke without the UI: `npm run smoke`

### Live API notes confirmed in this slice

- TM auth header is the raw API key (`Authorization: <key>`), not Bearer.
- `DELETE /trip/{alkTripId}` works; `DELETE /trip?tripId=` returned 404 in live checks — client uses the path form.
- Reverse geocode: Single Search `GET /{region}/api/search?query=lat,lon&authToken=…`.

### Open for next tasks

- Polish / demo script / broader tests (§12 step 5).
- End-to-end GPS forward once the user loads simulator pings on `Test_PRE` (Known Issues #12).

## 16. Plan UI (shipped)

### Front end

| Piece | Notes |
|-------|--------|
| Modus WC 2.0 | `@trimble-oss/moduswebcomponents` served at `/vendor/modus/`; `defineCustomElements` with `resourcesUrl` `/vendor/modus/modus-wc/` |
| Maps | Trimble Maps JS SDK **4.2.10** + Single Search add-on **2.1.0** from CDN; key from `GET /api/config` (`mapsApiKey`, never logged) |
| Shell | Top bar: Trimble logo, **Route Command** wordmark with overlapping blue play-triangle mark after the title (Plan · Execute · Review tagline), tabs (hash routes; wider tab letter-spacing), Refresh / Assets / Settings with lowercase italic **last refresh** caption under the button stack (§17 poller), settings bottom banner (toggled from header) |
| Settings | Refresh interval, default dispatch asset, units, **map style** (`TRANSPORTATION` default; `TRANSPORTATION_DARK`, `DATALIGHT`, `DATADARK` — Trimble basemap via `map.setStyle` on save), API key; persisted in `data/per.json` |
| Plan tab | Left options + stops, full-height map with Single Search top-left, map-click reverse via `/api/reverse`, custom profiles only, Plan + Dispatch (`Test_PRE` default; Plan never sets `tspDriverId` — dispatch Modify drops Origin per D15 then assigns the asset), drag route path to insert/move TM Waypoint vias (modify + recalc + redraw), planned-trips drawer (select / dispatch / recalc / clear) |
| Execute tab | Joined trip table (RR status), focus map/ETA, insert stop, Company Trips import, clear PER-* only (§18) |
| Review | Filters, table + map, lazy gpspings, detail strip (§19) |

### Live checks in this slice

- Custom profiles list (`data[]`, 19 on this account) and assets including `Test_PRE`.
- Plan with optional `routingProfileId` → route path Feature drawn on map → dispatch `Test_PRE` (re-GET confirms `tspDriverId`, Origin dropped per D15) → recalculate → delete.
- Reverse geocode label for Arvada sample.
- Browser Plan UI: map + Single Search top-left, map-click reverse stops, Plan/Dispatch/Clear. TM rejects `oocThreshold: 0` — UI omits the field unless the user sets a positive value.

## 17. Poller / RR→TM bridge (shipped)

### What exists

| Piece | Notes |
|-------|--------|
| `server/limiter.js` | Token buckets; waits logged; stats on poll health |
| `server/join.js` | Join key, status, off-route, stale, ping conversion (unit tested) |
| `server/bridge.js` | Cursored RR `gpspings` → TM `gpsposition`; changelog on forward / reject |
| `server/poller.js` | Interval + Refresh now (queued, coalesced); SSE `poll`; change log `poll` / `poll_error` |
| Shell UI | Refresh chip (last refresh time), **Refresh now** button, settings interval reschedules |

### HTTP surface (added)

- `POST /api/refresh` — run one poll now
- `GET /api/poll` — poll health + settings
- `GET /api/health` and `GET /api/config` include `poll`
- SSE event `poll` with `{ summary, trips, health }`

### Live checks in this slice

- RR auth: `POST https://api.trimblemaps.com/identity/v2/token` → `access_token` (RR host identity path 404).
- RR `POST /api/v2/search` returns `{ responseMessage, results, pageNumber, totalPages, totalTrips }`. Live account puts
  trips on **page 0**; poller now matches Review (0 then fallback 1 — Known Issues #8 / #14 fixed).
- Poller cycle: TM company list + RR search + join + changelog; `POST /api/refresh` and interval reschedule via settings.
- Unit tests: join, limiter, cursor (`npm test`).
- **Not verified live:** forwarding real GPS pings (no InProgress RR trips / pings on account — Known Issues #12). User must run the GPS simulator against a dispatched trip named to match `externalTripId`.

### Setup extras

- `npm test` — pure unit tests
- `npm run smoke:rr` — RR token + search
- `npm run smoke:bridge` — one poll cycle (forward count stays 0 without GPS data)
- `npm run smoke:execute` — Execute API surface (joined list, import candidates, clear guard)

## 18. Execute UI (shipped)

### What exists

| Piece | Notes |
|-------|--------|
| `GET /api/execute/trips` | Cached joined trips from last poll; `?refresh=1` queues a real poll (waits out in-flight work) |
| `GET /api/execute/trips/:id` | Focus: joined view + TM trip + route path + TM Get GPS Coords breadcrumb + changelog + min insert index |
| `PUT /api/trips/:id/modify` | Insert stop (or full `stops[]`); optional `Waypoint` via / `asWaypoint`; optional recalculate; changelog |
| `GET /api/trips/import-candidates` · `POST /api/trips/import` | Company Trips not in local store |
| `POST /api/trips/clear` | Bulk delete PER-created only (`confirm: true`) |
| `public/js/views/execute.js` | Table, filters, focus map, modify, import, clear |
| Hash | `#/execute`, `#/execute/<alkTripId>` |

### Live checks in this slice

- API key present (`[ -n "$TRIMBLE_API_KEY" ]`); value never printed.
- Poller join list + Execute refresh; Company Trips import-candidates; clear rejects without `confirm` and only targets `PER-*`.
- Focus returns TM route path when a trip exists; TM GPS breadcrumb empty when Get GPS Coords returns no rows (fall back by `tmsTripId` / integrator trip name).
- Unit tests still pass (`npm test`).

### Needs user

- GPS simulator on `Test_PRE` (or another asset) for a trip whose TM name equals RR `externalTripId`, to verify live breadcrumb / ETA updates and bridge forward end-to-end.

## 19. Review UI (shipped)

### What exists

| Piece | Notes |
|-------|--------|
| `server/review.js` | Date-window split (≤32 days), RR search pagination, normalize summaries, placeholders, route resolution (live local planned → TM GPS → RR), in-memory cache, batch loader, road events |
| `GET /api/review/trips` | Query: `startDate`, `endDate`, `status`, `vehicle`/`asset`, `hasEvents` |
| `POST /api/review/routes` | Batch GeoJSON; `mode: "lines"` = local planned only; default `full` = TM + RR |
| `GET /api/review/trips/:id/route` | Single-trip route (`force=1` bypasses non-actual cache) |
| `GET /api/review/trips/:id` | Detail + events; `includeActual=1` loads TM/RR breadcrumb |
| `public/js/views/review.js` | Filters, table alongside map, selection focus, debounced map refresh after batch |
| Hash | `#/review` |
| Smoke | `npm run smoke:review` |

### Live checks in this slice

- API key present (`[ -n "$TRIMBLE_API_KEY" ]`); value never printed.
- RR search in a 7-day window returned **6** trips (all `Canceled`, vehicle `Tablet`) on **page 0**; page 1 empty.
- Windows longer than **7 days** soft-error (`Error fetching trips from database`) on this account — see Known Issues #14/#15.
- Lazy route: sample trip had **1** GPS ping (Point on map); road events empty.
- Unit tests include date split / coord parse / normalize (`npm test`).

### Needs user

- GPS simulator (or real CoPilot trips) with multi-ping breadcrumbs and `externalTripId` for richer Review routes and event detail.
- Confirm with RR PM whether search max window / paging (0- vs 1-based) is account-specific (Known Issues #8 / #15).
