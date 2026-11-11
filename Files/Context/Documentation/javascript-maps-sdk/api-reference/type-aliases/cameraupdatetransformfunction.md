---
title: "CameraUpdateTransformFunction()"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/cameraupdatetransformfunction/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:28.893Z"
---
# CameraUpdateTransformFunction()

> **CameraUpdateTransformFunction**: (`next`: `object`) => `object`

A callback hook that allows manipulating the camera and being notified about camera updates before they happen

## Parameters

| Parameter | Type |
| --- | --- |
| `next` | `object` |
| `next.bearing` | `number` |
| `next.center` | [`LngLat`](../classes/lnglat.md) |
| `next.elevation` | `number` |
| `next.pitch` | `number` |
| `next.zoom` | `number` |

## Returns

`object`

### bearing?

> `optional` **bearing**: `number`

### center?

> `optional` **center**: [`LngLat`](../classes/lnglat.md)

### elevation?

> `optional` **elevation**: `number`

### pitch?

> `optional` **pitch**: `number`

### zoom?

> `optional` **zoom**: `number`
