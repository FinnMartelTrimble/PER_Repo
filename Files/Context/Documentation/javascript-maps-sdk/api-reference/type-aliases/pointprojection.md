---
title: "PointProjection"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/pointprojection/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:37.843Z"
---
# PointProjection

> **PointProjection**: `object`

The result of projecting a point to the screen, with some additional information about the projection.

## Type declaration

### isOccluded

> **isOccluded**: `boolean`

For complex projections (such as globe), true if the point is occluded by the projection, such as by being on the backfacing side of the globe.

### point

> **point**: `Point`

The projected point.

### signedDistanceFromCamera

> **signedDistanceFromCamera**: `number`

The original W component of the projection.
