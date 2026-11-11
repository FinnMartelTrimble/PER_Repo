---
title: "DragPanOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/dragpanoptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:44.727Z"
---
# DragPanOptions

> **DragPanOptions**: `object`

A [DragPanHandler](../classes/dragpanhandler.md) options object

## Type declaration

### deceleration?

> `optional` **deceleration**: `number`

the maximum value of the drag velocity.

#### Default Value

```ts
1400
```

### easing()?

> `optional` **easing**: (`t`: `number`) => `number`

easing function applied to `map.panTo` when applying the drag.

#### Default Value

```ts
bezier(0, 0, 0.3, 1)
```

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `t` | `number` | the easing function |

#### Returns

`number`

### linearity?

> `optional` **linearity**: `number`

factor used to scale the drag velocity

#### Default Value

```ts
0
```

### maxSpeed?

> `optional` **maxSpeed**: `number`

the rate at which the speed reduces after the pan ends.

#### Default Value

```ts
2500
```
