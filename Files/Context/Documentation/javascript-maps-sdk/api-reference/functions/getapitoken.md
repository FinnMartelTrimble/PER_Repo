---
title: "getAPIToken()"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/functions/getapitoken/"
section: "api-reference"
api_category: "functions"
sdk_version: null
fetched_at: "2026-11-03T23:45:51.962Z"
---
# getAPIToken()

> **getAPIToken**(): `string`

Gets and sets the token to be used for API calls. If set, this token will be used for all non-style related service calls (routing, geocoding, etc.). string APIToken

## Returns

`string`

-   string. The API Token.

## Example

```ts
TrimbleMaps.APIToken = "YOUR_TOKEN_HERE";
```
