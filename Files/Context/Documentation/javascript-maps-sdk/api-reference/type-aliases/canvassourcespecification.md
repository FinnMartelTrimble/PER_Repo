---
title: "CanvasSourceSpecification"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/canvassourcespecification/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:31.363Z"
---
# CanvasSourceSpecification

> **CanvasSourceSpecification**: `object`

Options to add a canvas source type to the map.

## Type declaration

### animate?

> `optional` **animate**: `boolean`

Whether the canvas source is animated. If the canvas is static (i.e. pixels do not need to be re-read on every frame), `animate` should be set to `false` to improve performance.

#### Default Value

```ts
true
```

### canvas?

> `optional` **canvas**: `string` | `HTMLCanvasElement`

Canvas source from which to read pixels. Can be a string representing the ID of the canvas element, or the `HTMLCanvasElement` itself.

### coordinates

> **coordinates**: \[\[`number`, `number`\], \[`number`, `number`\], \[`number`, `number`\], \[`number`, `number`\]\]

Four geographical coordinates denoting where to place the corners of the canvas, specified in `[longitude, latitude]` pairs.

### type

> **type**: `"canvas"`

Source type. Must be `"canvas"`.
