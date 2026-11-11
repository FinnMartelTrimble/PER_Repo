---
title: "Config"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/config/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:34.862Z"
---
# Config

> **Config**: `object`

This is a global config object used to store the configuration It is available in the workers as well. Only serializable data should be stored in it.

## Type declaration

### ACCESS\_TOKEN?

> `optional` **ACCESS\_TOKEN**: `string`

### API\_KEY?

> `optional` **API\_KEY**: `string`

### API\_TOKEN?

> `optional` **API\_TOKEN**: `string`

### API\_URL

> **API\_URL**: `string`

### EVENTS\_URL?

> `optional` **EVENTS\_URL**: `string`

### EXT\_ACCOUNT\_ID?

> `optional` **EXT\_ACCOUNT\_ID**: `string`

### FEEDBACK\_URL

> **FEEDBACK\_URL**: `string`

### MAX\_PARALLEL\_IMAGE\_REQUESTS

> **MAX\_PARALLEL\_IMAGE\_REQUESTS**: `number`

### MAX\_PARALLEL\_IMAGE\_REQUESTS\_PER\_FRAME

> **MAX\_PARALLEL\_IMAGE\_REQUESTS\_PER\_FRAME**: `number`

### MAX\_TILE\_CACHE\_ZOOM\_LEVELS

> **MAX\_TILE\_CACHE\_ZOOM\_LEVELS**: `number`

### REGISTERED\_PROTOCOLS

> **REGISTERED\_PROTOCOLS**: `object`

#### Index Signature

\[`x`: `string`\]: [`AddProtocolAction`](./addprotocolaction.md)

### REGISTERED\_PROTOCOLS\_CANCELABLE

> **REGISTERED\_PROTOCOLS\_CANCELABLE**: `object`

#### Index Signature

\[`x`: `string`\]: (`requestParameters`: [`RequestParameters`](./requestparameters.md), `callback`: [`ResponseCallback`](./responsecallback.md)<`any`\>) => [`Cancelable`](./cancelable.md)

### REQUIRE\_ACCESS\_TOKEN

> **REQUIRE\_ACCESS\_TOKEN**: `boolean`

### TID\_TOKEN?

> `optional` **TID\_TOKEN**: `string`

### UNIT?

> `optional` **UNIT**: `UnitEnum`

### WORKER\_URL

> **WORKER\_URL**: `string`
