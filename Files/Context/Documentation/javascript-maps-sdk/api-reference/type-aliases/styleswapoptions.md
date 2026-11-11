---
title: "StyleSwapOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/styleswapoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:51:04.606Z"
---
# StyleSwapOptions

> **StyleSwapOptions**: `object`

The options object related to the [Map](../classes/map.md)’s style related methods

## Type declaration

### diff?

> `optional` **diff**: `boolean`

If false, force a ‘full’ update, removing the current style and building the given one instead of attempting a diff-based update.

### transformStyle?

> `optional` **transformStyle**: [`TransformStyleFunction`](./transformstylefunction.md)

TransformStyleFunction is a convenience function that allows to modify a style after it is fetched but before it is committed to the map state. Refer to [TransformStyleFunction](./transformstylefunction.md).
