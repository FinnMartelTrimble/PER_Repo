---
title: "StyleSetterOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/stylesetteroptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:51:03.740Z"
---
# StyleSetterOptions

> **StyleSetterOptions**: `object`

Supporting type to add validation to another style related type

## Type declaration

### validate?

> `optional` **validate**: `boolean`

Whether to check if the filter conforms to the Trimble Maps SDK Style Specification. Disabling validation is a performance optimization that should only be used if you have previously validated the values you will be passing to this function.
