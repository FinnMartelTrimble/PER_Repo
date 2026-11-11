---
title: "DriveTime"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/layers/drivetime/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:36:43.832Z"
---
# DriveTime

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `ALKMaps.Layer.DriveTime` layer can be used to create an isochrone map representing the drivable distance from a center point within the given time constraint.

### Add A Polygon

A new drive time polygon can be added your `ALKMaps.Layer.DriveTime` layer using the `addDriveTimePolygon` function. The parameters for this function are mapped out in the table below.

Please note that projection of the `ALKMaps.Layer.DriveTime` layer is inherited from the base layer, so the projection of the `ALKMaps.LonLat` used for the center of the polygon must be in the same projection.

| Parameter | Type | Description/Values |
| --- | --- | --- |
| `center` | `ALKMaps.LonLat` | The center point of the polygon. |
| `minutes` | `Number` | Driving time in minutes from the specified center point. Can be a maximum of 30 minutes. |
| `style` | `Object` | Optional object containing styling properties for the polygon. |
| `framePolygon` | `Boolean` | If true, the map will be zoomed to the bounds of the newly added polygon.
Default: true |
| `options` | `Object` | Optional object containing the region and any routing or truck options. By default region will be inherited from the base layer. |
| `success` | `Function` | Callback function called after a successful response is received from the service. The parameter passed in will be the id of the newly added polygon. |
| `failure` | `Function` | Callback function triggered on service error. |

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map", {});
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  { style: ALKMaps.STYLE.LIGHTNESS, region: "NA" },
  { displayInLayerSwitcher: false }
);

var center = new ALKMaps.LonLat(-74.655522, 40.367494).transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
map.setCenter(center, 10);

var driveTime = new ALKMaps.Layer.DriveTime("Drive Time Polygons", {});
map.addLayers([layer, driveTime]);

driveTime.addDriveTimePolygon({
  center: center,
  minutes: 5,
  style: {
    fillColor: "#0000AA",
    fillOpacity: 0.5,
    strokeColor: "#0000AA",
    strokeWidth: 3
  },
  success: function(id) {
    var polyId = id;
  }
});
```

### Remove A Polygon

The `removeDriveTimePolygon` function can be used to remove an existing polygon from the layer by providing the id of the polygon. The polygon’s id can be obtained from the parameter in the user defined success callback function of `addDriveTimePolygon`.

```js
var id = "ALKMaps.Feature.Vector_248";
driveTime.removeDriveTimePolygon(id);
```
