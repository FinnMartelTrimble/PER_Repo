---
title: "`abstract` TwoFingersTouchHandler"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/twofingerstouchhandler/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:42:59.680Z"
---
# \`abstract\` TwoFingersTouchHandler

The `TwoFingersTouchHandler`s allows the user to zoom, pitch and rotate the map using two fingers

## Extended by

-   [`TwoFingersTouchZoomHandler`](./twofingerstouchzoomhandler.md)
-   [`TwoFingersTouchRotateHandler`](./twofingerstouchrotatehandler.md)
-   [`TwoFingersTouchPitchHandler`](./twofingerstouchpitchhandler.md)

## Implements

-   [`Handler`](../interfaces/handler.md)

## Methods

### disable()

> **disable**(): `void`

Disables the “drag to pitch” interaction.

#### Returns

`void`

#### Implementation of

`Handler.disable`

#### Example

```ts
map.touchPitch.disable();
```

* * *

### enable()

> **enable**(`options`?: `boolean` | [`AroundCenterOptions`](../type-aliases/aroundcenteroptions.md)): `void`

Enables the “drag to pitch” interaction.

#### Parameters

| Parameter | Type |
| --- | --- |
| `options`? | `boolean` | [`AroundCenterOptions`](../type-aliases/aroundcenteroptions.md) |

#### Returns

`void`

#### Implementation of

`Handler.enable`

#### Example

```ts
map.touchPitch.enable();
```

* * *

### isActive()

> **isActive**(): `boolean`

Returns a Boolean indicating whether the “drag to pitch” interaction is active, i.e. currently being used.

#### Returns

`boolean`

`true` if the “drag to pitch” interaction is active.

#### Implementation of

[`Handler`](../interfaces/handler.md).[`isActive`](../interfaces/handler.md#isactive)

* * *

### isEnabled()

> **isEnabled**(): `boolean`

Returns a Boolean indicating whether the “drag to pitch” interaction is enabled.

#### Returns

`boolean`

`true` if the “drag to pitch” interaction is enabled.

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
