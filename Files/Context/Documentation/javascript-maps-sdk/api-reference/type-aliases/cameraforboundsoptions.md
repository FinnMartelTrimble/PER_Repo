---
title: "CameraForBoundsOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/cameraforboundsoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:27.681Z"
---
# CameraForBoundsOptions

> **CameraForBoundsOptions**: [`CameraOptions`](./cameraoptions.md) & `object`

A options object for the [Map#cameraForBounds](../classes/map.md#cameraforbounds) method

## Type declaration

### maxZoom?

> `optional` **maxZoom**: `number`

The maximum zoom level to allow when the camera would transition to the specified bounds.

### offset?

> `optional` **offset**: [`PointLike`](./pointlike.md)

The center of the given bounds relative to the map’s center, measured in pixels.

#### Default Value

```ts
[0, 0]
```

### padding?

> `optional` **padding**: `number` | [`RequireAtLeastOne`](./requireatleastone.md)<[`PaddingOptions`](./paddingoptions.md)\>

The amount of padding in pixels to add to the given bounds.
