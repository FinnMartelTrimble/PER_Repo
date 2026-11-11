---
title: "StyleOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/styleoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:51:03.510Z"
---
# StyleOptions

> **StyleOptions**: `object`

The options object related to the [Map](../classes/map.md)’s style related methods

## Type declaration

### localIdeographFontFamily?

> `optional` **localIdeographFontFamily**: `string` | `false`

Defines a CSS font-family for locally overriding generation of glyphs in the ‘CJK Unified Ideographs’, ‘Hiragana’, ‘Katakana’ and ‘Hangul Syllables’ ranges. In these ranges, font settings from the map’s style will be ignored, except for font-weight keywords (light/regular/medium/bold). Set to `false`, to enable font settings from the map’s style for these glyph ranges. Forces a full update.

### validate?

> `optional` **validate**: `boolean`

If false, style validation will be skipped. Useful in production environment.
