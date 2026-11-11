---
title: "MapDataEvent"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/mapdataevent/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:11.610Z"
---
# MapDataEvent

> **MapDataEvent**: `object`

A `MapDataEvent` object is emitted with the `data` and `dataloading` events. Possible values for `dataType`s are:

-   `'source'`: The non-tile data associated with any source
-   `'style'`: The [style](https://developer.trimblemaps.com/maps-sdk/style-spec/) used by the map

Possible values for `sourceDataType`s are:

-   `'metadata'`: indicates that any necessary source metadata has been loaded (such as TileJSON) and it is OK to start loading tiles
-   `'content'`: indicates the source data has changed (such as when source.setData() has been called on GeoJSONSource)
-   `'visibility'`: send when the source becomes used when at least one of its layers becomes visible in style sense (inside the layer’s zoom range and with layout.visibility set to ‘visible’)
-   `'idle'`: indicates that no new source data has been fetched (but the source has done loading)

## Example

```ts
// The sourcedata event is an example of MapDataEvent.
// Set up an event listener on the map.
map.on("sourcedata", (e) => {
  if (e.isSourceLoaded) {
    // Do something when the source has finished loading
  }
});
```

## Type declaration

### dataType

> **dataType**: `string`

The type of data that has changed. One of `'source'`, `'style'`.

### sourceDataType

> **sourceDataType**: [`MapSourceDataType`](./mapsourcedatatype.md)

Included if the event has a `dataType` of `source` and the event signals that internal data has been received or changed. Possible values are `metadata`, `content`, `visibility` and `idle`.

### type

> **type**: `string`

The event type.
