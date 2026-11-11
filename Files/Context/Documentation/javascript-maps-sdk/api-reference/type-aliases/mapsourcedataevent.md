---
title: "MapSourceDataEvent"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/mapsourcedataevent/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:25.069Z"
---
# MapSourceDataEvent

> **MapSourceDataEvent**: [`TrimbleMapsEvent`](./trimblemapsevent.md) & `object`

The source data event interface

## Type declaration

### dataType

> **dataType**: `"source"`

### isSourceLoaded

> **isSourceLoaded**: `boolean`

True if the event has a `dataType` of `source` and the source has no outstanding network requests.

### source

> **source**: `SourceSpecification`

The [style spec representation of the source](https://developer.trimblemaps.com/maps-sdk/style-spec/#sources) if the event has a `dataType` of `source`.

### sourceDataType

> **sourceDataType**: [`MapSourceDataType`](./mapsourcedatatype.md)

### sourceId

> **sourceId**: `string`

### tile

> **tile**: `any`

The tile being loaded or changed, if the event has a `dataType` of `source` and the event is related to loading of a tile.
