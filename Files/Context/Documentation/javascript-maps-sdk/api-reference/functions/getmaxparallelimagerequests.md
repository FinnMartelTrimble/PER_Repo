---
title: "getMaxParallelImageRequests()"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/functions/getmaxparallelimagerequests/"
section: "api-reference"
api_category: "functions"
sdk_version: null
fetched_at: "2026-11-03T23:45:57.505Z"
---
# getMaxParallelImageRequests()

> **getMaxParallelImageRequests**(): `number`

Gets and sets the maximum number of images (raster tiles, sprites, icons) to load in parallel, which affects performance in raster-heavy maps. 16 by default.

## Returns

`number`

Number of parallel requests currently configured.

## Example

```ts
getMaxParallelImageRequests();
```
