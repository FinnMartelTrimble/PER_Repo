# CoPilot Native Nav SDK — local documentation bundle

This directory is a local Markdown mirror of the public Trimble Maps CoPilot Native Nav SDK documentation. It is meant to be used as coding context. It is a snapshot, not a replacement for the site.

## What this bundle contains

- `index.md` — crawl time, page counts, and a path-grouped list of saved pages
- `pages/` — one Markdown file per documentation page that was rendered and extracted
- `crawl-report.json` — per-page URL, output path, title, status, extraction selector, and discovered internal links

Each page starts with YAML frontmatter: `title`, `source_url`, and `fetched_at`.

## How it was generated

A Playwright Chromium crawler opened https://developer.trimblemaps.com/copilot-native-nav-sdk/api, waited for the documentation to render, removed site chrome, and converted the article HTML to Markdown. The crawl ran on 2026-11-04T00:03:59.520Z with no page limit, concurrency 2, and a 400 ms delay between navigations.

The crawler stays on `developer.trimblemaps.com` under `/copilot-native-nav-sdk/`. It records internal links from the page, including the docs sidebar and embedded API reference frames, and visits those pages until the page limit is reached.

## How to rerun the crawler

From the project root:

```bash
npm install
npx playwright install chromium
npm run crawl -- --start-url "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/" --output-dir "cursor-context/copilot-native-nav-sdk" --max-pages 0 --concurrency 2 --delay-ms 400
```

Add `--force` to refetch pages that were already saved. `npm run crawl:force` does that with the default start URL and output directory.

## Authority

Pages on <https://developer.trimblemaps.com/copilot-native-nav-sdk/> remain the authoritative documentation. Use the `source_url` in each file when the local copy and the site disagree. This bundle can be incomplete because of the page limit, a failed page, or a later edit on the site.

## Known limitations

- Only text that Chromium rendered is saved. Missing widgets, screenshots, and client-only samples are not reconstructed.
- This crawl had no page limit. It stopped when no unseen in-scope links remained.
- Site navigation, search, cookie banners, feedback controls, Javadoc chrome, and heading-anchor icons are removed. The API module list inside the article is kept.
- An embedded API reference frame is saved as its own page, not pasted into the parent article.
- Java and Kotlin samples that are present in the page HTML are both kept, including the sample that is not the visible tab.
- Images and other binary files are not downloaded. Their remote URLs stay in the Markdown.
- Links to pages that were saved successfully are rewritten to relative Markdown paths. Other links stay absolute.
- Fragments are removed for deduplication, trailing-slash variants are treated as one page, and common tracking query parameters are removed.
- Authentication, robots.txt disallow rules, and access errors are not bypassed. Blocked pages are recorded in `crawl-report.json` and the crawl continues.
- At most 10,000 internal links are kept from a single page.
