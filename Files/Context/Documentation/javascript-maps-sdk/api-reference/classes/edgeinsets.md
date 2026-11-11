---
title: "EdgeInsets"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/edgeinsets/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:37:24.968Z"
---
# EdgeInsets

An `EdgeInset` object represents screen space padding applied to the edges of the viewport. This shifts the apprent center or the vanishing point of the map. This is useful for adding floating UI elements on top of the map and having the vanishing point shift as UI elements resize.

## Methods

### getCenter()

> **getCenter**(`width`: `number`, `height`: `number`): `Point`

Utility method that computes the new apprent center or vanishing point after applying insets. This is in pixels and with the top left being (0.0) and +y being downwards.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `width` | `number` | the width |
| `height` | `number` | the height |

#### Returns

`Point`

the point

* * *

### interpolate()

> **interpolate**(`start`: [`EdgeInsets`](./edgeinsets.md) | [`PaddingOptions`](../type-aliases/paddingoptions.md), `target`: [`PaddingOptions`](../type-aliases/paddingoptions.md), `t`: `number`): [`EdgeInsets`](./edgeinsets.md)

Interpolates the inset in-place. This maintains the current inset value for any inset not present in `target`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `start` | [`EdgeInsets`](./edgeinsets.md) | [`PaddingOptions`](../type-aliases/paddingoptions.md) | interpolation start |
| `target` | [`PaddingOptions`](../type-aliases/paddingoptions.md) | interpolation target |
| `t` | `number` | interpolation step/weight |

#### Returns

[`EdgeInsets`](./edgeinsets.md)

the insets

* * *

### toJSON()

> **toJSON**(): [`PaddingOptions`](../type-aliases/paddingoptions.md)

Returns the current state as json, useful when you want to have a read-only representation of the inset.

#### Returns

[`PaddingOptions`](../type-aliases/paddingoptions.md)

state as json

## Properties

### bottom

> **bottom**: `number`

#### Default Value

```ts
0
```

* * *

### left

> **left**: `number`

#### Default Value

* * *

### right

> **right**: `number`

#### Default Value

* * *

### top

> **top**: `number`

#### Default Value
