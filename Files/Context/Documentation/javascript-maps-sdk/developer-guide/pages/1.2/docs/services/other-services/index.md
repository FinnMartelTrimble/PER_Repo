---
title: "Other Surfaces"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/services/other-services/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:37:49.059Z"
---
# Other Surfaces

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

### Weather Alerts

You can now use the Weather Alerts service to get weather alerts from the National Weather Service intersecting with a given bounding box, point, or route path using the `ALKMaps.Services.weatherAlerts` function. *(North America only)*

Please Note: Only one geometry can be processed per request, if multiple geometries are provided you will receive an error.

```js
ALKMaps.Services.weatherAlerts({
  point: [-75.7, 40.9],
  urgency: "Severe",
  success: function(resp) {},
  failure: function(resp) {}
});
```
