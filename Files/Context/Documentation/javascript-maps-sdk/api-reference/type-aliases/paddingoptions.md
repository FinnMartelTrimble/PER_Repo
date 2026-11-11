---
title: "PaddingOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/paddingoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:34.543Z"
---
# PaddingOptions

> **PaddingOptions**: `object`

Options for setting padding on calls to methods such as [Map#fitBounds](../classes/map.md#fitbounds), [Map#fitScreenCoordinates](../classes/map.md#fitscreencoordinates), and [Map#setPadding](../classes/map.md#setpadding). Adjust these options to set the amount of padding in pixels added to the edges of the canvas. Set a uniform padding on all edges or individual values for each edge. All properties of this object must be non-negative integers.

## Examples

```ts
let bbox = [[-79, 43], [-73, 45]];
map.fitBounds(bbox, {
  padding: {top: 10, bottom:25, left: 15, right: 5}
});
```

```ts
let bbox = [[-79, 43], [-73, 45]];
map.fitBounds(bbox, {
  padding: 20
});
```

## See

-   [Fit to the bounds of a LineString](https://developer.trimblemaps.com/maps-sdk/examples/zoomto-linestring/)
-   [Fit a map to a bounding box](https://developer.trimblemaps.com/maps-sdk/examples/fitbounds/)

## Type declaration

### bottom

> **bottom**: `number`

Padding in pixels from the bottom of the map canvas.

### left

> **left**: `number`

Padding in pixels from the right of the map canvas.

### right

> **right**: `number`

Padding in pixels from the left of the map canvas.

### top

> **top**: `number`

Padding in pixels from the top of the map canvas.
