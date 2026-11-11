---
title: "OpenLayers Plugin"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/openlayers/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:48:19.172Z"
---
# OpenLayers Plugin

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../versioned-guides/v4/v4-overview/index.md).

### Getting Started

This documentation outlines the structure and features of the ALK Maps plugin for the [OpenLayers](https://openlayers.org) API.

**OpenLayers Version Support** The ALK Maps plugin is tested with version 4.6.4 of OpenLayers. Support for other versions of OpenLayers cannot be guaranteed.

```html
<script src="https://maps.alk.com/api/1.3/ol.js"></script>
<script src="https://maps.alk.com/api/1.3/alkmaps.js"></script>
```

You will also need to add a div element for the map. The id of this element will be used when you define your map.

```html
<div id="map"></div>
```

Make sure to define the height of the map element as well.

```html
<style>
  #map {
    width: 100%;
    height: 500px;
  }
</style>
```

### The API Key

In order for the toolkit to work properly, you declare a variable containing your API key before calling any objects in the toolkit.

```js
alk.defaults.setApiKey('YOUR_KEY_HERE');`
```

### The Map

Before we can move onto any of the plugin’s features you will need to create the map object.

```js
var map = new ol.Map({
  target: 'map',
  layers: [new alk.layer.MapLayer()]
  view: new ol.View({
    center: ol.proj.transform([51.505, -0.09], alk.val.SRS.EPSG4326, alk.val.SRS.EPSG3857),
    zoom: 13
  })
});
```

### A Basic Map

Here is an example of a basic map and the code used to create it.

```javascript
var lon = -97.2,
  lat = 35.5,
  zoom = 8;

var map = new ol.Map({
  target: "map",
  layers: [
    new alk.layer.MapLayer({
      style: alk.val.Style.Default
    })
  ],
  view: new ol.View({
    center: ol.proj.transform(
      [lon, lat],
      alk.val.SRS.EPSG4326,
      alk.val.SRS.EPSG3857
    ),
    zoom: zoom
  }),
  controls: ol.control.defaults({
    attributionOptions: {
      collapsible: true
    }
  })
});
```

For further documentation on how to use OpenLayers and its features, please visit the [OpenLayers website](https://openlayers.org/)
