---
title: "Popups"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/popups/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:41:57.067Z"
---
# Popups

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../versioned-guides/v4/v4-overview/index.md).

Popups are small containers that can be opened and closed on the map. There are three main types of popups available. The base `Popup`, as well as `Anchored`, and `FramedCloud`.

### Popup

The base Popup places a rectangular container at the specified coordinates on the map.

```javascript
var map, layer;
var lon = -96,
  lat = 35,
  zoom = 5;
//ALKMaps.APIKey = "YOUR_KEY_HERE";
map = new ALKMaps.Map("map");
layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  {},
  { displayInLayerSwitcher: false }
);
map.addLayer(layer);
var lonLat = new ALKMaps.LonLat(lon, lat).transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
map.setCenter(lonLat, zoom);
var myPopup = new ALKMaps.Popup(
  "myPop",
  new ALKMaps.LonLat(-98, 36).transform(
    new ALKMaps.Projection("EPSG:4326"),
    map.getProjectionObject()
  ),
  new ALKMaps.Size(150, 100),
  "Popup Content",
  true
);
map.addPopup(myPopup);
```

The Popup constructor take up to 6 parameters to create a new popup.

| Parameter | Type/Values | Description |
| --- | --- | --- |
| `id` | `string` | A unique identifier for the popup |
| `lonlat` | `ALKMaps.LonLat` | The location on the map where the popup will be shown. |
| `contentSize` | `ALKMaps.Size` | The size of the popup in pixels. |
| `contentHTML` | `string` | An HTML string representing the content of the popup. |
| `closeBox` | `boolean` | Indicates whether the popup should be dismissable via a close icon. |
| `closeBoxCallback` | `function` | (Optional) Callback function that is called when the user dismisses the popup using the close icon. |

### Anchored

The Anchored Popup places a rectangular container at the specified coordinates on the map.

```javascript
var map, layer;
var lon = -96,
  lat = 35,
  zoom = 5;
//ALKMaps.APIKey = "YOUR_KEY_HERE";
map = new ALKMaps.Map("map");
layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  {},
  { displayInLayerSwitcher: false }
);
map.addLayer(layer);
var lonLat = new ALKMaps.LonLat(lon, lat).transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
map.setCenter(lonLat, zoom);
var myPopup = new ALKMaps.Popup.Anchored(
  "myPop",
  new ALKMaps.LonLat(-98, 36).transform(
    new ALKMaps.Projection("EPSG:4326"),
    map.getProjectionObject()
  ),
  new ALKMaps.Size(150, 100),
  "Popup Content",
  null,
  true
);
map.addPopup(myPopup);
```

The Anchored popup constructor takes the same parameters as Popup with the addition of an `anchor` parameter.

The `anchor` parameter takes an object which exposes a `size` and `offset` properly. This object will generally be an `ALKMaps.Icon`. If you are not using an icon to mark your location, the `anchor` parameter can be set to null.

### FramedCloud

The FramedCloud Popup places a rectangular container at the specified coordinates on the map.

```javascript
var map, layer;
var lon = -96, lat = 35, zoom = 5;
//ALKMaps.APIKey = "YOUR_KEY_HERE";
map = new ALKMaps.Map("map");
layer = new ALKMaps.Layer.BaseMap( "ALK Maps", {}, {displayInLayerSwitcher: false});
map.addLayer(layer);
var lonLat = new ALKMaps.LonLat(lon, lat).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject());
map.setCenter(lonLat, zoom);
var myPopup = new ALKMaps.Popup.FramedCloud(
  "myPop",
  new ALKMaps.LonLat(-98,36).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()),
  new ALKMaps.Size(200,150),
  "Popup Content",
  null,
  true);
map.addPopup(myPopup);
```

The FramedCloud popup constructor takes the same parameters as Popup with the addition of an `anchor` parameter.

The `anchor` parameter takes an object which exposes a `size` and `offset` properly. This object will generally be an `ALKMaps.Icon`. If you are not using an icon to mark your location, the `anchor` parameter can be set to null.

### SimplePopup

The arrow of a SimplePopup is always pointing down. The close box does not have a circle. The SimplePopup constructor takes id, lonlat, contentSize, contentHTML, offset, closeBox and closeBoxCallback as parameters.

```javascript
var map, layer;
var lon = -96,
  lat = 35,
  zoom = 5;
//ALKMaps.APIKey = "YOUR_KEY_HERE";
map = new ALKMaps.Map("map");
layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  {},
  { displayInLayerSwitcher: false }
);
map.addLayer(layer);
var lonLat = new ALKMaps.LonLat(lon, lat).transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
map.setCenter(lonLat, zoom);
var myPopup = new ALKMaps.Popup.SimplePopup(
  "myPop",
  new ALKMaps.LonLat(-96.78, 32.7).transform(
    new ALKMaps.Projection("EPSG:4326"),
    map.getProjectionObject()
  ),
  new ALKMaps.Size(160, 80),
  "Popup Content",
  null,
  true
);
map.addPopup(myPopup);
```
