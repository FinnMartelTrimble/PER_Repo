---
title: "Rail"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/variables/rail/"
section: "api-reference"
api_category: "variables"
sdk_version: null
fetched_at: "2026-11-03T23:51:23.198Z"
---
# Rail

> `const` **Rail**: `object`

Rail Service

## Type declaration

### getStations()

> **getStations**: (`options`: `RailStationRequest`) => [`Cancelable`](../type-aliases/cancelable.md)

The API for locating rail freight station(s) by SPLC code in the database. Up to one station in an array will be returned in this release.

#### Example

```ts
const railStationLocation = TrimbleMaps.Rail.getStations({
  splc: '344770000',
  callback: function(error, response) {
    if (error === null) {
      console.log('success', response);
    } else {
      console.log('failure', error)
    }
  }
});
```

#### Parameters

| Parameter | Type |
| --- | --- |
| `options` | `RailStationRequest` |

#### Returns

[`Cancelable`](../type-aliases/cancelable.md)

### postRoutePath()

> **postRoutePath**: (`options`: `RailRouteRequest`) => [`Cancelable`](../type-aliases/cancelable.md)

This API will generate the Lat/Lon route path.

#### Example

```ts
const request = TrimbleMaps.Rail.postRoutePath({
  stops: [{
    format: TrimbleMaps.Common.RailStationFormat.STATION_STATE,
    name: 'Denver CO',
    railroad: 'UP'
  },
  {
    format: TrimbleMaps.Common.RailStationFormat.STATION_STATE,
    name: 'Oakland CA',
    railroad: 'UP'
  }],
  options: {
    routingPreference: TrimbleMaps.Common.RailRoutePreference.PRACTICAL,
    terminalSwitching: true,
    amtrakRoutes: true,
    intermodalOnlyStations: true,
    distUnit: TrimbleMaps.Common.RailDistanceUnit.MILES
  },
  callback: function(error, response) {
    if (error === null) {
      console.log('success', response);
    } else {
      console.log('failure', error)
    }
  }
});
```

#### Parameters

| Parameter | Type |
| --- | --- |
| `options` | `RailRouteRequest` |

#### Returns

[`Cancelable`](../type-aliases/cancelable.md)
