# PER Known Issues / Deferred Items

Items we have consciously decided not to solve in the MVP. Fix later.

| # | Area | Issue | Decision | Status |
|---|------|-------|----------|--------|
| 1 | Plan / Dispatch | Two dispatchers can dispatch the same planned trip at the same time (no locking). | Deferred. Last write wins; every change is logged. | Open |
| 2 | Plan / Dispatch | Dispatching to a tablet that is offline: no retry, no clear "undelivered" state in the UI. | Deferred. | Open |
| 3 | URL Launch (Option 1) | Matching a trip to an external ID relies on the trip "name" equalling the external ID. Not guaranteed unique. This is how the two existing apps are already integrated. | Accepted for demo. Revisit with the owning team. | Open |
| 4 | Auth | Server holds `TRIMBLE_API_KEY`; `/api/config` exposes `mapsApiKey` to the browser for Maps SDK / Single Search add-on only. Same demo key for now — not a maps-only key. | Accepted for demo only. Prefer a maps-only key later. | Open |
| 5 | Execute | Stop-level status from Trip Management is not shown. Route Reporter is the only status source. | Add stop status from Trip Management later. | Backlog |
| 6 | Join | Trips typed into CoPilot by hand do not set `externalTripId`, so they cannot be joined to Trip Management. URL launches work. | Needs the CoPilot product manager. | Open |
| 7 | Polling | Route Reporter polling cost is unknown. Default refresh is 5 minutes. | Revisit when the Route Reporter product manager answers. | Open |
| 8 | Route Reporter | `/api/v2/search` paging has flipped on this account during Review build: **page 0 returns trips**; page 1 returns empty / "No trips found". Earlier builds saw page 0 soft-error and used page 1. Docs samples still show mixed 0/1. | Review search tries page 0 then falls back to 1. Poller still starts at page 1 (may miss RR trips for Execute join until aligned — see #14). `gpspings` / `road_events` still try 0 then 1. | Open |
| 11 | Route Reporter | RR JWT must come from `POST https://api.trimblemaps.com/identity/v2/token` (returns `access_token` / `expires_in`). Calling `/identity/v2/token` on `routereporterservice.trimblemaps.com` returns 404. | Client uses the identity host. | Open |
| 12 | Bridge | No InProgress RR trips with GPS pings were present on this account during the poller build, so live forward of pings into TM `gpsposition` was not end-to-end verified. | Needs user GPS simulator data on `Test_PRE` (or another asset) for a trip whose TM name equals RR `externalTripId`. | Open |
| 13 | Execute | Live breadcrumb / last-position / TM ETA refresh on the Execute focus map were not end-to-end verified (no RR trips/pings in the account window during the Execute UI build). Table, focus chrome, import candidates, clear guard, and route-path read were exercised. | Same as #12 — run GPS simulator against a dispatched joinable trip, then Refresh now on Execute. | Open |
| 9 | Plan | Only custom routing profiles are offered. Trimble default profiles are not pulled down. | Accepted. Add the defaults later if wanted. | Open |
| 10 | Plan | TM Plan Trip rejects `oocThreshold: 0` ("must be between 0 and 100") even though 0 is in the stated range. | Omit the field unless the user sets a positive value. | Open |
| 14 | Route Reporter / Poller | Poller RR search still paginates from page **1**, while live search on this account returns data on page **0**. Execute join / bridge may see 0 RR trips even when Review finds them. | Align poller start page with Review (0 then fallback 1) in a follow-up; do not force-change during Review UI without retesting bridge. | Open |
| 15 | Route Reporter | Search windows longer than **7 days** soft-error (`Error fetching trips from database`) on this account, despite docs allowing up to 32 days. Review still splits at 32 days per DESIGN. | Default Review UI to 7 days; document. Revisit with RR PM. | Open |
| 16 | Review | Most RR destination addresses lack embedded lat/lon, so origin→destination placeholders often degrade to an origin pin until gpspings load. Canceled demo trips frequently have 0–1 pings. | Accepted for demo; richer breadcrumbs need GPS simulator / completed trips. | Open |
