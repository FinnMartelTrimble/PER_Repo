---
title: "Actor"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/actor/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:51:24.538Z"
---
# Actor

An implementation of the [Actor design pattern](https://en.wikipedia.org/wiki/Actor_model) that maintains the relationship between asynchronous tasks and the objects that spin them off - in this case, tasks like parsing parts of styles, owned by the styles

## Implements

-   [`IActor`](../interfaces/iactor.md)

## Constructors

### new Actor()

> **new Actor**(`target`: [`ActorTarget`](../interfaces/actortarget.md), `mapId`?: `string` | `number`): [`Actor`](./actor.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | [`ActorTarget`](../interfaces/actortarget.md) | The target |
| `mapId`? | `string` | `number` | A unique identifier for the Map instance using this Actor. |

#### Returns

[`Actor`](./actor.md)

## Methods

### sendAsync()

> **sendAsync**<`T`\>(`message`: [`ActorMessage`](../type-aliases/actormessage.md)<`T`\>, `abortController`?: `AbortController`): `Promise`<[`RequestResponseMessageMap`](../type-aliases/requestresponsemessagemap.md)\[`T`\]\[`1`\]>

Sends a message from a main-thread map to a Worker or from a Worker back to a main-thread map instance.

#### Type Parameters

| Type Parameter |
| --- |
| `T` *extends* [`MessageType`](../enumerations/messagetype.md) |

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | [`ActorMessage`](../type-aliases/actormessage.md)<`T`\> | the message to send |
| `abortController`? | `AbortController` | an optional AbortController to abort the request |

#### Returns

`Promise`<[`RequestResponseMessageMap`](../type-aliases/requestresponsemessagemap.md)\[`T`\]\[`1`\]>

a promise that will be resolved with the response data

#### Implementation of

`IActor.sendAsync`
