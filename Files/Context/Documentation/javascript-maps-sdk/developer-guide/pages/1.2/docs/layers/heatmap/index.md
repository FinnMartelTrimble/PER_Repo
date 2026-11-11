---
title: "HeatMap"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/layers/heatmap/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:36:50.843Z"
---
# HeatMap

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The ALKMaps.Layer.HeatMap layer can be used to generate heat maps from a list of points. A color gradient is used to display these points based on the density and proximity between the individual points. The options for this layer are explained in the table below.

```js
var heatMap = new ALKMaps.Layer.HeatMap("Heat Map Layer", {});
```

| Option | Type | Description/Values |
| --- | --- | --- |
| `points` | `Array<ALKMaps.LonLat>` | The list of points used to generate the heat map. The list can also be set, changed, or added to at any time after the layer has been initialized. |
| `pointRadius` | `Number` | The radius used when rendering the individual points.
Default: 10 |
| `opacity` | `Number` | The opacity of the heat map in the range of 0-1 where 0 is invisible and 1 is completely opaque.
Default: 0.7 |
| `colorGradient` | `Array<Number,String>` | An array of \[step value, hexadecimal color notation\] pairs ranging from 0-1, used to colorize the intensity mask of the heat map. For instance a step value of \[1,"#FF0000"\], would result in the centers of all points and all areas of the map that are densely populated with points to be red. A step value pair of \[0.1,"#FF0000"\], would instead cause the edges of the heat map to be red. |

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";
var map = new ALKMaps.Map("map", {
  displayProjection: new ALKMaps.Projection("EPSG:4326")
});
var layer = new ALKMaps.Layer.BaseMap("ALK Maps", {
  style: ALKMaps.STYLE.LIGHTNESS,
  region: "NA"
});
var center = new ALKMaps.LonLat(-74.2, 40.5);
center.transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
map.setCenter(center, 7);
map.addControl(new ALKMaps.Control.MousePosition());
//points is an array of ALKMaps.LonLat locations stored in an external script for readability.
points = ALKMaps.LonLat.transformArray(
  points,
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
var heatMap = new ALKMaps.Layer.HeatMap("Heat Map", {
  points: points
});
map.addLayers([layer, heatMap]);
```

### Heat Map Editing/Customization

As mentioned previously, the points used to render the heat map can be changed at any time. The setPoints function takes in an array of `ALKMaps.LonLat` objects as its only parameter, this array will replace any existing points being used for the heat map. The `addPoints` function also takes in an array of `ALKMaps.LonLat` objects, but instead this array will be appended to the existing list of points. And finally the clearPoints function will simply remove any existing points from the layer.

In addition to being able to alter the points, the `pointRadius`, `opacity`, and `colorGradient` options can be changed using the `updateOptions` function.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";
var map = new ALKMaps.Map("map", {});
var layer = new ALKMaps.Layer.BaseMap("ALK Maps", {
  style: ALKMaps.STYLE.LIGHTNESS,
  region: "NA"
});
var center = new ALKMaps.LonLat(-74.2, 40.5).transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
map.setCenter(center, 7);

var heatMap = new ALKMaps.Layer.HeatMap("Heat Map", {
  legendControlVisible: true
});
map.addLayers([layer, heatMap]);
//points is an array of ALKMaps.LonLat locations stored in an external script for readability.
points = ALKMaps.LonLat.transformArray(
  points,
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);

heatMap.setPoints(points);
heatMap.updateOptions({
  pointRadius: 15,
  opacity: 0.85,
  colorGradient: [
    [0.2, "#0000ff"],
    [0.5, "#00ffff"],
    [0.6, "#00ff00"],
    [0.95, "#ffff00"],
    [1, "#ff0000"]
  ]
});
```
