---
title: "BoxZoomHandler"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/boxzoomhandler/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:35:56.533Z"
---
# BoxZoomHandler

The `BoxZoomHandler` allows the user to zoom the map to fit within a bounding box. The bounding box is defined by clicking and holding `shift` while dragging the cursor.

## Implements

-   [`Handler`](../interfaces/handler.md)

## Methods

### disable()

> **disable**(): `void`

Disables the “box zoom” interaction.

#### Returns

`void`

#### Implementation of

`Handler.disable`

#### Example

```ts
map.boxZoom.disable();
```

* * *

### enable()

> **enable**(): `void`

Enables the “box zoom” interaction.

#### Returns

`void`

#### Implementation of

`Handler.enable`

#### Example

```ts
map.boxZoom.enable();
```

* * *

### isActive()

> **isActive**(): `boolean`

Returns a Boolean indicating whether the “box zoom” interaction is active, i.e. currently being used.

#### Returns

`boolean`

`true` if the “box zoom” interaction is active.

#### Implementation of

[`Handler`](../interfaces/handler.md).[`isActive`](../interfaces/handler.md#isactive)

* * *

### isEnabled()

> **isEnabled**(): `boolean`

Returns a Boolean indicating whether the “box zoom” interaction is enabled.

#### Returns

`boolean`

`true` if the “box zoom” interaction is enabled.

#### Implementation of

`Handler.isEnabled`

* * *

### reset()

> **reset**(): `void`

`reset` can be called by the manager at any time and must reset everything to it’s original state

#### Returns

`void`

#### Implementation of

[`Handler`](../interfaces/handler.md).[`reset`](../interfaces/handler.md#reset)
