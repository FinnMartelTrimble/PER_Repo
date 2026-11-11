---
title: "ImageSource"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/imagesource/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:38:34.667Z"
---
# ImageSource

A data source containing an image. (See the [Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/#sources-image) for detailed documentation of options.)

## Example

```ts
// add to map
map.addSource("some id", {
  type: "image",
  url: "https://example.com/images/foo.png",
  coordinates: [
    [-76.54, 39.18],
    [-76.52, 39.18],
    [-76.52, 39.17],
    [-76.54, 39.17],
  ],
});

// update coordinates
let mySource = map.getSource("some id");
mySource.setCoordinates([
  [-76.54335737228394, 39.18579907229748],
  [-76.52803659439087, 39.1838364847587],
  [-76.5295386314392, 39.17683392507606],
  [-76.54520273208618, 39.17876344106642],
]);

// update url and coordinates simultaneously
mySource.updateImage({
  url: "https://example.com/images/bar.png",
  coordinates: [
    [-76.54335737228394, 39.18579907229748],
    [-76.52803659439087, 39.1838364847587],
    [-76.5295386314392, 39.17683392507606],
    [-76.54520273208618, 39.17876344106642],
  ],
});

map.removeSource("some id"); // remove
```

## Extends

-   [`Evented`](./evented.md)

## Extended by

-   [`CanvasSource`](./canvassource.md)
-   [`VideoSource`](./videosource.md)

## Implements

-   [`Source`](../interfaces/source.md)

## Methods

### hasTransition()

> **hasTransition**(): `boolean`

True if the source has transition, false otherwise.

#### Returns

`boolean`

#### Implementation of

[`Source`](../interfaces/source.md).[`hasTransition`](../interfaces/source.md#hastransition)

* * *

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

### loadTile()

> **loadTile**(`tile`: [`Tile`](./tile.md)): `Promise`<`void`\>

This method does the heavy lifting of loading a tile. In most cases it will defer the work to the relevant worker source.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tile` | [`Tile`](./tile.md) | The tile to load |

#### Returns

`Promise`<`void`\>

#### Implementation of

[`Source`](../interfaces/source.md).[`loadTile`](../interfaces/source.md#loadtile)

* * *

### loaded()

> **loaded**(): `boolean`

True if the source is loaded, false otherwise.

#### Returns

`boolean`

#### Implementation of

[`Source`](../interfaces/source.md).[`loaded`](../interfaces/source.md#loaded)

* * *

### off()

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`ImageSource`](./imagesource.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`ImageSource`](./imagesource.md)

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

### onAdd()

> **onAdd**(`map`: [`Map`](./map.md)): `void`

This method is called when the source is added to the map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](./map.md) | The map instance |

#### Returns

`void`

#### Implementation of

[`Source`](../interfaces/source.md).[`onAdd`](../interfaces/source.md#onadd)

* * *

### onRemove()

> **onRemove**(): `void`

This method is called when the source is removed from the map.

#### Returns

`void`

#### Implementation of

[`Source`](../interfaces/source.md).[`onRemove`](../interfaces/source.md#onremove)

* * *

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`ImageSource`](./imagesource.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`ImageSource`](./imagesource.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`Evented`](./evented.md).[`once`](./evented.md#once)

* * *

### prepare()

> **prepare**(): `void`

Allows to execute a prepare step before the source is used.

#### Returns

`void`

#### Implementation of

[`Source`](../interfaces/source.md).[`prepare`](../interfaces/source.md#prepare)

* * *

### serialize()

> **serialize**(): `VideoSourceSpecification` | `ImageSourceSpecification` | [`CanvasSourceSpecification`](../type-aliases/canvassourcespecification.md)

#### Returns

`VideoSourceSpecification` | `ImageSourceSpecification` | [`CanvasSourceSpecification`](../type-aliases/canvassourcespecification.md)

A plain (stringifiable) JS object representing the current state of the source. Creating a source using the returned object as the `options` should result in a Source that is equivalent to this one.

#### Implementation of

[`Source`](../interfaces/source.md).[`serialize`](../interfaces/source.md#serialize)

* * *

### setCoordinates()

> **setCoordinates**(`coordinates`: [`Coordinates`](../type-aliases/coordinates.md)): `this`

Sets the image’s coordinates and re-renders the map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `coordinates` | [`Coordinates`](../type-aliases/coordinates.md) | Four geographical coordinates, represented as arrays of longitude and latitude numbers, which define the corners of the image. The coordinates start at the top left corner of the image and proceed in clockwise order. They do not have to represent a rectangle. |

#### Returns

`this`

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`ImageSource`](./imagesource.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`ImageSource`](./imagesource.md)

#### Inherited from

[`Evented`](./evented.md).[`setEventedParent`](./evented.md#seteventedparent)

* * *

### updateImage()

> **updateImage**(`options`: [`UpdateImageOptions`](../type-aliases/updateimageoptions.md)): `this`

Updates the image URL and, optionally, the coordinates. To avoid having the image flash after changing, set the `raster-fade-duration` paint property on the raster layer to 0.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | [`UpdateImageOptions`](../type-aliases/updateimageoptions.md) | The options object. |

#### Returns

`this`

## Properties

### id

> **id**: `string`

The id for the source. Must not be used by any existing source.

#### Implementation of

[`Source`](../interfaces/source.md).[`id`](../interfaces/source.md#id)

* * *

### maxzoom

> **maxzoom**: `number`

The maximum zoom level for the source.

#### Implementation of

[`Source`](../interfaces/source.md).[`maxzoom`](../interfaces/source.md#maxzoom)

* * *

### minzoom

> **minzoom**: `number`

The minimum zoom level for the source.

#### Implementation of

[`Source`](../interfaces/source.md).[`minzoom`](../interfaces/source.md#minzoom)

* * *

### tileSize

> **tileSize**: `number`

The tile size for the source.

#### Implementation of

[`Source`](../interfaces/source.md).[`tileSize`](../interfaces/source.md#tilesize)
