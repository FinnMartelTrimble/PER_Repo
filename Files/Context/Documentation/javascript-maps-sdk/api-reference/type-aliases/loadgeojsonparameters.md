---
title: "LoadGeoJSONParameters"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/loadgeojsonparameters/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:08.987Z"
---
# LoadGeoJSONParameters

> **LoadGeoJSONParameters**: [`GeoJSONWorkerOptions`](./geojsonworkeroptions.md) & `object`

Parameters needed to load a geojson to the worker

## Type declaration

### data?

> `optional` **data**: `string`

Literal GeoJSON data. Must be provided if `request.url` is not.

### dataDiff?

> `optional` **dataDiff**: [`GeoJSONSourceDiff`](./geojsonsourcediff.md)

### request?

> `optional` **request**: [`RequestParameters`](./requestparameters.md)

### type

> **type**: `"geojson"`
