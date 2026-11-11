---
title: "WeatherRadar Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/leaflet/layers/weatherradar-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:46.563Z"
---
# WeatherRadar Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `L.ALKMaps.Layer.WeatherRadar` layer is used to overlay live weather radar or satellite weather imagery on your map. There are two parameters that you can specify in the options object of your layer definition. The `display` parameter allows you to choose between the `radar` and `satellite` weather options. The `opacity` parameter allows you to specify the transparency of the weather imagery in the range of 0 to 1, 0 being completely transparent, 1 being opaque, and 0.5 being at 50% transparency. The opacity can be changed at any time using the layer’s `setOpacity` function.

### Radar

Setting the display parameter to “radar” will allow you to display radar weather data on your map.

```text
//L.ALKMaps.setApiKey("YourAPIKey");
var map;
var lon = -96,
  lat = 38,
  zoom = 4;

map = L.map("map", {
  center: [lat, lon],
  zoom: zoom
});

var baseLayer = L.ALKMaps.Layer.baseMap({
  region: "NA",
  dataset: "Current",
  style: "datalight"
});
map.addLayer(baseLayer);

var weather = L.ALKMaps.Layer.weatherRadar({
  display: "radar",
  opacity: 0.75
});
map.addLayer(weather);
```

## Satellite

Setting the display parameter to “satellite” will allow you to display satellite weather data on your map.

```text
//L.ALKMaps.setApiKey("YourAPIKey");
var map;
var lon = -96,
  lat = 38,
  zoom = 4;

map = L.map("map", {
  center: [lat, lon],
  zoom: zoom
});

var baseLayer = L.ALKMaps.Layer.baseMap({
  region: "NA",
  dataset: "Current",
  style: "datalight"
});
map.addLayer(baseLayer);

var weather = L.ALKMaps.Layer.weatherRadar({
  display: "satellite",
  opacity: 0.75
});
map.addLayer(weather);
```
