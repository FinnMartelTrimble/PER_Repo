---
title: "VectorTileSource"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/vectortilesource/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:43:42.374Z"
---
# VectorTileSource

A source containing vector tiles in [Mapbox Vector Tile format](https://docs.mapbox.com/vector-tiles/reference/). (See the [Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/) for detailed documentation of options.)

## Examples

```ts
map.addSource("some id", {
  type: "vector",
  url: "https://demotiles.maplibre.org/tiles/tiles.json",
});
```

```ts
map.addSource("some id", {
  type: "vector",
  tiles: ["https://d25uarhxywzl1j.cloudfront.net/v0.1/{z}/{x}/{y}.mvt"],
  minzoom: 6,
  maxzoom: 14,
});
```

```ts
map
  .getSource("some id")
  .setUrl("https://demotiles.maplibre.org/tiles/tiles.json");
```

```ts
map
  .getSource("some id")
  .setTiles(["https://d25uarhxywzl1j.cloudfront.net/v0.1/{z}/{x}/{y}.mvt"]);
```

## See

[Add a vector tile source](https://developer.trimblemaps.com/maps-sdk/examples/vector-source/)

## Extends

-   [`Evented`](./evented.md)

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

* * *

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

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`VectorTileSource`](./vectortilesource.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`VectorTileSource`](./vectortilesource.md)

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

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`VectorTileSource`](./vectortilesource.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`VectorTileSource`](./vectortilesource.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`Evented`](./evented.md).[`once`](./evented.md#once)

* * *

### serialize()

> **serialize**(): `VectorSourceSpecification`

#### Returns

`VectorSourceSpecification`

A plain (stringifiable) JS object representing the current state of the source. Creating a source using the returned object as the `options` should result in a Source that is equivalent to this one.

#### Implementation of

[`Source`](../interfaces/source.md).[`serialize`](../interfaces/source.md#serialize)

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`VectorTileSource`](./vectortilesource.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`VectorTileSource`](./vectortilesource.md)

#### Inherited from

[`Evented`](./evented.md).[`setEventedParent`](./evented.md#seteventedparent)

* * *

### setTiles()

> **setTiles**(`tiles`: `string`\[\]): `this`

Sets the source `tiles` property and re-renders the map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tiles` | `string`\[\] | An array of one or more tile source URLs, as in the TileJSON spec. |

#### Returns

`this`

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

* * *

### unloadTile()

> **unloadTile**(`tile`: [`Tile`](./tile.md)): `Promise`<`void`\>

Allows to unload a tile.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tile` | [`Tile`](./tile.md) | The tile to unload |

#### Returns

`Promise`<`void`\>

#### Implementation of

[`Source`](../interfaces/source.md).[`unloadTile`](../interfaces/source.md#unloadtile)

## Properties

### id

> **id**: `string`

The id for the source. Must not be used by any existing source.

#### Implementation of

[`Source`](../interfaces/source.md).[`id`](../interfaces/source.md#id)

* * *

### isTileClipped

> **isTileClipped**: `boolean`

`false` if tiles can be drawn outside their boundaries, `true` if they cannot.

#### Implementation of

[`Source`](../interfaces/source.md).[`isTileClipped`](../interfaces/source.md#istileclipped)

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

### reparseOverscaled

> **reparseOverscaled**: `boolean`

`true` if tiles should be sent back to the worker for each overzoomed zoom level, `false` if not.

#### Implementation of

[`Source`](../interfaces/source.md).[`reparseOverscaled`](../interfaces/source.md#reparseoverscaled)

* * *

### tileSize

> **tileSize**: `number`

The tile size for the source.

#### Implementation of

[`Source`](../interfaces/source.md).[`tileSize`](../interfaces/source.md#tilesize)
