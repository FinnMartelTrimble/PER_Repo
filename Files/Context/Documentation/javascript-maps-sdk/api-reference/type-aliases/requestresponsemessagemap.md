---
title: "RequestResponseMessageMap"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/requestresponsemessagemap/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:48.725Z"
---
# RequestResponseMessageMap

> **RequestResponseMessageMap**: `object`

This is basically a mapping between all the calls that are made to and from the workers. The key is the event name, the first parameter is the event input type, and the last parameter is the output type.

## Type declaration

### AT

> **AT**: \[[`TileParameters`](./tileparameters.md), `void`\]

### GCC

> **GCC**: \[[`ClusterIDAndSource`](./clusteridandsource.md), `GeoJSON.Feature`\[\]\]

### GCEZ

> **GCEZ**: \[[`ClusterIDAndSource`](./clusteridandsource.md), `number`\]

### GCL

> **GCL**: \[[`GetClusterLeavesParams`](./getclusterleavesparams.md), `GeoJSON.Feature`\[\]\]

### GD

> **GD**: \[[`LoadGeoJSONParameters`](./loadgeojsonparameters.md), `GeoJSON.GeoJSON`\]

### GG

> **GG**: \[[`GetGlyphsParamerters`](./getglyphsparamerters.md), [`GetGlyphsResponse`](./getglyphsresponse.md)\]

### GI

> **GI**: \[[`GetImagesParamerters`](./getimagesparamerters.md), [`GetImagesResponse`](./getimagesresponse.md)\]

### GR

> **GR**: \[[`RequestParameters`](./requestparameters.md), [`GetResourceResponse`](./getresourceresponse.md)<`any`\>\]

### IS

> **IS**: \[`string`, `void`\]

### LD

> **LD**: \[[`LoadGeoJSONParameters`](./loadgeojsonparameters.md), [`GeoJSONWorkerSourceLoadDataResult`](./geojsonworkersourceloaddataresult.md)\]

### LDT

> **LDT**: \[[`WorkerDEMTileParameters`](./workerdemtileparameters.md), [`DEMData`](../classes/demdata.md)\]

### LT

> **LT**: \[[`WorkerTileParameters`](./workertileparameters.md), [`WorkerTileResult`](./workertileresult.md)\]

### RDT

> **RDT**: \[[`TileParameters`](./tileparameters.md), `void`\]

### RM

> **RM**: \[`undefined`, `void`\]

### RMT

> **RMT**: \[[`TileParameters`](./tileparameters.md), `void`\]

### RS

> **RS**: \[[`RemoveSourceParams`](./removesourceparams.md), `void`\]

### RT

> **RT**: \[[`WorkerTileParameters`](./workertileparameters.md), [`WorkerTileResult`](./workertileresult.md)\]

### SI

> **SI**: \[`string`\[\], `void`\]

### SL

> **SL**: \[`LayerSpecification`\[\], `void`\]

### SR

> **SR**: \[`string`, `void`\]

### SRPS

> **SRPS**: \[[`PluginState`](./pluginstate.md), [`PluginState`](./pluginstate.md)\]

### UL

> **UL**: \[[`UpdateLayersParameters`](./updatelayersparameters.md), `void`\]
