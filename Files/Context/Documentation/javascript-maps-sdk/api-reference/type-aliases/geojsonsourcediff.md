---
title: "GeoJSONSourceDiff"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/geojsonsourcediff/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:51.170Z"
---
# GeoJSONSourceDiff

> **GeoJSONSourceDiff**: `object`

The geojson source diff object

## Type declaration

### add?

> `optional` **add**: `GeoJSON.Feature`\[\]

An array of features to add

### remove?

> `optional` **remove**: [`GeoJSONFeatureId`](./geojsonfeatureid.md)\[\]

An array of features IDs to remove

### removeAll?

> `optional` **removeAll**: `boolean`

When set to `true` it will remove all features

### update?

> `optional` **update**: [`GeoJSONFeatureDiff`](./geojsonfeaturediff.md)\[\]

An array of update objects
