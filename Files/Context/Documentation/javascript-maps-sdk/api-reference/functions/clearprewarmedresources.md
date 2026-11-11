---
title: "clearPrewarmedResources()"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/functions/clearprewarmedresources/"
section: "api-reference"
api_category: "functions"
sdk_version: null
fetched_at: "2026-11-03T23:45:33.035Z"
---
# clearPrewarmedResources()

> **clearPrewarmedResources**(): `void`

Clears up resources that have previously been created by `prewarm()`. Note that this is typically not necessary. You should only call this function if you expect the user of your app to not return to a Map view at any point in your application.

## Returns

`void`

## Example

```ts
clearPrewarmedResources()
```
