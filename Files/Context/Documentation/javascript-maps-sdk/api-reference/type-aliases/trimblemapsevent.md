---
title: "TrimbleMapsEvent<TOrig>"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/trimblemapsevent/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:51:10.678Z"
---
# TrimbleMapsEvent<TOrig>

> **TrimbleMapsEvent**<`TOrig`\>: `object`

The base event for Maps SDK

## Type Parameters

| Type Parameter | Default type |
| --- | --- |
| `TOrig` | `unknown` |

## Type declaration

### originalEvent

> **originalEvent**: `TOrig`

### target

> **target**: [`Map`](../classes/map.md)

### type

> **type**: keyof [`MapEventType`](./mapeventtype.md) | keyof [`MapLayerEventType`](./maplayereventtype.md)
