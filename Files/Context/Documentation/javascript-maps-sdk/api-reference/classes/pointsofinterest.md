---
title: "PointsOfInterest"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/pointsofinterest/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:40:20.890Z"
---
# PointsOfInterest

Points of Interest Content Layer

## Param

Options

## Extends

-   [`ContentBase`](./contentbase.md)

## Methods

### addTo()

> **addTo**(`map`: [`Map`](./map.md)): [`PointsOfInterest`](./pointsofinterest.md)

Add the layer to a map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](./map.md) | Map. The map. |

#### Returns

[`PointsOfInterest`](./pointsofinterest.md)

-   PointsOfInterest. `this`

#### Overrides

[`ContentBase`](./contentbase.md).[`addTo`](./contentbase.md#addto)

* * *

### isVisible()

> **isVisible**(): `boolean`

Returns true if the layer is enabled. Visibility of layer content may be affected by other factors, such as zoom level.

#### Returns

`boolean`

-   boolean. A boolean indicating the visibility of the layer.

#### Overrides

[`ContentBase`](./contentbase.md).[`isVisible`](./contentbase.md#isvisible)

* * *

### remove()

> **remove**(): [`PointsOfInterest`](./pointsofinterest.md)

Remove the layer from a map.

#### Returns

[`PointsOfInterest`](./pointsofinterest.md)

-   PointsOfInterest. `this`

#### Overrides

[`ContentBase`](./contentbase.md).[`remove`](./contentbase.md#remove)

* * *

### setVisibility()

> **setVisibility**(`isVisible`: `boolean`): [`PointsOfInterest`](./pointsofinterest.md)

Set the visibility of the layer. Visibility of layer content may be affected by other factors, such as zoom level.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `isVisible` | `boolean` | boolean. A boolean indicating the visibility of the layer. |

#### Returns

[`PointsOfInterest`](./pointsofinterest.md)

-   PointsOfInterest. `this`

#### Overrides

[`ContentBase`](./contentbase.md).[`setVisibility`](./contentbase.md#setvisibility)

* * *

### toggleVisibility()

> **toggleVisibility**(): [`PointsOfInterest`](./pointsofinterest.md)

Toggle the visibility of the layer. Visibility of layer content may be affected by other factors, such as zoom level.

#### Returns

[`PointsOfInterest`](./pointsofinterest.md)

-   PointsOfInterest. `this`

#### Overrides

[`ContentBase`](./contentbase.md).[`toggleVisibility`](./contentbase.md#togglevisibility)
