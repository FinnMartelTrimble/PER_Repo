---
title: "Points of Interest (POI)"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/map-layers/points-of-interest/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:36:51.949Z"
---
# Points of Interest (POI)

POIs include truck stops, restaurants, repair shops and other services of interest to drivers. Icons that identify POIs can be hidden or displayed on the map. See our [truck stops example](https://developer.trimblemaps.com/maps-sdk/examples/truck-stops-poi-filter/).

![POI Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_poilayer.png)

Set the visibility of the POI layer.

```javascript
const pointsOfInterest = new TrimbleMaps.PointsOfInterest();
myMap.on("load", function () {
  pointsOfInterest.addTo(map);
});
```

Get the visibility of the POI layer.

```javascript
const poiVisible = pointsOfInterest.isVisible();
```

Toggle the visibility of the POI layer.

```javascript
pointsOfInterest.toggleVisibility();
```
