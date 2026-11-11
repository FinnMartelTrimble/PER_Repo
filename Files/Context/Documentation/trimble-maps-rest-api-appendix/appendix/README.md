# Trimble Maps REST API appendix

Local context bundle for shared Trimble Maps concepts: enums, codes, vehicle settings, data versions, error codes, routing rules, and lookup values.

The pages on developer.trimblemaps.com remain authoritative. This folder is a snapshot for Cursor. Do not treat it as a substitute when a value is missing or the live page has changed.

## Seed pages

- https://developer.trimblemaps.com/restful-apis/appendix/vehicle-length-settings/
- https://developer.trimblemaps.com/restful-apis/appendix/shared-objects/
- https://developer.trimblemaps.com/restful-apis/appendix/country-code/
- https://developer.trimblemaps.com/restful-apis/appendix/default-trip-costs/
- https://developer.trimblemaps.com/restful-apis/appendix/datasets-and-versions/
- https://developer.trimblemaps.com/restful-apis/appendix/error-code/
- https://developer.trimblemaps.com/restful-apis/appendix/glossary/
- https://developer.trimblemaps.com/restful-apis/appendix/vehicle-type/
- https://developer.trimblemaps.com/restful-apis/appendix/hazmat-routing/
- https://developer.trimblemaps.com/restful-apis/appendix/languages/
- https://developer.trimblemaps.com/restful-apis/appendix/poi-categories/
- https://developer.trimblemaps.com/restful-apis/appendix/road-classes/
- https://developer.trimblemaps.com/restful-apis/appendix/side-of-street-routing/
- https://developer.trimblemaps.com/restful-apis/appendix/ssl-certificate/
- https://developer.trimblemaps.com/restful-apis/appendix/time-zones/
- https://developer.trimblemaps.com/restful-apis/appendix/national-network/
- https://developer.trimblemaps.com/restful-apis/appendix/toll-discount-programs/

Additional pages are included only when they stay under `/restful-apis/appendix/` and are linked from the appendix navigation or from appendix article content.

## Outputs

- One Markdown page per topic, with YAML frontmatter, the source URL, headings, prose, notes, and code samples.
- `tables/<topic>/table-XX-<slug>.csv` and `.json` for every source table, in the order the tables appear.
- `index.md` lists every topic, its source URL, and its table exports.
- `appendix-report.json` records the crawl: successes, skips, failures, and table metadata.

CSV and JSON keep the original column order, header text, row order, and cell text. Code values stay strings, including leading zeros. Blank cells are empty in CSV and `null` in JSON. They are not converted to zero. Merged cells are expanded by repeating the visible value, and `merged_cells_expanded` is set when that happens. Tables with no header row use `column_1`, `column_2`, and `header_inferred: true`.

The glossary page is a heading-and-definition list plus one example table. Term and definition rows are also exported as a structured table. JSON and curl samples stay fenced code blocks and are not turned into schemas.

## Limitations

- Markdown tables use `<br>` for newlines inside a cell. A table with more than 16 columns is summarized in Markdown and left authoritative in CSV and JSON.
- Hidden responsive copies of a table are not exported a second time.
- Presentation whitespace inside a cell is collapsed. Line breaks that separate list items are kept.
- Nothing is invented. A code, row, or definition that is not on the page is not added here.

## Run and resume

From the project root:

```bash
npm install
npx playwright install chromium

npm run extract -- --output-dir "cursor-context/trimble-maps-rest-api/appendix"
```

A later run skips a topic when its Markdown file exists and `appendix-report.json` marks that page successful. A table file is left in place when both the CSV and JSON already exist for a successful page. Reprocess everything with:

```bash
npm run extract:force -- --output-dir "cursor-context/trimble-maps-rest-api/appendix"
```

Defaults are `--concurrency 2`, `--delay-ms 300`, `--retries 2`, and `--follow-discovered-appendix-links true`. A page or table failure is recorded and the crawl continues. `robots.txt` disallow rules are honored.

## How Cursor should use this

Start with `index.md`, then open the topic Markdown. For a lookup, enum, error code, or vehicle setting, prefer the JSON or CSV export over prose. Read `header_inferred` and `merged_cells_expanded` before assuming the column names came from a single header row. When the snapshot and a live page disagree, use the `source_url` in the frontmatter.
