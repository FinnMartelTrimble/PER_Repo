---
title: "WeatherAlerts Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/openlayers/layers/weatheralerts-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:39:22.632Z"
---
# WeatherAlerts Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `alk.layer.WeatherAlertsLayer` layer is used to overlay live weather alerts on your map. *(North America only)*

```javascript
var baseMap = new alk.layer.BaseMapLayer({
  sourceOptions: {
    serviceOptions: {
      style: alk.val.Style.Monochrome
    }
  }
});
var weatherAlerts = new alk.layer.WeatherAlertsLayer();

var map = new ol.Map({
  target: "map",
  layers: [baseMap, weatherAlerts],
  view: new ol.View({
    center: ol.proj.transform(
      [-96, 38],
      alk.val.SRS.EPSG4326,
      alk.val.SRS.EPSG3857
    ),
    zoom: 4
  })
});

var currentPopup;
map.on("click", function(evt) {
  if (currentPopup) {
    map.removeOverlay(currentPopup);
  }
  // Returns the first feature with a weatherAlert.
  var feature = map.forEachFeatureAtPixel(evt.pixel, function(feature) {
    if (feature.get("weatherAlert")) {
      return feature;
    }
  });

  if (feature) {
    var alert = feature.get("weatherAlert");
    var popup = new alk.overlay.WeatherAlertPopup({
      autoPan: true,
      weatherAlert: alert
    });
    map.addOverlay(popup);
    popup.setPosition(evt.coordinate);
    currentPopup = popup;
    $(popup.closeElement).on("click", function() {
      this.blur();
      popup.setPosition(undefined);
      map.removeOverlay(popup);
    });
  }
});
```
