---
title: "WeatherRadar Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/openlayers/layers/weatherradar-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:39:25.629Z"
---
# WeatherRadar Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `alk.layer.WeatherRadarLayer` layer is used to overlay live weather radar imagery on your map. The `opacity` parameter allows you to specify the transparency of the weather imagery in the range of 0 to 1, 0 being completely transparent, 1 being opaque, and 0.5 being at 50% transparency. The opacity can be changed at any time using the layer’s `setOpacity` function.

```javascript
var base = new alk.layer.BaseMapLayer();
var radar = new alk.layer.WeatherRadarLayer({
  opacity: 0.75
});

var map = new ol.Map({
  target: 'map',
  layers: [base, radar],
  view: new ol.View({
    center: ol.proj.transform([-96, 38], alk.val.SRS.EPSG4326, alk.val.SRS.EPSG3857),
    zoom: 4
  }),
  controls: ol.control.defaults({
    attributionOptions: {
      collapsible: true
    }
  })
});
```
