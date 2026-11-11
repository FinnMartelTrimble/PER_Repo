---
title: "Evented"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/evented/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:37:38.146Z"
---
# Evented

Methods mixed in to other classes for event capabilities.

## Extended by

-   [`GeolocateControl`](./geolocatecontrol.md)
-   [`FullscreenControl`](./fullscreencontrol.md)
-   [`Route`](./route.md)
-   [`Popup`](./popup.md)
-   [`Marker`](./marker.md)
-   [`Style`](./style.md)
-   [`GeoJSONSource`](./geojsonsource.md)
-   [`ImageSource`](./imagesource.md)
-   [`RasterTileSource`](./rastertilesource.md)
-   [`VectorTileSource`](./vectortilesource.md)
-   [`StyleLayer`](./stylelayer.md)
-   [`ImageManager`](./imagemanager.md)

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

* * *

### off()

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`Evented`](./evented.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`Evented`](./evented.md)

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

* * *

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`Evented`](./evented.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`Evented`](./evented.md)

`this` or a promise if a listener is not provided

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`Evented`](./evented.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`Evented`](./evented.md)
