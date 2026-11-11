---
title: "LngLatBoundsLike"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/lnglatboundslike/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:07.561Z"
---
# LngLatBoundsLike

> **LngLatBoundsLike**: [`LngLatBounds`](../classes/lnglatbounds.md) | \[[`LngLatLike`](./lnglatlike.md), [`LngLatLike`](./lnglatlike.md)\] | \[`number`, `number`, `number`, `number`\]

A [LngLatBounds](../classes/lnglatbounds.md) object, an array of [LngLatLike](./lnglatlike.md) objects in \[sw, ne\] order, or an array of numbers in \[west, south, east, north\] order.

## Example

```ts
let v1 = new LngLatBounds(
  new LngLat(-73.9876, 40.7661),
  new LngLat(-73.9397, 40.8002)
);
let v2 = new LngLatBounds([-73.9876, 40.7661], [-73.9397, 40.8002])
let v3 = [[-73.9876, 40.7661], [-73.9397, 40.8002]];
```
