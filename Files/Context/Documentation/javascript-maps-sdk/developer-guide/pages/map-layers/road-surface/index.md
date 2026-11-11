---
title: "Road Surface"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/map-layers/road-surface/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:36:55.914Z"
---
# Road Surface

The road surface layer allows you to display road surface conditions as a map tile overlay. *(North America only)* Once this layer is added, it will display a road surface data overlay that is color coded to indicate the flow of condition on the roads currently visible in the map.

The color legend for Road Surface map is as follows:

-   Not in range
-   Dry road
-   Wet road
-   Ice/snow
-   Mix water/snow
-   Dew
-   Melting snow
-   Frost
-   Icing rain

![Road Surface Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_roadsurfacelayer.png)

Get the visibility of the road surface layer.

```javascript
const roadSurfaceVisible = roadSurfaceLayer.isVisible();
```

Set the visibility of the road surface layer.

```javascript
const roadSurface = new TrimbleMaps.RoadSurface();
myMap.on("load", function () {
  roadSurfaceLayer.addTo(map);
});
```

Toggle the visibility of the road surface layer.

```javascript
roadSurfaceLayer.toggleVisibility();
```
