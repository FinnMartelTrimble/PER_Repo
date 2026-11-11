---
title: "addSourceType()"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/functions/addsourcetype/"
section: "api-reference"
api_category: "functions"
sdk_version: null
fetched_at: "2026-11-03T23:45:22.994Z"
---
# addSourceType()

> **addSourceType**(`name`: `string`, `SourceType`: [`SourceClass`](../type-aliases/sourceclass.md)): `Promise`<`void`\>

## Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The name of the source type; source definition objects use this name in the `{type: ...}` field. |
| `SourceType` | [`SourceClass`](../type-aliases/sourceclass.md) | \- |

## Returns

`Promise`<`void`\>

a promise that is resolved when the source type is ready or rejected with an error.
