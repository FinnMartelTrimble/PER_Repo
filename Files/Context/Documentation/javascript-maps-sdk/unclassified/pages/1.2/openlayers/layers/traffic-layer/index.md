---
title: "Traffic Layer"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/openlayers/layers/traffic-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:39:14.513Z"
---
# Traffic Layer

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `alk.layer.TrafficLayer` layer is used to display live or historical traffic data on the map. Traffic is color coded to indicate the severity of the traffic on a particular road. Green meaning light or no traffic, yellow for medium traffic, and red indicating the heaviest traffic.

The available options for this layer are explained in the table below.

| Parameter | Type/Values | Description |
| --- | --- | --- |
| `region` | `String` | Data region for the traffic data. Default: `NA` |
| `histDay` | `String` | The histDay parameter is set to a string containing name of the day of the week. Valid values are:
-   `Monday`
-   `Tuesday`
-   `Wednesday`
-   `Thursday`
-   `Friday`
-   `Saturday`
-   `Sunday`

Default: `null` |
| `histTimeBin` | `String` | The histTimeBin parameter is set to an integer representing a 15 minute block of time during the day. There are a 96 total 15 minute time bins for the day beginning with midnight as 0. Valid values are integers from 0 to 95. Some common time bin values are:

-   `0` - 12am
-   `32` - 8am
-   `48` - 12pm
-   `68` - 5pm

Default: `null` |
| `histTimeZone` | `String` | The histTimeZone parameter is the offset from UTC for the time zone. If omitted, UTC is assumed. The colon between the hours and minutes is required. See [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Time_offsets_from_UTC) for more details. Some common time zone offsets are:

-   `-04:00` - Eastern Daylight Time
-   `-07:00` - Pacific Daylight Time
-   `-08:00` - Pacific Standard Time

Default: `null` |
| `opacity` | `number` | The opacity of the layer. Default: `0.5` |

```javascript
var base = new alk.layer.BaseMapLayer({
  sourceOptions: {
    serviceOptions: {
      style: alk.val.Style.Monochrome
    }
  }
});
var traffic = new alk.layer.TrafficLayer({
  opacity: 0.75
});
var map = new ol.Map({
  target: 'map',
  layers: [base, traffic],
  view: new ol.View({
    center: ol.proj.transform([-74.0, 40.75], alk.val.SRS.EPSG4326, alk.val.SRS.EPSG3857),
    zoom: 10
  }),
  controls: ol.control.defaults({
    attributionOptions: {
      collapsible: true
    }
  })
});
```

### Historical Traffic

To pull historical traffic data for a specific day and time, you’ll need to set the appropriate parameters (histDay, histTimeBin, and histTimeZone) on the layer.

To display the historical traffic data for a Tuesday at 7pm EDT, you would use the following code

```javascript
var base = new alk.layer.BaseMapLayer({
  sourceOptions: {
    serviceOptions: {
      style: alk.val.Style.Monochrome
    }
  }
});
var traffic = new alk.layer.TrafficLayer({
  opacity: 0.75,
  sourceOptions:{
    serviceOptions:{
      histDay: "Tuesday",
      histTimeBin: 76,
      histTimeZone: "-04:00"
    }
  }
});
var map = new ol.Map({
  target: 'map',
  layers: [base, traffic],
  view: new ol.View({
    center: ol.proj.transform([-74.0, 40.75], alk.val.SRS.EPSG4326, alk.val.SRS.EPSG3857),
    zoom: 10
  }),
  controls: ol.control.defaults({
    attributionOptions: {
      collapsible: true
    }
  })
});
```

### Regions

By default the traffic layer will default to the North America(“NA”), you can change this by specifying the region property of the parameters object.

```javascript
var base = new alk.layer.BaseMapLayer({
  sourceOptions: {
    serviceOptions: {
      dataset: "PCM_EU",
      region: "EU",
      style: alk.val.Style.Lightness
    }
  }
});
var traffic = new alk.layer.TrafficLayer({
  opacity: 0.75,
  sourceOptions:{
    serviceOptions:{
      region: "EU"
    }
  }
});
var map = new ol.Map({
  target: 'map',
  layers: [base, traffic],
  view: new ol.View({
    center: ol.proj.transform([-0.12776, 51.50735], alk.val.SRS.EPSG4326, alk.val.SRS.EPSG3857),
    zoom: 9
  }),
  controls: ol.control.defaults({
    attributionOptions: {
      collapsible: true
    }
  })
});
```
