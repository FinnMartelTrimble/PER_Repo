---
title: "ActorMessage<T>"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/actormessage/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:03.063Z"
---
# ActorMessage<T>

> **ActorMessage**<`T`\>: `object`

The message to be sent by the actor

## Type Parameters

| Type Parameter |
| --- |
| `T` *extends* [`MessageType`](../enumerations/messagetype.md) |

## Type declaration

### data

> **data**: [`RequestResponseMessageMap`](./requestresponsemessagemap.md)\[`T`\]\[`0`\]

### mustQueue?

> `optional` **mustQueue**: `boolean`

### sourceMapId?

> `optional` **sourceMapId**: `string` | `number` | `null`

### targetMapId?

> `optional` **targetMapId**: `string` | `number` | `null`

### type

> **type**: `T`
