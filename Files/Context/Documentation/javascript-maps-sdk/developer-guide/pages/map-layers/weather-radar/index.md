---
title: "Weather Radar"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/map-layers/weather-radar/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:37:41.977Z"
---
# Weather Radar

The Weather Radar layer displays current precipitation events using a gradation of colors that indicate rain and snow.

![Radar Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_radarlayer.png)

Set the visibility of the weather radar layer.

```javascript
const weatherRadar = new TrimbleMaps.WeatherRadar();
myMap.on("load", function () {
  weatherRadar.addTo(map);
});
```

Get the visibility of the weather radar layer.

```javascript
const radarVisible = weatherRadar.isVisible();
```

Toggle the visibility of the weather radar layer.

```javascript
weatherRadar.toggleVisibility();
```

### Radar map legend

Weather radar is shown in decibels (dBZ). dBZ values increase as precipitation becomes more intense.

| Type | Legend |
| --- | --- |
| Rain (dBZ) |
![Radar rain](https://developer.trimblemaps.com/maps-sdk/img/legend-radar-rain.svg)

 |
| Ice (dBZ) |

![Radar ice](https://developer.trimblemaps.com/maps-sdk/img/legend-radar-ice.svg)

 |
| Snow (dBZ) |

![Radar snow](https://developer.trimblemaps.com/maps-sdk/img/legend-radar-snow.svg)

 |
