---
title: "ContentBase"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/contentbase/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:36:37.819Z"
---
# ContentBase

Content Layer Base Class

## Extended by

-   [`CustomRoad`](./customroad.md)
-   [`PointsOfInterest`](./pointsofinterest.md)
-   [`RoadSurface`](./roadsurface.md)
-   [`Traffic`](./traffic.md)
-   [`TrafficCamera`](./trafficcamera.md)
-   [`TrafficIncident`](./trafficincident.md)
-   [`TruckRestriction`](./truckrestriction.md)
-   [`WeatherAlert`](./weatheralert.md)
-   [`WeatherCloud`](./weathercloud.md)
-   [`WeatherRadar`](./weatherradar.md)

## Implements

-   `ContentInterface`

## Methods

### addTo()

> **addTo**(`map`: [`Map`](./map.md)): [`ContentBase`](./contentbase.md)

Add the layer to a map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](./map.md) | \*. The map |

#### Returns

[`ContentBase`](./contentbase.md)

this

#### Implementation of

`ContentInterface.addTo`

* * *

### isVisible()

> **isVisible**(): `boolean`

Returns true if the layer is enabled. Visibility of layer content may be affected by other factors, such as zoom level.

#### Returns

`boolean`

-   boolean. A boolean indicating the visibility of the layer.

#### Implementation of

`ContentInterface.isVisible`

* * *

### remove()

> **remove**(): [`ContentBase`](./contentbase.md)

Remove the layer from the map.

#### Returns

[`ContentBase`](./contentbase.md)

this

#### Implementation of

`ContentInterface.remove`

* * *

### setVisibility()

> **setVisibility**(`isVisible`: `boolean`): [`ContentBase`](./contentbase.md)

Set the visibility of the layer. Visibility of layer content may be affected by other factors, such as zoom level.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `isVisible` | `boolean` | boolean. A boolean indicating the visibility of the layer. |

#### Returns

[`ContentBase`](./contentbase.md)

-   ContentBase. `this`

#### Implementation of

`ContentInterface.setVisibility`

* * *

### toggleVisibility()

> **toggleVisibility**(): [`ContentBase`](./contentbase.md)

Toggle the visibility of the layer. Visibility of layer content may be affected by other factors, such as zoom level.

#### Returns

[`ContentBase`](./contentbase.md)

-   ContentBase. `this`

#### Implementation of

`ContentInterface.toggleVisibility`
