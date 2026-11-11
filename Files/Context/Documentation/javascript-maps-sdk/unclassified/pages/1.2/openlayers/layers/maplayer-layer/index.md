---
title: "MapLayer Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/openlayers/layers/maplayer-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:52.021Z"
---
# MapLayer Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `alk.layer.MapLayer` layer is used to display the ALK Maps tiles in your map container. The parameters of this function will be explained in further detail later in this page.

### Map Styles

Map styles are there to provide the visual styling for the map. See the chart below for examples of each style.

| Enumeration | Example |
| --- | --- |
| `ALKMaps.STYLE.TRANSPORTATION` | ![Transportation Map Style](../../../img/map_style_transportation.png) |
| `ALKMaps.STYLE.DATALIGHT` | ![Data Light Map Style](../../../img/map_style_datalight.png) |
| `ALKMaps.STYLE.DATADARK` | ![Data Dark Map Style](../../../img/map_style_datadark.png) |
| `ALKMaps.STYLE.BASIC` | ![Basic Map Style](../../../img/map_style_basic.png) |
| `ALKMaps.STYLE.SATELLITE` | ![Satellite Map Style](../../../img/map_style_satellite.png) |
| `ALKMaps.STYLE.TERRAIN` | ![Terrain Map Style](../../../img/map_style_terrain.png) |
| `ALKMaps.STYLE.DEFAULT`
Deprecated This style redirects to `ALKMaps.STYLE.TRANSPORTATION`.

 | ![Default Map Style](../../../img/map_style_transportation.png) |
| `ALKMaps.STYLE.CLASSIC`

Deprecated This style redirects to `ALKMaps.STYLE.TRANSPORTATION`.

 | ![Classic Map Style](../../../img/map_style_transportation.png) |
| `ALKMaps.STYLE.MONOCHROME`

Deprecated This style redirects to `ALKMaps.STYLE.DATALIGHT`.

 | ![Monochrome Map Style](../../../img/map_style_datalight.png) |
| `ALKMaps.STYLE.ROADATLAS`

Deprecated This style redirects to `ALKMaps.STYLE.TRANSPORTATION`.

 | ![Road Atlas Map Style](../../../img/map_style_transportation.png) |
| `ALKMaps.STYLE.CONTEMPORARY`

Deprecated This style redirects to `ALKMaps.STYLE.DATADARK`.

 | ![Contemporary Map Style](../../../img/map_style_datadark.png) |
| `ALKMaps.STYLE.SMOOTH`

Deprecated This style redirects to `ALKMaps.STYLE.DATALIGHT`.

 | ![Smooth Map Style](../../../img/map_style_datalight.png) |
| `ALKMaps.STYLE.LIGHTNESS`

Deprecated This style redirects to `ALKMaps.STYLE.DATALIGHT`.

 | ![Lightness Map Style](../../../img/map_style_datalight.png) |
| `ALKMaps.STYLE.NIGHT`

Deprecated This style redirects to `ALKMaps.STYLE.DATADARK`.

 | ![Night Map Style](../../../img/map_style_datadark.png) |
