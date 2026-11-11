---
title: "Traffic"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/map-layers/traffic/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:23.293Z"
---
# Traffic

The Traffic layer displays an overlay that is color coded to indicate the flow of traffic on the roads. Traffic is only visible at zoom levels greater than 9. The higher the zoom level the more zoomed in you are on the map.

![Traffic Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_trafficlayer.png)

Set the visibility of the traffic layer.

```javascript
const trafficLayer = new TrimbleMaps.Traffic();
myMap.on("load", function () {
  trafficLayer.addTo(map);
});
```

Get the visibility of the traffic layer.

```javascript
const trafficVisible = trafficLayer.isVisible();
```

Toggle the visibility of the traffic layer.

```javascript
trafficLayer.toggleVisibility();
```

### Traffic layer color codes

<table style="width:30%"><tbody><tr><td class="w-50" style="width:50%"><strong dir="ltr">Open</strong></td><td style="width:50%;background-color:#2c9c24"><br></td></tr><tr><td class="w-50" style="width:50%"><strong>Light Traffic</strong></td><td style="width:50%;background-color:#fb951b"><br></td></tr><tr><td class="w-50" style="width:50%"><strong>Heavy Traffic</strong></td><td style="width:50%;background-color:#e40205"><br></td></tr><tr><td class="w-50" style="width:50%"><strong>Road Closed</strong></td><td style="width:50%;background-color:#333"><br></td></tr></tbody></table>
