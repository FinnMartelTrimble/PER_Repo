---
title: "TrafficIncidents Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/openlayers/layers/trafficincidents-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:39:19.157Z"
---
# TrafficIncidents Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `alk.layer.TrafficIncidentsLayer` layer allows you to display current traffic incidents.

### Default Category Images

| Category | Image |
| --- | --- |
| `Traffic` | ![icon](../../../img/traffic_map_trafficjam.png) |
| `Accident` | ![icon](../../../img/traffic_map_accident.png) |
| `Weather` | ![icon](../../../img/traffic_map_weather.png) |
| `Roadworks` | ![icon](../../../img/traffic_map_construction.png) |
| `Default` | ![icon](../../../img/traffic_map_incident.png) |

```javascript
var baseMap = new alk.layer.BaseMapLayer();
var trafficIncidents = new alk.layer.TrafficIncidentsLayer();
var map = new ol.Map({
  target: 'map',
  layers: [baseMap, trafficIncidents],
  view: new ol.View({
    center: ol.proj.transform([-73.996, 40.729], alk.val.SRS.EPSG4326, alk.val.SRS.EPSG3857),
    zoom: 12
  })
});
```

### Clustering Incidents

```javascript
var baseMap = new alk.layer.BaseMapLayer();
var source = new ol.source.Cluster({
  source: new alk.source.TrafficIncidentsSource()
});
var trafficIncidents = new alk.layer.TrafficIncidentsLayer({
  source: source
});
var map = new ol.Map({
  target: 'map',
  layers: [baseMap, trafficIncidents],
  view: new ol.View({
  center: ol.proj.transform([-73.996, 40.729], alk.val.SRS.EPSG4326, alk.val.SRS.EPSG3857),
  zoom: 8
  })
});
```

### Displaying Popups

In order to have the popups/tooltips display on hover and/or click accordingly, you will need to define an `alk.interaction.TrafficIncidentPopupInteraction` interaction control.

```javascript
var baseMap = new alk.layer.BaseMapLayer();

var trafficIncidents = new alk.layer.TrafficIncidentsLayer();
var popupInteraction = new alk.interaction.TrafficIncidentPopupInteraction();

var map = new ol.Map({
target: 'map',
layers: [baseMap, trafficIncidents],
view: new ol.View({
center: ol.proj.transform([-73.996, 40.729], alk.val.SRS.EPSG4326, alk.val.SRS.EPSG3857),
zoom: 12
}),
interactions: ol.interaction.defaults().extend([popupInteraction])
});
```

```js
var baseMap = new alk.layer.BaseMapLayer();
var trafficIncidents = new alk.layer.TrafficIncidentsLayer();
var popupInteraction = new alk.interaction.TrafficIncidentPopupInteraction();
var map = new ol.Map({
  target: "map",
  layers: [baseMap, trafficIncidents],
  view: new ol.View({
    center: ol.proj.transform(
      [-73.996, 40.729],
      alk.val.SRS.EPSG4326,
      alk.val.SRS.EPSG3857
    ),
    zoom: 12
  }),
  interactions: ol.interaction.defaults().extend([popupInteraction])
});
```
