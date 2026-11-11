---
title: "ImageManager"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/imagemanager/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:38:26.726Z"
---
# ImageManager

ImageManager does three things:

1.  Tracks requests for icon images from tile workers and sends responses when the requests are fulfilled.
2.  Builds a texture atlas for pattern images.
3.  Rerenders renderable images once per frame

These are disparate responsibilities and should eventually be handled by different classes. When we implement data-driven support for `*-pattern`, we’ll likely use per-bucket pattern atlases, and that would be a good time to refactor this.

## Extends

-   [`Evented`](./evented.md)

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

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`ImageManager`](./imagemanager.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`ImageManager`](./imagemanager.md)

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

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`ImageManager`](./imagemanager.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`ImageManager`](./imagemanager.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`Evented`](./evented.md).[`once`](./evented.md#once)

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`ImageManager`](./imagemanager.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`ImageManager`](./imagemanager.md)

#### Inherited from

[`Evented`](./evented.md).[`setEventedParent`](./evented.md#seteventedparent)

## Properties

### requestors

> **requestors**: `object`\[\]

This is used to track requests for images that are not yet available. When the image is loaded, the requestors will be notified.
