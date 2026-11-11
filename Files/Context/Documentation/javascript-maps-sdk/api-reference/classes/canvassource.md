---
title: "CanvasSource"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/canvassource/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:36:14.549Z"
---
# CanvasSource

A data source containing the contents of an HTML canvas. See [CanvasSourceSpecification](../type-aliases/canvassourcespecification.md) for detailed documentation of options.

## Example

```ts
// add to map
map.addSource('some id', {
   type: 'canvas',
   canvas: 'idOfMyHTMLCanvas',
   animate: true,
   coordinates: [
       [-76.54, 39.18],
       [-76.52, 39.18],
       [-76.52, 39.17],
       [-76.54, 39.17]
   ]
});

// update
let mySource = map.getSource('some id');
mySource.setCoordinates([
    [-76.54335737228394, 39.18579907229748],
    [-76.52803659439087, 39.1838364847587],
    [-76.5295386314392, 39.17683392507606],
    [-76.54520273208618, 39.17876344106642]
]);

map.removeSource('some id');  // remove
```

## Extends

-   [`ImageSource`](./imagesource.md)

## Methods

### getCanvas()

> **getCanvas**(): `HTMLCanvasElement`

Returns the HTML `canvas` element.

#### Returns

`HTMLCanvasElement`

The HTML `canvas` element.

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

[`ImageSource`](./imagesource.md).[`listens`](./imagesource.md#listens)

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

#### Inherited from

[`ImageSource`](./imagesource.md).[`loadTile`](./imagesource.md#loadtile)

* * *

### loaded()

> **loaded**(): `boolean`

True if the source is loaded, false otherwise.

#### Returns

`boolean`

#### Inherited from

[`ImageSource`](./imagesource.md).[`loaded`](./imagesource.md#loaded)

* * *

### off()

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`CanvasSource`](./canvassource.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`CanvasSource`](./canvassource.md)

#### Inherited from

[`ImageSource`](./imagesource.md).[`off`](./imagesource.md#off)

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

[`ImageSource`](./imagesource.md).[`on`](./imagesource.md#on)

* * *

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`CanvasSource`](./canvassource.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`CanvasSource`](./canvassource.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`ImageSource`](./imagesource.md).[`once`](./imagesource.md#once)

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

#### Inherited from

[`ImageSource`](./imagesource.md).[`setCoordinates`](./imagesource.md#setcoordinates)

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`CanvasSource`](./canvassource.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`CanvasSource`](./canvassource.md)

#### Inherited from

[`ImageSource`](./imagesource.md).[`setEventedParent`](./imagesource.md#seteventedparent)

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

#### Inherited from

[`ImageSource`](./imagesource.md).[`updateImage`](./imagesource.md#updateimage)

## Properties

### id

> **id**: `string`

The id for the source. Must not be used by any existing source.

#### Inherited from

[`ImageSource`](./imagesource.md).[`id`](./imagesource.md#id)

* * *

### maxzoom

> **maxzoom**: `number`

The maximum zoom level for the source.

#### Inherited from

[`ImageSource`](./imagesource.md).[`maxzoom`](./imagesource.md#maxzoom)

* * *

### minzoom

> **minzoom**: `number`

The minimum zoom level for the source.

#### Inherited from

[`ImageSource`](./imagesource.md).[`minzoom`](./imagesource.md#minzoom)

* * *

### pause()

> **pause**: () => `void`

Disables animation. The map will display a static copy of the canvas image.

#### Returns

`void`

* * *

### play()

> **play**: () => `void`

Enables animation. The image will be copied from the canvas to the map on each frame.

#### Returns

`void`

* * *

### tileSize

> **tileSize**: `number`

The tile size for the source.

#### Inherited from

[`ImageSource`](./imagesource.md).[`tileSize`](./imagesource.md#tilesize)
