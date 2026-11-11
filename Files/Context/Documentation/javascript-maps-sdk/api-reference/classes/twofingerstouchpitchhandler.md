---
title: "TwoFingersTouchPitchHandler"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/twofingerstouchpitchhandler/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:43:05.307Z"
---
# TwoFingersTouchPitchHandler

The `TwoFingersTouchPitchHandler` allows the user to pitch the map by dragging up and down with two fingers.

## Extends

-   [`TwoFingersTouchHandler`](./twofingerstouchhandler.md)

## Methods

### disable()

> **disable**(): `void`

Disables the “drag to pitch” interaction.

#### Returns

`void`

#### Inherited from

[`TwoFingersTouchHandler`](./twofingerstouchhandler.md).[`disable`](./twofingerstouchhandler.md#disable)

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

#### Inherited from

[`TwoFingersTouchHandler`](./twofingerstouchhandler.md).[`enable`](./twofingerstouchhandler.md#enable)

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

#### Inherited from

[`TwoFingersTouchHandler`](./twofingerstouchhandler.md).[`isActive`](./twofingerstouchhandler.md#isactive)

* * *

### isEnabled()

> **isEnabled**(): `boolean`

Returns a Boolean indicating whether the “drag to pitch” interaction is enabled.

#### Returns

`boolean`

`true` if the “drag to pitch” interaction is enabled.

#### Inherited from

[`TwoFingersTouchHandler`](./twofingerstouchhandler.md).[`isEnabled`](./twofingerstouchhandler.md#isenabled)
