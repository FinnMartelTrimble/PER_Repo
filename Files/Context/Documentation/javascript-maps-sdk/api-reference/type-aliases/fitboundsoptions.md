---
title: "FitBoundsOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/fitboundsoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:48.208Z"
---
# FitBoundsOptions

> **FitBoundsOptions**: [`FlyToOptions`](./flytooptions.md) & `object`

Options for [Map#fitBounds](../classes/map.md#fitbounds) method

## Type declaration

### linear?

> `optional` **linear**: `boolean`

If `true`, the map transitions using [Map#easeTo](../classes/map.md#easeto). If `false`, the map transitions using [Map#flyTo](../classes/map.md#flyto). See those functions and [AnimationOptions](./animationoptions.md) for information about options available.

#### Default Value

```ts
false
```

### maxZoom?

> `optional` **maxZoom**: `number`

The maximum zoom level to allow when the map view transitions to the specified bounds.

### offset?

> `optional` **offset**: [`PointLike`](./pointlike.md)

The center of the given bounds relative to the map’s center, measured in pixels.

#### Default Value

```ts
[0, 0]
```
