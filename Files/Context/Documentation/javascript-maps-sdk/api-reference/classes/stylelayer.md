---
title: "`abstract` StyleLayer"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/stylelayer/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:41:50.963Z"
---
# \`abstract\` StyleLayer

A base class for style layers

## Extends

-   [`Evented`](./evented.md)

## Extended by

-   [`CircleStyleLayer`](./circlestylelayer.md)
-   [`HeatmapStyleLayer`](./heatmapstylelayer.md)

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

[`Evented`](./evented.md).[`listens`](./evented.md#listens)

* * *

### off()

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`StyleLayer`](./stylelayer.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`StyleLayer`](./stylelayer.md)

#### Inherited from

[`Evented`](./evented.md).[`off`](./evented.md#off)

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

[`Evented`](./evented.md).[`on`](./evented.md#on)

* * *

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`StyleLayer`](./stylelayer.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`StyleLayer`](./stylelayer.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`Evented`](./evented.md).[`once`](./evented.md#once)

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`StyleLayer`](./stylelayer.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`StyleLayer`](./stylelayer.md)

#### Inherited from

[`Evented`](./evented.md).[`setEventedParent`](./evented.md#seteventedparent)
