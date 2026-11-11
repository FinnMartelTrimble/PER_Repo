---
title: "Layers"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/leaflet/layers/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:42:52.386Z"
---
# Layers

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../versioned-guides/v4/v4-overview/index.md).

Layers provide a simpler means for overlaying data onto the map in a format that is viewable to the user. The ALK Maps plugin for Leaflet uses these layers to integrate the data returned from our services with Leaflet’s existing source code in way that allows the developer to seamlessly incorporate ALK Maps into any Leaflet script.

Layers can be added to the map in two different ways. One way is by adding your layer(s) on map initialization. First define the layers you plan on adding, and then pass them as an array (unless it is a single layer) in the layers parameter when defining your map.

```js
//L.ALKMaps.setApiKey("YourAPIKey");
var baseLayer = L.ALKMaps.Layer.baseMap({
  region: "NA",
  dataset: "Current",
  style: "ALKMaps.STYLE.TRANSPORTATION",
});
var routingLayer = L.ALKMaps.Layer.routing({});
var map = L.map("map", {
  layers: [baseLayer, routingLayer],
  center: [51.505, -0.09],
  zoom: 3,
});
```

The second method only permits you to add a single layer at a time, but can be done at any point in the code. Simply use the `addLayer` function of the `L.Map` class to add a layer, and the `removeLayer` function to remove a layer from the map.

```js
//L.ALKMaps.setApiKey("YourAPIKey");
var map = L.map("map", {
  center: [51.505, -0.09],
  zoom: 3,
});

var baseLayer = L.ALKMaps.Layer.baseMap({
  region: "NA",
  dataset: "Current",
  style: "ALKMaps.STYLE.TRANSPORTATION",
});
map.addLayer(baseLayer);
```

### BaseMap Layer

The `L.ALKMaps.Layer.BaseMap` layer provides the ALK Maps tiles used to display the map. For a more detailed explanation on the BaseMap layer please visit the [BaseMap Layer Page](./basemap-layer/index.md).

### Routing Layer

The `L.ALKMaps.Layer.Routing` layer has the ability to display multiple routes on the map in addition to retrieving various reports for each of those routes. For a more detailed explanation on the Routing layer please visit the [Routing Layer Page](./routing-layer/index.md).

### Traffic Layer

The `L.ALKMaps.Layer.Traffic` layer has the ability to display live or historical traffic data on the map. For a more detailed explanation on the Traffic layer please visit the [Traffic Layer Page](./traffic-layer/index.md).

### WeatherRadar Layer

The `L.ALKMaps.Layer.WeatherRadar` layer has the ability to overlay live weather radar or satellite weather imagery on your map. For a more detailed explanation on the WeatherRadar layer please visit the [WeatherRadar Layer Page](./weatherradar-layer/index.md).

### WeatherAlerts Layer

The `L.ALKMaps.Layer.WeatherAlerts` layer can be used to display weather alerts data provided by the National Weather Service. For a more detailed explanation on the WeatherAlerts layer please visit the [WeatherAlerts Layer Page](./weatheralerts-layer/index.md).
