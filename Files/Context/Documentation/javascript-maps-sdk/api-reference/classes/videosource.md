---
title: "VideoSource"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/videosource/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:43:53.123Z"
---
# VideoSource

A data source containing video. (See the [Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/#sources-video) for detailed documentation of options.)

## Example

```ts
// add to map
map.addSource("some id", {
  type: "video",
  url: [
    "https://www.mapbox.com/blog/assets/baltimore-smoke.mp4",
    "https://www.mapbox.com/blog/assets/baltimore-smoke.webm",
  ],
  coordinates: [
    [-76.54, 39.18],
    [-76.52, 39.18],
    [-76.52, 39.17],
    [-76.54, 39.17],
  ],
});

// update
let mySource = map.getSource("some id");
mySource.setCoordinates([
  [-76.54335737228394, 39.18579907229748],
  [-76.52803659439087, 39.1838364847587],
  [-76.5295386314392, 39.17683392507606],
  [-76.54520273208618, 39.17876344106642],
]);

map.removeSource("some id"); // remove
```

## See

[Add a video](../../examples/pages/video-on-a-map/index.md)

Note that when rendered as a raster layer, the layer’s `raster-fade-duration` property will cause the video to fade in. This happens when playback is started, paused and resumed, or when the video’s coordinates are updated. To avoid this behavior, set the layer’s `raster-fade-duration` property to `0`.

## Extends

-   [`ImageSource`](./imagesource.md)

## Methods

### getVideo()

> **getVideo**(): `HTMLVideoElement`

Returns the HTML `video` element.

#### Returns

`HTMLVideoElement`

The HTML `video` element.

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

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`VideoSource`](./videosource.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`VideoSource`](./videosource.md)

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

### onRemove()

> **onRemove**(): `void`

This method is called when the source is removed from the map.

#### Returns

`void`

#### Inherited from

[`ImageSource`](./imagesource.md).[`onRemove`](./imagesource.md#onremove)

* * *

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`VideoSource`](./videosource.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`VideoSource`](./videosource.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`ImageSource`](./imagesource.md).[`once`](./imagesource.md#once)

* * *

### pause()

> **pause**(): `void`

Pauses the video.

#### Returns

`void`

* * *

### play()

> **play**(): `void`

Plays the video.

#### Returns

`void`

* * *

### prepare()

> **prepare**(): `this`

Sets the video’s coordinates and re-renders the map.

#### Returns

`this`

#### Overrides

[`ImageSource`](./imagesource.md).[`prepare`](./imagesource.md#prepare)

* * *

### seek()

> **seek**(`seconds`: `number`): `void`

Sets playback to a timestamp, in seconds.

#### Parameters

| Parameter | Type |
| --- | --- |
| `seconds` | `number` |

#### Returns

`void`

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

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`VideoSource`](./videosource.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`VideoSource`](./videosource.md)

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

### tileSize

> **tileSize**: `number`

The tile size for the source.

#### Inherited from

[`ImageSource`](./imagesource.md).[`tileSize`](./imagesource.md#tilesize)
