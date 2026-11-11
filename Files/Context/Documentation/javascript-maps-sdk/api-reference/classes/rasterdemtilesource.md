---
title: "RasterDEMTileSource"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/rasterdemtilesource/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:40:36.976Z"
---
# RasterDEMTileSource

A source containing raster DEM tiles (See the [Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/) for detailed documentation of options.) This source can be used to show hillshading and 3D terrain

## Example

```ts
map.addSource("raster-dem-source", {
  type: "raster-dem",
  url: "https://demotiles.maplibre.org/terrain-tiles/tiles.json",
  tileSize: 256,
});
```

## See

[3D Terrain](../../examples/pages/3d-terrain/index.md)

## Extends

-   [`RasterTileSource`](./rastertilesource.md)

## Implements

-   [`Source`](../interfaces/source.md)

## Methods

### abortTile()

> **abortTile**(`tile`: [`Tile`](./tile.md)): `Promise`<`void`\>

Allows to abort a tile loading.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tile` | [`Tile`](./tile.md) | The tile to abort |

#### Returns

`Promise`<`void`\>

#### Implementation of

[`Source`](../interfaces/source.md).[`abortTile`](../interfaces/source.md#aborttile)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`abortTile`](./rastertilesource.md#aborttile)

* * *

### hasTile()

> **hasTile**(`tileID`: [`OverscaledTileID`](./overscaledtileid.md)): `boolean`

True is the tile is part of the source, false otherwise.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tileID` | [`OverscaledTileID`](./overscaledtileid.md) | The tile ID |

#### Returns

`boolean`

#### Implementation of

[`Source`](../interfaces/source.md).[`hasTile`](../interfaces/source.md#hastile)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`hasTile`](./rastertilesource.md#hastile)

* * *

### hasTransition()

> **hasTransition**(): `boolean`

True if the source has transition, false otherwise.

#### Returns

`boolean`

#### Implementation of

[`Source`](../interfaces/source.md).[`hasTransition`](../interfaces/source.md#hastransition)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`hasTransition`](./rastertilesource.md#hastransition)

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

[`RasterTileSource`](./rastertilesource.md).[`listens`](./rastertilesource.md#listens)

* * *

### loaded()

> **loaded**(): `boolean`

True if the source is loaded, false otherwise.

#### Returns

`boolean`

#### Implementation of

[`Source`](../interfaces/source.md).[`loaded`](../interfaces/source.md#loaded)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`loaded`](./rastertilesource.md#loaded)

* * *

### off()

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`RasterDEMTileSource`](./rasterdemtilesource.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`RasterDEMTileSource`](./rasterdemtilesource.md)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`off`](./rastertilesource.md#off)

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

[`RasterTileSource`](./rastertilesource.md).[`on`](./rastertilesource.md#on)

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

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`onAdd`](./rastertilesource.md#onadd)

* * *

### onRemove()

> **onRemove**(): `void`

This method is called when the source is removed from the map.

#### Returns

`void`

#### Implementation of

[`Source`](../interfaces/source.md).[`onRemove`](../interfaces/source.md#onremove)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`onRemove`](./rastertilesource.md#onremove)

* * *

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`RasterDEMTileSource`](./rasterdemtilesource.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`RasterDEMTileSource`](./rasterdemtilesource.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`once`](./rastertilesource.md#once)

* * *

### serialize()

> **serialize**(): `RasterSourceSpecification` | `RasterDEMSourceSpecification`

#### Returns

`RasterSourceSpecification` | `RasterDEMSourceSpecification`

A plain (stringifiable) JS object representing the current state of the source. Creating a source using the returned object as the `options` should result in a Source that is equivalent to this one.

#### Implementation of

[`Source`](../interfaces/source.md).[`serialize`](../interfaces/source.md#serialize)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`serialize`](./rastertilesource.md#serialize)

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`RasterDEMTileSource`](./rasterdemtilesource.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`RasterDEMTileSource`](./rasterdemtilesource.md)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`setEventedParent`](./rastertilesource.md#seteventedparent)

* * *

### setTiles()

> **setTiles**(`tiles`: `string`\[\]): `this`

Sets the source `tiles` property and re-renders the map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tiles` | `string`\[\] | An array of one or more tile source URLs, as in the raster tiles spec (See the [Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/) |

#### Returns

`this`

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`setTiles`](./rastertilesource.md#settiles)

* * *

### setUrl()

> **setUrl**(`url`: `string`): `this`

Sets the source `url` property and re-renders the map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `url` | `string` | A URL to a TileJSON resource. Supported protocols are `http:` and `https:`. |

#### Returns

`this`

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`setUrl`](./rastertilesource.md#seturl)

## Properties

### id

> **id**: `string`

The id for the source. Must not be used by any existing source.

#### Implementation of

[`Source`](../interfaces/source.md).[`id`](../interfaces/source.md#id)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`id`](./rastertilesource.md#id)

* * *

### maxzoom

> **maxzoom**: `number`

The maximum zoom level for the source.

#### Implementation of

[`Source`](../interfaces/source.md).[`maxzoom`](../interfaces/source.md#maxzoom)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`maxzoom`](./rastertilesource.md#maxzoom)

* * *

### minzoom

> **minzoom**: `number`

The minimum zoom level for the source.

#### Implementation of

[`Source`](../interfaces/source.md).[`minzoom`](../interfaces/source.md#minzoom)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`minzoom`](./rastertilesource.md#minzoom)

* * *

### roundZoom

> **roundZoom**: `boolean`

`true` if zoom levels are rounded to the nearest integer in the source data, `false` if they are floor-ed to the nearest integer.

#### Implementation of

[`Source`](../interfaces/source.md).[`roundZoom`](../interfaces/source.md#roundzoom)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`roundZoom`](./rastertilesource.md#roundzoom)

* * *

### tileSize

> **tileSize**: `number`

The tile size for the source.

#### Implementation of

[`Source`](../interfaces/source.md).[`tileSize`](../interfaces/source.md#tilesize)

#### Inherited from

[`RasterTileSource`](./rastertilesource.md).[`tileSize`](./rastertilesource.md#tilesize)
