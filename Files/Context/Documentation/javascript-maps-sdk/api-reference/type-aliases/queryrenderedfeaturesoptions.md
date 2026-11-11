---
title: "QueryRenderedFeaturesOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/queryrenderedfeaturesoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:45.737Z"
---
# QueryRenderedFeaturesOptions

> **QueryRenderedFeaturesOptions**: `object`

Options to pass to query the map for the rendered features

## Type declaration

### availableImages?

> `optional` **availableImages**: `string`\[\]

An array of string representing the available images

### filter?

> `optional` **filter**: `FilterSpecification`

A [filter](../../style-specification/pages/layers/index.md#filter) to limit query results.

### layers?

> `optional` **layers**: `string`\[\]

An array of [style layer IDs](https://developer.trimblemaps.com/maps-sdk/style-spec/#layer-id) for the query to inspect. Only features within these layers will be returned. If this parameter is undefined, all layers will be checked.

### validate?

> `optional` **validate**: `boolean`

Whether to check if the \[options.filter\] conforms to the Style Specification. Disabling validation is a performance optimization that should only be used if you have previously validated the values you will be passing to this function.
