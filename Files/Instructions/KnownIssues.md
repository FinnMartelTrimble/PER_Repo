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
| 8 | Route Reporter | `/api/v2/search` returns an error for `pageNumber` 0 and works from 1, which contradicts the docs. | Use 1-based pages. Recheck with real data. | Open |
| 9 | Plan | Only custom routing profiles are offered. Trimble default profiles are not pulled down. | Accepted. Add the defaults later if wanted. | Open |
| 10 | Plan | TM Plan Trip rejects `oocThreshold: 0` ("must be between 0 and 100") even though 0 is in the stated range. | Omit the field unless the user sets a positive value. | Open |
