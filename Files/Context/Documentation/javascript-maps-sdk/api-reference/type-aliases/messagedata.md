---
title: "MessageData"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/messagedata/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:31.725Z"
---
# MessageData

> **MessageData**: `object`

This is used to define the parameters of the message that is sent to the worker and back

## Type declaration

### data?

> `optional` **data**: [`Serialized`](./serialized.md)

### error?

> `optional` **error**: [`Serialized`](./serialized.md) | `null`

### id

> **id**: `string`

### mustQueue?

> `optional` **mustQueue**: `boolean`

### origin

> **origin**: `string`

### sourceMapId

> **sourceMapId**: `string` | `number` | `null`

### targetMapId?

> `optional` **targetMapId**: `string` | `number` | `null`

### type

> **type**: [`MessageType`](../enumerations/messagetype.md) | `"<cancel>"` | `"<response>"`
