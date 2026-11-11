---
title: "CameraOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/cameraoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:28.546Z"
---
# CameraOptions

> **CameraOptions**: [`CenterZoomBearing`](./centerzoombearing.md) & `object`

Options common to [Map#jumpTo](../classes/map.md#jumpto), [Map#easeTo](../classes/map.md#easeto), and [Map#flyTo](../classes/map.md#flyto), controlling the desired location, zoom, bearing, and pitch of the camera. All properties are optional, and when a property is omitted, the current camera value for that property will remain unchanged.

## Example

Set the map’s initial perspective with CameraOptions

```ts
let map = new Map({
  container: 'map',
  style: TrimbleMaps.Common.Style.TRANSPORTATION,
  center: [-73.5804, 45.53483],
  pitch: 60,
  bearing: -60,
  zoom: 10
});
```

## See

-   [Set pitch and bearing](https://developer.trimblemaps.com/maps-sdk/examples/set-perspective/)
-   [Jump to a series of locations](https://developer.trimblemaps.com/maps-sdk/examples/jump-to/)
-   [Fly to a location](../../examples/pages/flyto/index.md)
-   [Display buildings in 3D](../../examples/pages/3d-buildings/index.md)

## Type declaration

### around?

> `optional` **around**: [`LngLatLike`](./lnglatlike.md)

If `zoom` is specified, `around` determines the point around which the zoom is centered.

### pitch?

> `optional` **pitch**: `number`

The desired pitch in degrees. The pitch is the angle towards the horizon measured in degrees with a range between 0 and 60 degrees. For example, pitch: 0 provides the appearance of looking straight down at the map, while pitch: 60 tilts the user’s perspective towards the horizon. Increasing the pitch value is often used to display 3D objects.
