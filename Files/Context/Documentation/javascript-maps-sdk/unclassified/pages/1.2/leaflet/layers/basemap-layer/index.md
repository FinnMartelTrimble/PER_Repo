---
title: "BaseMap Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/leaflet/layers/basemap-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:12.618Z"
---
# BaseMap Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `L.ALKMaps.Layer.BaseMap` layer is used to display the ALK Maps tiles in your map container. The four parameters of the BaseMap layer are `region`, `dataset`, `style`, and `attribution`. These parameters will be explained in further detail later in this page.

```text
//L.ALKMaps.setApiKey("YourAPIKey");
var map;
var lon = -86.78,
  lat = 36.16,
  zoom = 10;

map = L.map("map", {
center: [lat, lon],
zoom: zoom
});

var baseLayer = L.ALKMaps.Layer.baseMap({
region: "NA",
dataset: "Current",
style: "TRANSPORTATION"
});
map.addLayer(baseLayer);
```

## Map Styles

Map styles are there to provide the visual styling for the map. See the chart below for examples of each style.

| Enumeration | Example |
| --- | --- |
| `ALKMaps.STYLE.TRANSPORTATION` | ![Transportation Map Style](../../../img/map_style_transportation.png) |
| `ALKMaps.STYLE.DATALIGHT` | ![Data Light Map Style](../../../img/map_style_datalight.png) |
| `ALKMaps.STYLE.DATADARK` | ![Data Dark Map Style](../../../img/map_style_datadark.png) |
| `ALKMaps.STYLE.BASIC` | ![Basic Map Style](../../../img/map_style_basic.png) |
| `ALKMaps.STYLE.SATELLITE`
You can choose a satellite image provider by setting the `imgsrc` parameter. Values other than `Default` require a premium add-on license. `Sat1`(DigitalGlobal) is a premium satellite option that provides Trimble Maps curated satellite images and tiles, when available.

Other premium options include `Sat2` (DigitalGlobeConsumer), `Sat3` (DigitalGlobeTrueCurrency), `Sat4` (DigitalGlobeColorConsumer), `Sat5` (DigitalGlobeAPIVivid), and `Sat6` (DigitalGlobeAPIRecent).

**Sample Code**
```js
var baseLayer = L.ALKMaps.Layer.baseMap({
style: ALKMaps.STYLE.SATELLITE,
imgsrc: "sat1"
});
```

 | ![Satellite Map Style](../../../img/map_style_satellite.png) |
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

```text
//L.ALKMaps.setApiKey("YourAPIKey");
var map;
var lon = -86.78,
  lat = 36.16,
  zoom = 10;

map = L.map("map", {
center: [lat, lon],
zoom: zoom
});

var baseLayer = L.ALKMaps.Layer.baseMap({
region: "NA",
dataset: "Current",
style: ALKMaps.STYLE.DATALIGHT
});
map.addLayer(baseLayer);
```

You may change the style using the BaseMap layer’s `setStyle` function.

```js
baseLayer.setStyle("basic");
```

You may change map overlay styles using the BaseMap layer’s `drawergroups` option.

```js
// Add drawer groups in the constructor.
var baseLayer = L.ALKMaps.Layer.baseMap({
  drawergroups: ALKMaps.CONTENT.COMMERCIAL
});

// Other ways to modify drawer groups
// Add drawer groups.
baseLayer.addContent(ALKMaps.CONTENT.BORDERS);

// Remove drawer groups.
baseLayer.removeContent(ALKMaps.CONTENT.COMMERCIAL);

// Replace existing drawers with default drawers.
baseLayer.setContent(ALKMaps.CONTENT.DEFAULT);

// Available drawer groups:
// ALKMaps.CONTENT.CITIES
// ALKMaps.CONTENT.LABELS
// ALKMaps.CONTENT.ROADS
// ALKMaps.CONTENT.COMMERCIAL
// ALKMaps.CONTENT.BORDERS
// ALKMaps.CONTENT.AREAS
// ALKMaps.CONTENT.DEFAULT
```

## Regions

For those who have access, you may view tiles from different data regions and datasets all around the world. The different options for both region and dataset are shown in the table below.

| Parameter | Type/Values | Description |
| --- | --- | --- |
| `region` | `[NA | EU | OC | SA | AS | AF | ME]`
NA: North America
EU: Europe
OC: Australia
SA: South America
AF: Africa
ME: Middle East
AS: Asia | This parameter is optional. If `region` is not set, it will default to the appropriate region based on your map data licensing. |
| `dataset` | `[Current | PCM_EU | PCM_OC | PCM_SA |   PCM_AF | PCM_ME | PCM_IN | PCM_SE]`

Default: `Current` | Current: NA/Current
PCM\_EU: Europe
PCM\_OC: Australia
PCM\_SA: South America
PCM\_AF: Africa
PCM\_ME: Middle East
PCM\_IN: India
PCM\_SE: South East Asia |

```text
//L.ALKMaps.setApiKey("YourAPIKey");
var map;
var lon = -45,
  lat = -22,
  zoom = 4;

map = L.map("map", {
  center: [lat, lon],
  zoom: zoom
});

var baseLayer = L.ALKMaps.Layer.baseMap({
  region: "SA",
  dataset: "PCM_SA",
  style: "TRANSPORTATION"
});
map.addLayer(baseLayer);
```

You can also change both the region and dataset by using the BaseMap layer’s `setRegion` and `setDataset` functions respectively.

```js
baseLayer.setRegion("EU");
baseLayer.setDataset("PCM_EU");
```
