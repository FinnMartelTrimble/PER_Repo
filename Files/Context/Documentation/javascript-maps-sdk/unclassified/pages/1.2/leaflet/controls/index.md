---
title: "Controls"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/leaflet/controls/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:42:46.775Z"
---
# Controls

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../versioned-guides/v4/v4-overview/index.md).

The ALK Maps controls extend the [Leaflet Control](https://leafletjs.com/reference.html#control). Controls can be added to the map by calling the Leaflet map object [addControl](https://leafletjs.com/reference.html#map-addcontrol) method.

```js
//L.ALKMaps.setApiKey("YourAPIKey");
var baseLayer = L.ALKMaps.Layer.baseMap({
  region: "NA",
  dataset: "Current",
  style: "ALKMaps.STYLE.TRANSPORTATION"
});
var map = L.map("map", {
  layers: [baseLayer],
  center: [51.505, -0.09],
  zoom: 3
});
var singleSearchControl = L.ALKMaps.Control.singleSearch({
  position: "topleft"
  // Other parameters
});
map.addControl(singleSearchControl);
```

### SingleSearch Control

The `L.ALKMaps.Control.SingleSearch` control provides a single box for all search types. The user does not need to manually specify how the query should be broken down. For a more detailed explanation on the SingleSearch control please visit the [SingleSearch Control](./singlesearch/index.md) page.
