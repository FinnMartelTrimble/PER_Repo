---
title: "GeoJSONFeatureDiff"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/geojsonfeaturediff/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:49.912Z"
---
# GeoJSONFeatureDiff

> **GeoJSONFeatureDiff**: `object`

A geojson feature diff object

## Type declaration

### addOrUpdateProperties?

> `optional` **addOrUpdateProperties**: `object`\[\]

The properties to add or update along side their values

### id

> **id**: [`GeoJSONFeatureId`](./geojsonfeatureid.md)

The feature ID

### newGeometry?

> `optional` **newGeometry**: `GeoJSON.Geometry`

If it’s a new geometry, place it here

### removeAllProperties?

> `optional` **removeAllProperties**: `boolean`

Setting to `true` will remove all preperties

### removeProperties?

> `optional` **removeProperties**: `string`\[\]

The properties keys to remove
