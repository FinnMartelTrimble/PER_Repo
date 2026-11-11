---
title: "Traffic"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/traffic/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:42:36.019Z"
---
# Traffic

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../versioned-guides/v4/v4-overview/index.md).

The display of traffic information is handled through the Traffic Layer. Once this layer is added to your map, it will display a traffic data overlay that is color coded to indicate the flow of traffic on the roads currently visible in the map.

In addition to real-time traffic data, the layer can be configured to show historical information base on a particular day of the week and time of day. This historical information can aid in planning and scheduling based on things like rush hour traffic patterns.

### Traffic Layer

The first step in creating a traffic overlay is to create a new Traffic layer object and add it to your map.

```js
var trafficLayer = new ALKMaps.Layer.Traffic("ALK LiveTraffic™", {}, {});
```

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map", {
  displayProjection: new ALKMaps.Projection("EPSG:4326")
});
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  { style: ALKMaps.STYLE.LIGHTNESS, region: "NA" },
  { displayInLayerSwitcher: false }
);
var trafficLayer = new ALKMaps.Layer.Traffic(
  "ALK LiveTraffic&trade;",
  { region: "NA" },
  {}
);
map.addLayers([layer, trafficLayer]);

var center = new ALKMaps.LonLat(-73.996009, 40.729567);
center.transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);

map.setCenter(center, 9);
```

### Regions

By default the traffic layer will default to the North America(“NA”), you change this by specifying the `region` property of the parameters object.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map", {
  displayProjection: new ALKMaps.Projection("EPSG:4326")
});
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  { style: ALKMaps.STYLE.LIGHTNESS, region: "EU" },
  { displayInLayerSwitcher: false }
);
var trafficLayer = new ALKMaps.Layer.Traffic(
  "ALK LiveTraffic&trade;",
  { region: "EU" },
  {}
);
map.addLayers([layer, trafficLayer]);

var center = new ALKMaps.LonLat(-0.12776, 51.50735);
center.transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);

map.setCenter(center, 9);
```

### Real-time Traffic

By default, the new traffic layer will display real-time traffic information based on the current traffic conditions for the area visible in the map.

### Historical Traffic

To pull historical traffic data for a specific day and time, you’ll need to set the appropriate parameters (`histDay`, `histTimeBin`, and `histTimeZone`) on the layer. This can be done by either passing in the parameters during the creation of the layer or by setting the parameters on an existing traffic layer and redrawing the layer.

To display the historical traffic data for a Tuesday at 7pm EDT, you would use the following code

```js
var trafficLayer = new ALKMaps.Layer.Traffic(
  "ALK LiveTraffic™",
  {
    histDay: "Tuesday",
    histTimeBin: 76,
    histTimeZone: "-04:00"
  },
  {}
);
```

### histDay

The `histDay` parameter is set to a string containing name of the day of the week. Valid values are:

-   `Monday`
-   `Tuesday`
-   `Wednesday`
-   `Thursday`
-   `Friday`
-   `Saturday`
-   `Sunday`

### histTimeBin

The `histTimeBin` parameter is set to an integer representing a 15-minute block of time during the day. There are a 96 total 15-minute time bins for the day beginning with midnight as 0. Valid values are integers from 0 to 95. Some common time bin values are:

-   `0` - 12am
-   `32` - 8am
-   `48` - 12pm
-   `68` - 5pm

### histTimeZone

The `histTimeZone` parameter is the offset from UTC for the time zone. If omitted, UTC is assumed. The colon between the hours and minutes is required. See [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Time_offsets_from_UTC) for more details. Some common time zone offsets are:

-   `-04:00` - Eastern Daylight Time
-   `-07:00` - Pacific Daylight Time
-   `-08:00` - Pacific Standard Time

You can modify an existing traffic layer’s historical traffic settings by manually setting the individual properties of the params object.

```js
trafficLayer.params.histDay = "Tuesday";
trafficLayer.params.histTimeBin = 76;
trafficLayer.params.histTimeZone = "-04:00";
trafficLayer.redraw();
```
