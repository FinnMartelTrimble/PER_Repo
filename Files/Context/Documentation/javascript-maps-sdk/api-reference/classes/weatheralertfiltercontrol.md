---
title: "WeatherAlertFilterControl"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/weatheralertfiltercontrol/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:44:14.447Z"
---
# WeatherAlertFilterControl

The `WeatherAlertFilterControl` adds the ability to filter the weather alerts.

## Param

Object

## Example

```ts
const weatherAlertFilterControl = TrimbleMaps.WeatherAlertFilterControl();
map.addControl(weatherAlertFilterControl, 'top-left');
```

## Extends

-   `FilterControlBase`

## Methods

### getFilter()

> **getFilter**(): `any`\[\]

Gets filter.

#### Returns

`any`\[\]

-   Array. Filters
