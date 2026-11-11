---
title: "QuerySourceFeatureOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/querysourcefeatureoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:46.138Z"
---
# QuerySourceFeatureOptions

> **QuerySourceFeatureOptions**: `object`

The options object related to the [Map#querySourceFeatures](../classes/map.md#querysourcefeatures) method

## Type declaration

### filter?

> `optional` **filter**: `FilterSpecification`

A [filter](../../style-specification/pages/layers/index.md#filter) to limit query results.

### sourceLayer?

> `optional` **sourceLayer**: `string`

The name of the source layer to query. *For vector tile sources, this parameter is required.* For GeoJSON sources, it is ignored.

### validate?

> `optional` **validate**: `boolean`

Whether to check if the \[parameters.filter\] conforms to the Maps SDK Style Specification. Disabling validation is a performance optimization that should only be used if you have previously validated the values you will be passing to this function.

#### Default Value

```ts
true;
```
