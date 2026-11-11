---
title: "TruckRestrictions Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/leaflet/layers/truckrestrictions-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:37.396Z"
---
# TruckRestrictions Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `L.ALKMaps.Layer.TruckRestrictions` layer allows you to display truck restrictions on your map. These restrictions include:

-   Road restrictions such as Auto Restricted, Truck Restricted, and Delivery Trucks Only
-   Size restrictions such as Max Height, Max Weight, Max Width, Max Length, Max Axles, and Has Trailer
-   Hazmat and Tunnel restrictions

Clicking the icon opens a pop-up message with details about the restrictions on that road link. You can set the `language` and `units` of measurement used in descriptions of restrictions. The available options are in the table below.

## Options

| Parameter | Data Type | Description |
| --- | --- | --- |
| `region` | string | The data region for truck restrictions. Valid values are:
`NA` - North America *(Default)*
`EU` - Europe |
| `language` | string | The language used in descriptions of restrictions. Valid values are:
`en` - English *(Default)*
`fr` - French
`es` - Spanish
`de` - German
`it` - Italian
`sv` - Swedish |
| `units` | int | The units used in restrictions. Valid values are:
`0` - British (Imperial) *(Default)*
`1` - Metric |

## Default Icons

| Category | Image |
| --- | --- |
| Road restrictions | ![Road Restrictions](https://developer.trimblemaps.com/maps-sdk/1.2/img/truck-restrictions-general.png) |
| Size restrictions | ![Size Restrictions](https://developer.trimblemaps.com/maps-sdk/1.2/img/truck-restrictions-dimension.png) |
| Hazmat restrictions | ![Hazmat Restrictions](https://developer.trimblemaps.com/maps-sdk/1.2/img/truck-restrictions-hazmat.png) |
| Multiple restrictions on a road link | ![Multiple Restrictions](https://developer.trimblemaps.com/maps-sdk/1.2/img/truck-restrictions-multiple.png) |

```text
// L.ALKMaps.setApiKey("YourAPIKey");
var map = L.map('map').setView([51.4810, 0.0470], 16);
var baseLayer = L.ALKMaps.Layer.baseMap({
  region: "EU",
  dataset: "PCM_EU",
  style: "TRANSPORTATION"
});
map.addLayer(baseLayer);
var restrictionsLayer = L.ALKMaps.Layer.truckRestrictions({
  region: "EU",
  language: "en",
  units: 0,
  dataset: "PCM_EU"
});
map.addLayer(restrictionsLayer);
```
