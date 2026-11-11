---
title: "CooperativeGesturesHandler"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/cooperativegestureshandler/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:36:41.565Z"
---
# CooperativeGesturesHandler

A `CooperativeGestureHandler` is a control that adds cooperative gesture info when user tries to zoom in/out.

## Example

```ts
const map = new Map({
  cooperativeGestures: true
});
```

## See

[Example: cooperative gestures](../../examples/pages/cooperative-gestures/index.md)

## Implements

-   [`Handler`](../interfaces/handler.md)

## Methods

### isActive()

> **isActive**(): `boolean`

This is used to indicate if the handler is currently active or not. In case a handler is active, it will block other handlers from getting the relevant events. There is an allow list of handlers that can be active at the same time, which is configured when adding a handler.

#### Returns

`boolean`

#### Implementation of

[`Handler`](../interfaces/handler.md).[`isActive`](../interfaces/handler.md#isactive)

* * *

### reset()

> **reset**(): `void`

`reset` can be called by the manager at any time and must reset everything to it’s original state

#### Returns

`void`

#### Implementation of

[`Handler`](../interfaces/handler.md).[`reset`](../interfaces/handler.md#reset)

## Properties

### \_bypassKey

> **\_bypassKey**: `"ctrlKey"` | `"metaKey"`

This is the key that will allow to bypass the cooperative gesture protection
