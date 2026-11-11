---
title: "WeatherAlerts Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/leaflet/layers/weatheralerts-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:42.438Z"
---
# WeatherAlerts Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `L.ALKMaps.Layer.WeatherAlerts` layer is used to overlay live weather alerts on your map. *(North America only)*If an alert is visible within the view-port, the legend item for the alert will have a border and background with the predefined color. Uncheck an alert legend item, and the alert will be invisible.

Inside the code, alert filters are updated and cached alerts are redrawn. Changing severity, urgency, or certainty options will update the filter and cause the alerts to be redrawn. As the result of this action, some of the alerts will be visible and others will be invisible. The “Get Alerts” button is used to get new alerts from the service. The layer and controls have been tested with Leaflet version 0.7.3 and 1.2.0.

```text
// L.ALKMaps.setApiKey("YourAPIKey");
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
// Use default configurations
var layer = L.ALKMaps.Layer.weatherAlerts()
  .addTo(map)
  .addAlerts();
var weatherAlertLegend = L.ALKMaps.Control.weatherAlertLegend({
  position: "bottomleft",
  // Other parameters
  layer: layer
});
map.addControl(weatherAlertLegend);
var weatherAlertOption = L.ALKMaps.Control.weatherAlertOption({
  position: "bottomright",
  layer: layer
});
map.addControl(weatherAlertOption);
```
