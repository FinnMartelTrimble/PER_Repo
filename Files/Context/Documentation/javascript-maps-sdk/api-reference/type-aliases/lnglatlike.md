---
title: "LngLatLike"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/lnglatlike/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:08.532Z"
---
# LngLatLike

> **LngLatLike**: [`LngLat`](../classes/lnglat.md) | `object` | `object` | \[`number`, `number`\]

A [LngLat](../classes/lnglat.md) object, an array of two numbers representing longitude and latitude, or an object with `lng` and `lat` or `lon` and `lat` properties.

## Example

```ts
let v1 = new TrimbleMaps.LngLat(-122.420679, 37.772537);
let v2 = [-122.420679, 37.772537];
let v3 = {lon: -122.420679, lat: 37.772537};
```
