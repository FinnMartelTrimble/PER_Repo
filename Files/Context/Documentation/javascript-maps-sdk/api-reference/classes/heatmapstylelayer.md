---
title: "HeatmapStyleLayer"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/heatmapstylelayer/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:38:15.396Z"
---
# HeatmapStyleLayer

A style layer that defines a heatmap

## Extends

-   [`StyleLayer`](./stylelayer.md)

## Methods

### listens()

> **listens**(`type`: `string`): `boolean`

Returns a true if this instance of Evented or any forwardeed instances of Evented have a listener for the specified type.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type |

#### Returns

`boolean`

`true` if there is at least one registered listener for specified event type, `false` otherwise

#### Inherited from

[`StyleLayer`](./stylelayer.md).[`listens`](./stylelayer.md#listens)

* * *

### off()

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`HeatmapStyleLayer`](./heatmapstylelayer.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`HeatmapStyleLayer`](./heatmapstylelayer.md)

#### Inherited from

[`StyleLayer`](./stylelayer.md).[`off`](./stylelayer.md#off)

* * *

### on()

> **on**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): `this`

Adds a listener to a specified event type.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to add a listen for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired. The listener function is called with the data object passed to `fire`, extended with `target` and `type` properties. |

#### Returns

`this`

#### Inherited from

[`StyleLayer`](./stylelayer.md).[`on`](./stylelayer.md#on)

* * *

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`HeatmapStyleLayer`](./heatmapstylelayer.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`HeatmapStyleLayer`](./heatmapstylelayer.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`StyleLayer`](./stylelayer.md).[`once`](./stylelayer.md#once)

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`HeatmapStyleLayer`](./heatmapstylelayer.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`HeatmapStyleLayer`](./heatmapstylelayer.md)

#### Inherited from

[`StyleLayer`](./stylelayer.md).[`setEventedParent`](./stylelayer.md#seteventedparent)
