---
title: "Dispatcher"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/dispatcher/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:36:58.575Z"
---
# Dispatcher

Responsible for sending messages from a [Source](../interfaces/source.md) to an associated WorkerSource.

## Methods

### broadcast()

> **broadcast**<`T`\>(`type`: `T`, `data`: [`RequestResponseMessageMap`](../type-aliases/requestresponsemessagemap.md)\[`T`\]\[`0`\]): `Promise`<[`RequestResponseMessageMap`](../type-aliases/requestresponsemessagemap.md)\[`T`\]\[`1`\]\[\]>

Broadcast a message to all Workers.

#### Type Parameters

| Type Parameter |
| --- |
| `T` *extends* [`MessageType`](../enumerations/messagetype.md) |

#### Parameters

| Parameter | Type |
| --- | --- |
| `type` | `T` |
| `data` | [`RequestResponseMessageMap`](../type-aliases/requestresponsemessagemap.md)\[`T`\]\[`0`\] |

#### Returns

`Promise`<[`RequestResponseMessageMap`](../type-aliases/requestresponsemessagemap.md)\[`T`\]\[`1`\]\[\]>

* * *

### getActor()

> **getActor**(): [`Actor`](./actor.md)

Acquires an actor to dispatch messages to. The actors are distributed in round-robin fashion.

#### Returns

[`Actor`](./actor.md)

An actor object backed by a web worker for processing messages.
