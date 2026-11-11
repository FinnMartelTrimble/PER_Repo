---
title: "Offset"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/offset/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:33.252Z"
---
# Offset

> **Offset**: `number` | [`PointLike`](./pointlike.md) | `{ [_ in PositionAnchor]: PointLike }`

A pixel offset specified as:

-   a single number specifying a distance from the location
-   a [PointLike](./pointlike.md) specifying a constant offset
-   an object of Points specifying an offset for each anchor position

Negative offsets indicate left and up.
