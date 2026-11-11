---
title: "Hash"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/hash/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:38:11.069Z"
---
# Hash

Adds the map’s position to its page’s location hash. Passed as an option to the map object.

## Methods

### addTo()

> **addTo**(`map`: [`Map`](./map.md)): [`Hash`](./hash.md)

Map element to listen for coordinate changes

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](./map.md) | The map object |

#### Returns

[`Hash`](./hash.md)

* * *

### remove()

> **remove**(): [`Hash`](./hash.md)

Removes hash

#### Returns

[`Hash`](./hash.md)

## Properties

### \_updateHash()

> **\_updateHash**: () => `Timeout`

Mobile Safari doesn’t allow updating the hash more than 100 times per 30 seconds.

#### Returns

`Timeout`
