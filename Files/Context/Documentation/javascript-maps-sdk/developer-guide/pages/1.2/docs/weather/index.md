---
title: "Weather"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/weather/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:42:39.110Z"
---
# Weather

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../versioned-guides/v4/v4-overview/index.md).

### WeatherRadar Layer

The WeatherRadar layer allows you to display weather data overlayed on the current map. Using the `display` parameter, you can choose to display either `radar` or `satellite` weather data, or you can [choose from multiple specialized weather views](#other-display-options).

#### Radar

Setting the display parameter to “radar” will allow you to display radar weather data on your map.

```javascript
var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  { style: ALKMaps.STYLE.LIGHTNESS },
  { displayInLayerSwitcher: false }
);
map.addLayer(layer);
var radarLayer = new ALKMaps.Layer.WeatherRadar(
  "Radar",
  {
    display: "radar"
  },
  {
    opacity: 1
  }
);
map.addLayer(radarLayer);
var center = new ALKMaps.LonLat(-96, 38).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject());
map.setCenter(center, 4);
```

### Satellite

Setting the display parameter to “satellite” will allow you to display satellite weather data on your map.

```javascript
var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  { style: ALKMaps.STYLE.LIGHTNESS },
  { displayInLayerSwitcher: false }
);
map.addLayer(layer);
var cloudLayer = new ALKMaps.Layer.WeatherRadar(
  "Satellite",
  {
    display: "satellite"
  },
  {
    opacity: 0.5
  }
);
map.addLayer(cloudLayer);
var center = new ALKMaps.LonLat(-96, 38).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject());
map.setCenter(center, 4);
```

### Other Display Options

Other settings for the `display` parameter include:

| Parameter | Description | Example |
| --- | --- | --- |
| `satellite-infrared-color` | A satellite view with infrared color | ![Satellite With Color](../../img/sat-IR-color-us.png) |
| `tropical-cyclones-names` | Named cyclones | ![Tropical Cyclones](../../img/tropical-cyclones-names.png) |
| `stormcells` | Active storm cells throughout the U.S. | ![Storm Cells](../../img/stormcells.png) |
| `lightning-strikes` | Cloud-to-ground lightning strikes in the last 5 or 15 (default) minutes | ![Lightning Strikes](../../img/lightning-strikes.png) |
| `ftemperatures` | Forecast temperatures | ![Forecast Temperatures](../../img/ftemperatures.png) |
| `ftemperatures-max` | Forecast high temperatures | ![Forecast High Temperatures](../../img/max-temps.png) |
| `ftemperatures-min` | Forecast low temperatures | ![Forecast Low Temperatures](../../img/ftemperatures-min.png) |
| `fqsf-accum` | Forecast for snow accumulation | ![Snow Accumulation](../../img/f-snow-accum.png) |
| `fwind-speeds` | Forecast for wind speeds | ![Forecast Wind Speeds](../../img/fwind-speeds.png) |
| `wind-speeds` | Current wind speeds | ![Current Winds](../../img/winds.png) |
| `wind-dir` | Current wind direction | ![Wind Direction](../../img/winds-dir.png) |

(Weather data and images from [AERIS Weather](https://www.aerisweather.com/support/docs/aeris-maps/reference/map-layers/#all:radsat).)
