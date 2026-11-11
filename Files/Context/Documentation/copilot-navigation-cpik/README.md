---
title: "CoPilot Navigation CPIK Libraries context"
source_url: "https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/"
section: "unclassified"
fetched_at: "2026-11-03T23:38:09.549Z"
---

# CoPilot Navigation CPIK Libraries

This folder is a local Markdown snapshot of the Trimble Maps CoPilot Navigation CPIK Libraries documentation. It is meant to be added to Cursor as project context. It is a copy of rendered documentation, not a substitute for the live site.

Source starting URL: https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/

## Documentation sections

The snapshot follows the three branches exposed by the CPIK Libraries landing page and sidebar.

- **Native and .NET** (`native-dotnet/`) covers introduction, how-to guides, API managers, hooks and callbacks, and deprecated API. Android and iOS setup for native and .NET apps is inside this branch.
- **React Native** (`react-native/`) covers introduction, Android, iOS, and Expo setup, API managers, JSON objects, native module constants, and hooks.
- **SDK App** (`sdk-app/`) covers introduction, Android and Windows setup, and the SDK App API areas such as licensing, trips, geocoding, navigation, GPS, routing, map data, RouteSync, speech, optimization, geofence, and site.

## Install and run

From the crawler project directory:

```bash
npm install
npx playwright install chromium
npm run crawl -- --start-url "https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/" --output-dir "cursor-context/copilot-navigation-cpik"
```

`npm run crawl:force` fetches every page again. A later `npm run crawl` keeps pages already marked successful in `crawl-report.json` when the Markdown file is still present.

## Use in Cursor

Add `cursor-context/copilot-navigation-cpik` to the workspace, then @-mention `README.md`, a section `index.md`, or a page under `pages/` when asking questions. Prefer the section index to find a topic, then open the linked Markdown file. Each page has YAML frontmatter with the original `source_url`.

## Authority

The source URLs remain authoritative. This bundle can be incomplete, stale, or missing pages that failed to render. Confirm behavior against the live Trimble Maps documentation before relying on it.

## Known limitations

- The crawler saves rendered article content only. It does not invent missing sections.
- SDK App is linked from the CPIK Libraries sidebar but published at `/copilot-navigation/sdk-app/`, outside `/copilot-navigation/cpik-libraries/`. A request to `/copilot-navigation/cpik-libraries/sdk-app/` returns 403. The crawler follows the live SDK App path and does not crawl the rest of developer.trimblemaps.com.
- The live pages have no breadcrumb trail and no Edit this page control. Classification uses the sidebar trail and the URL path.
- Collapsed accordions and inactive language tabs are included when their HTML is present in the page.
- Images are referenced by URL and are not downloaded. Binary files, assets, login pages, and links outside the allowed paths are not crawled.
- `--max-pages` stops fetching before the whole tree is saved. Those URLs are recorded as skipped.
- Snapshot time: 2026-11-03T23:38:09.549Z.

## Unclassified pages

- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/` — This is the CPIK Libraries landing page. It introduces Native and .NET, React Native, and SDK App together, so it does not belong to one branch.
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-xamarin/api-functions/copilotversion/copilot-settings/` — Sidebar, URL, title, heading, and explicit branch names did not confidently match Native and .NET, React Native, or SDK App.
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-xamarin/hooks-and-callbacks/` — Sidebar, URL, title, heading, and explicit branch names did not confidently match Native and .NET, React Native, or SDK App.

## Pages that failed

- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/` — No meaningful documentation content after render (HTTP 200).
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/hooks-and-callbacks/` — HTTP 403 blocked or inaccessible.
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/feature-guide/operating-features/activetraffic/` — HTTP 403 blocked or inaccessible.
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/` — No meaningful documentation content after render (HTTP 200).
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/feature-guide/operating-features/configuration-options/` — HTTP 403 blocked or inaccessible.
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/hooks-and-callbacks/api-function/geofencemgr/` — HTTP 403 blocked or inaccessible.
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/how-to-guides/` — No meaningful documentation content after render (HTTP 200).
- `https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/react-native/feature-guide/operating-features/configuration-options/` — HTTP 403 blocked or inaccessible.
- `https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/api-functions/settings/` — HTTP 403 blocked or inaccessible.
- `https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/feature-guide/operating-features/configuration-options/` — HTTP 403 blocked or inaccessible.
- `https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/api-functions/settings/navigation-and-display/` — HTTP 403 blocked or inaccessible.
