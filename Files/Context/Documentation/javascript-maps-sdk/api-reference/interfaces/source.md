---
title: "Source"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/interfaces/source/"
section: "api-reference"
api_category: "interfaces"
sdk_version: null
fetched_at: "2026-11-03T23:48:59.842Z"
---
# Source

The `Source` interface must be implemented by each source type, including “core” types (`vector`, `raster`, `video`, etc.) and all custom, third-party types.

**Event** `data` - Fired with `{dataType: 'source', sourceDataType: 'metadata'}` to indicate that any necessary metadata has been loaded so that it’s okay to call `loadTile`; and with `{dataType: 'source', sourceDataType: 'content'}` to indicate that the source data has changed, so that any current caches should be flushed.

## Methods

### abortTile()?

> `optional` **abortTile**(`tile`: [`Tile`](../classes/tile.md)): `Promise`<`void`\>

Allows to abort a tile loading.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tile` | [`Tile`](../classes/tile.md) | The tile to abort |

#### Returns

`Promise`<`void`\>

* * *

### fire()

> **fire**(`event`: [`Event`](../classes/event.md)): `unknown`

An ability to fire an event to all the listeners, see [Evented](../classes/evented.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event` | [`Event`](../classes/event.md) | The event to fire |

#### Returns

`unknown`

* * *

### hasTile()?

> `optional` **hasTile**(`tileID`: [`OverscaledTileID`](../classes/overscaledtileid.md)): `boolean`

True is the tile is part of the source, false otherwise.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tileID` | [`OverscaledTileID`](../classes/overscaledtileid.md) | The tile ID |

#### Returns

`boolean`

* * *

### hasTransition()

> **hasTransition**(): `boolean`

True if the source has transition, false otherwise.

#### Returns

`boolean`

* * *

### loadTile()

> **loadTile**(`tile`: [`Tile`](../classes/tile.md)): `Promise`<`void`\>

This method does the heavy lifting of loading a tile. In most cases it will defer the work to the relevant worker source.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tile` | [`Tile`](../classes/tile.md) | The tile to load |

#### Returns

`Promise`<`void`\>

* * *

### loaded()

> **loaded**(): `boolean`

True if the source is loaded, false otherwise.

#### Returns

`boolean`

* * *

### onAdd()?

> `optional` **onAdd**(`map`: [`Map`](../classes/map.md)): `void`

This method is called when the source is added to the map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](../classes/map.md) | The map instance |

#### Returns

`void`

* * *

### onRemove()?

> `optional` **onRemove**(`map`: [`Map`](../classes/map.md)): `void`

This method is called when the source is removed from the map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](../classes/map.md) | The map instance |

#### Returns

`void`

* * *

### prepare()?

> `optional` **prepare**(): `void`

Allows to execute a prepare step before the source is used.

#### Returns

`void`

* * *

### serialize()

> **serialize**(): `any`

#### Returns

`any`

A plain (stringifiable) JS object representing the current state of the source. Creating a source using the returned object as the `options` should result in a Source that is equivalent to this one.

* * *

### unloadTile()?

> `optional` **unloadTile**(`tile`: [`Tile`](../classes/tile.md)): `Promise`<`void`\>

Allows to unload a tile.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `tile` | [`Tile`](../classes/tile.md) | The tile to unload |

#### Returns

`Promise`<`void`\>

## Properties

### attribution?

> `optional` **attribution**: `string`

The attribution for the source.

* * *

### id

> **id**: `string`

The id for the source. Must not be used by any existing source.

* * *

### isTileClipped?

> `optional` **isTileClipped**: `boolean`

`false` if tiles can be drawn outside their boundaries, `true` if they cannot.

* * *

### maxzoom

> **maxzoom**: `number`

The maximum zoom level for the source.

* * *

### minzoom

> **minzoom**: `number`

The minimum zoom level for the source.

* * *

### reparseOverscaled?

> `optional` **reparseOverscaled**: `boolean`

`true` if tiles should be sent back to the worker for each overzoomed zoom level, `false` if not.

* * *

### roundZoom?

> `optional` **roundZoom**: `boolean`

`true` if zoom levels are rounded to the nearest integer in the source data, `false` if they are floor-ed to the nearest integer.

* * *

### tileSize

> **tileSize**: `number`

The tile size for the source.
