---
title: "Mobile Maps SDK local context"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/api/"
platform: "shared"
content_type: "guides"
fetched_at: "2026-11-03T23:46:52.967Z"
---

# Mobile Maps SDK local context

This folder is a local Markdown mirror of the Trimble Maps Mobile Maps SDK documentation for use as Cursor context. It is generated from the rendered documentation site.

Source starting URL: https://developer.trimblemaps.com/mobile-maps-sdk/api/

The pages on developer.trimblemaps.com remain authoritative. This bundle can lag the live site and can omit pages that were blocked, skipped by the page limit, or not linked from the crawled set.

## Platform folders

- `android/` — Android SDK guides, the generated Android JavaDoc reference, and Android examples, including Jetpack Compose examples.
- `ios/` — iOS SDK guides and iOS examples.
- `react-native/` — React Native Maps SDK guides and examples.
- `maui-android/` — MAUI Android SDK guides and examples.
- `flutter/` — Flutter setup guides, including the Android and iOS Flutter getting-started pages.
- `shared/` — Mobile Maps SDK pages that apply across platforms or that are not assigned to one platform. Release notes land here.
- `unclassified/pages/` — pages that could not be assigned with confidence.

## Content categories

- `guides/` — conceptual documentation such as getting started, camera, layers, routing, and release notes.
- `api/` — the API landing page and generated API reference pages, kept separate from the guides.
- `examples/` — runnable sample pages from the Examples section, including basic maps, geocoding, routing, styling, layers, and camera samples.

## Install and run the crawler

From the project root:

```bash
npm install
npx playwright install chromium
npm run crawl -- --start-url "https://developer.trimblemaps.com/mobile-maps-sdk/api/" --output-dir "cursor-context/mobile-maps-sdk"
```

Useful flags: `--max-pages` (default 350), `--concurrency` (default 2), `--delay-ms` (default 300), `--retries` (default 2), and `--force` to ignore pages already marked successful.

## How Cursor can use these files

Add `cursor-context/mobile-maps-sdk` to a Cursor rule, `@` mention the folder, or point a chat at `index.md` and the platform indexes. Prefer the platform folder that matches the code being edited. Follow `source_url` in the frontmatter when a page and the live site disagree.

## Known limitations

- The default page budget crawls sidebar guides and examples before the generated JavaDoc tree. Raise `--max-pages` to capture every class page.
- The API landing page embeds the Android JavaDoc. A separate generated reference for iOS, React Native, MAUI, or Flutter was not linked from that page.
- `/mobile-maps-sdk/` redirects to the Android getting-started guide.
- Release Notes and the top-level API item are sidebar siblings, not children of the React Native section.
- Jetpack Compose examples are filed under Android because that section is Android UI content.
- Java and Kotlin samples are both kept, with the visible tab label above each sample.
- The site did not expose a breadcrumb element. Classification uses the sidebar, then the URL, title, and embedded references.
- JavaDoc member tables are div grids on the site and are converted to Markdown tables from those cells.
- Login walls, robots exclusions, and rate limits are recorded and skipped. The crawler does not try to bypass them.

Unclassified pages in this run: 0.
Failed pages in this run: 1.

### Failed pages

- https://developer.trimblemaps.com/mobile-maps-sdk/guide/getting-started/ — HTTP 403 blocked or inaccessible
