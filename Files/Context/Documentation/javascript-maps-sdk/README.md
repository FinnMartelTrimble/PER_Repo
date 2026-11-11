---
title: "JavaScript Maps SDK documentation bundle"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/overview/"
section: "shared"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:51:36.260Z"
---
# JavaScript Maps SDK — local documentation bundle

This directory is a local Markdown snapshot of the public Trimble Maps JavaScript Maps SDK documentation. It gives Cursor structured context for implementation questions, sample code, style properties, and API types. The pages on developer.trimblemaps.com remain authoritative.

## Source

Crawl started at https://developer.trimblemaps.com/maps-sdk/guide/overview/ and finished at 2026-11-03T23:51:36.260Z.

## Sections

- `developer-guide/` — conceptual product documentation from `/maps-sdk/guide/`, except pages that are clearly about one SDK generation.
- `examples/` — the examples library from `/maps-sdk/examples/`.
- `style-specification/` — the style specification from `/maps-sdk/style-spec/`, including property headings, accepted values, and JSON examples.
- `api-reference/` — one file per generated API entry, grouped into classes, enumerations, functions, interfaces, type aliases, variables, namespaces, and other.
- `release-notes/` — versioned release notes, including added, changed, fixed, deprecated, and breaking items that the source page rendered.
- `legal/` — license and legal pages in the Maps SDK tree, including the Maps SDK v3 license when it is published there.
- `versioned-guides/` — conceptual upgrade and generation-specific guides. v2, v3, and v4 are not merged into one generic page.
- `shared/` — Maps SDK pages that clearly apply across sections.
- `unclassified/` — pages that could not be assigned confidently. The classification reason is in `crawl-report.json`.

`index.md` lists crawl counts and links to every section index. `crawl-report.json` has one record per discovered page.

## API reference, guides, and examples

The developer guide explains concepts and workflows. Examples are complete snippets, usually read from the live CodeMirror editor on each example page. The API reference is the generated reference under `/maps-sdk/api/`. It documents constructors, methods, properties, events, parameters, return values, inheritance, and deprecation when those appear on the page. An example that calls `Map` is not a substitute for the `Map` class page, and a guide should not be treated as the generated signature list.

## Versions

`sdk_version` in frontmatter is set only when the URL, sidebar label, or page title identifies v2, v3, or v4. Release notes stay in `release-notes/` and still record the version. The v2 upgrade guide (`/maps-sdk/guide/upgrading/`) and the v4 upgrade guide (`/maps-sdk/guide/v4-overview/`) are stored under `versioned-guides/`. Generic API pages are not labeled with a version just because the guide mentions the current SDK.

## Install and rerun

From the project root:

```bash
npm install
npx playwright install chromium
npm run crawl -- --start-url "https://developer.trimblemaps.com/maps-sdk/guide/overview/" --output-dir "cursor-context/javascript-maps-sdk"
```

`npm run crawl:force` fetches pages again even when `crawl-report.json` already marks them successful. A later run without `--force` skips successful pages whose Markdown file is still present and continues with the links those pages discovered.

## How Cursor can use this bundle

Add `cursor-context/javascript-maps-sdk` as context, or `@` mention a section index. Start with `index.md`, then open the section that matches the question: `developer-guide` for concepts, `examples` for working snippets, `style-specification` for style JSON, and `api-reference` for types and methods. Follow `source_url` when a local page and the live site disagree.

## Authority

These files are a rendered snapshot. The original source URL in each page's frontmatter is authoritative. Do not treat this bundle as a license, a service contract, or a newer revision than the site.

## Known limitations

- robots.txt had no rules for User-agent: *.
- Interactive map canvases and blob previews are omitted. Example source is taken from the CodeMirror editor when that editor is present.
- Global header, footer, cookie banner, search, feedback, and copy buttons are removed. Links in those regions are not followed.
- The generated API reference is published in the same `#body-inner article` shell as the guides. Category comes from `/maps-sdk/api/{category}/`. The live navigation inspected for this crawler had no Namespaces group; that folder stays empty unless a namespace path appears.
- Style-specification pages mostly use headings, lists, and fenced code rather than HTML tables. Those structures are preserved as Markdown headings, lists, and code.
- The release-notes parent link in the sidebar has no visible text. It is recognized from `/maps-sdk/release-notes/`.
- Failed pages: 14.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/routing-and-geocoding-controls/routegeocontrols.txt/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/routing-and-geocoding-controls/routegeocontrolscss.txt/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/api/classes/route/maps-sdk/guide/routing/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/api/interfaces/actormessage/ — Rendered page is an error document, not documentation.
- https://developer.trimblemaps.com/maps-sdk/examples/dark-mode/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/examples/locate-user/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/examples/map-menu/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/examples/popup/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/examples/satellite-map/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/examples/wms/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/examples/zoomto-linestring/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/legal/license-v3/ — Rendered page is an error document, not documentation.
- https://developer.trimblemaps.com/maps-sdk/style-spec/root/sky/ — Blocked or inaccessible (HTTP 403).
- https://developer.trimblemaps.com/maps-sdk/style-spec/root/terrain/ — Blocked or inaccessible (HTTP 403).
- Unclassified pages: 71.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/change-map-style/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/cluster-by-attribute-or-rule/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/cluster/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/contextmenu-control/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/custom-button/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/custom-panel/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/drive-time-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/eu-toll-detail-report/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/feature-intersections/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/feature-popup/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/feature-styling/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/feature-visibility/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/filtered-dynamic-poi-search/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/geocoding-results/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/image-markers/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/kml-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/language-translation/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/layer-visibility/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/marker2/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/nearest-feature/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/numbered-route-handles/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/poi-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/point-grid-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/road-surface-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/road-surface-route-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/route-handle-images/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/route-report/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/route-with-popups-custom-icons/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/routing-and-geocoding-controls/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/routing-and-geocoding-controls/routegeocontrols.txt/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/routing-and-geocoding-controls/routegeocontrolscss.txt/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/select-features/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/shape-coordinates/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/show-mouse-coordinates/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/single-search/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/spherical-mercator-projection/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/stops-with-text-label/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/traffic-incidents-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/traffic-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- https://developer.trimblemaps.com/maps-sdk/1.2/examples/trafficcameras-layer/ — Sidebar, breadcrumb, URL, title, and content patterns did not confidently assign a section.
- Skipped pages, including pages deferred by `--max-pages`, are listed in the section indexes and in `crawl-report.json`.
