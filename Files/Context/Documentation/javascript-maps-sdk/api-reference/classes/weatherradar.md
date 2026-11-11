---
title: "WeatherRadar"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/weatherradar/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:44:27.381Z"
---
# WeatherRadar

Weather Radar Content Layer

## Param

Options

## Extends

-   [`ContentBase`](./contentbase.md)

## Methods

### addTo()

> **addTo**(`map`: [`Map`](./map.md)): [`WeatherRadar`](./weatherradar.md)

Add the layer to a map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](./map.md) | Map. The map. |

#### Returns

[`WeatherRadar`](./weatherradar.md)

-   WeatherRadar. `this`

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

> **remove**(): [`WeatherRadar`](./weatherradar.md)

Remove the layer from a map.

#### Returns

[`WeatherRadar`](./weatherradar.md)

-   WeatherRadar. `this`

#### Overrides

[`ContentBase`](./contentbase.md).[`remove`](./contentbase.md#remove)

* * *

### setVisibility()

> **setVisibility**(`isVisible`: `boolean`): [`WeatherRadar`](./weatherradar.md)

Set the visibility of the layer. Visibility of layer content may be affected by other factors, such as zoom level.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `isVisible` | `boolean` | boolean. A boolean indicating the visibility of the layer. |

#### Returns

[`WeatherRadar`](./weatherradar.md)

-   WeatherRadar. `this`

#### Overrides

[`ContentBase`](./contentbase.md).[`setVisibility`](./contentbase.md#setvisibility)

* * *

### toggleVisibility()

> **toggleVisibility**(): [`WeatherRadar`](./weatherradar.md)

Toggle the visibility of the layer. Visibility of layer content may be affected by other factors, such as zoom level.

#### Returns

[`WeatherRadar`](./weatherradar.md)

-   WeatherRadar. `this`

#### Overrides

[`ContentBase`](./contentbase.md).[`toggleVisibility`](./contentbase.md#togglevisibility)
