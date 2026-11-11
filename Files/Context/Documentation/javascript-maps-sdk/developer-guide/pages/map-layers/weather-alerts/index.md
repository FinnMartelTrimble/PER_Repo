---
title: "Weather Alerts"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/map-layers/weather-alerts/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:37:35.051Z"
---
# Weather Alerts

The Weather Alerts layer displays overlays for various types of weather alerts. *(North America only)* The controls listed below can be used to interact with the Weather Alerts layer.

![Weather Alert Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_walayer.png)

Set the visibility of the weather alert layer.

```javascript
const weatherAlert = new TrimbleMaps.WeatherAlert();
myMap.on("load", function () {
  weatherAlert.addTo(map);
});
```

Get the visibility of the weather alert layer.

```javascript
const weatherAlertVisible = weatherAlert.isVisible();`
```

Toggle the visibility of the weather alert layer.

```javascript
weatherAlert.toggleVisibility();
```

### Weather Alert Click Control

The click control makes the weather alerts on the map clickable. A popup with alert details is shown when the alert is clicked.

![Weather Alert Click Control](https://developer.trimblemaps.com/maps-sdk/img/guide_waclickcontrol.png)

```javascript
var ctrl = new TrimbleMaps.WeatherAlertClickControl();
myMap.addControl(ctrl);
```

### Weather Alert Legend Control

*(Deprecated in v3.12. Use `WeatherAlertFilterControl`)*

```javascript
var ctrl = new TrimbleMaps.WeatherAlertLegendControl();
myMap.addControl(ctrl);
```

### Weather Alert Filter Control

![Weather Alert Filter Control](https://developer.trimblemaps.com/maps-sdk/img/guide_wafiltercontrol.png)

```javascript
var ctrl = new TrimbleMaps.WeatherAlertFilterControl();
myMap.addControl(ctrl);
```

The Weather Alert Filter control can also accept parameters to set the filters and control visibility.

| Parameter | Type | Description |
| --- | --- | --- |
| `severity` |
```
string
```

 | Default: `All`
Filters results based on the alert severity.

-   `All`
-   `Extreme`
-   `Severe`
-   `Moderate`
-   `Minor`
-   `Unknown`

 |
| `urgency` |  | Default: `All`
Filters results based on the alert urgency.

-   `All`
-   `Immediate`
-   `Expected`
-   `Future`
-   `Past`
-   `Unknown`

 |
| `certainty` |  | Default: `All`
Filters results based on the alert certainty.

-   `All`
-   `Observed`
-   `Likely`
-   `Possible`
-   `Unlikely`
-   `Unknown`

 |
| `eventNames` |

```
array
```

 | Array of event names. |
| `isVisible` |

```
boolean
```

 | Default: `true`
Controls the visibility of the selection controls. |

```javascript
var ctrl = new TrimbleMaps.WeatherAlertFilterControl({
  severity: "Moderate",
  isVisible: false,
});
myMap.addControl(ctrl);
```
