---
title: "TwoFingersTouchZoomRotateHandler"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/twofingerstouchzoomrotatehandler/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:43:27.975Z"
---
# TwoFingersTouchZoomRotateHandler

The `TwoFingersTouchZoomRotateHandler` allows the user to zoom and rotate the map by pinching on a touchscreen.

They can zoom with one finger by double tapping and dragging. On the second tap, hold the finger down and drag up or down to zoom in or out.

## Methods

### disable()

> **disable**(): `void`

Disables the “pinch to rotate and zoom” interaction.

#### Returns

`void`

#### Example

```ts
map.touchZoomRotate.disable();
```

* * *

### disableRotation()

> **disableRotation**(): `void`

Disables the “pinch to rotate” interaction, leaving the “pinch to zoom” interaction enabled.

#### Returns

`void`

#### Example

```ts
map.touchZoomRotate.disableRotation();
```

* * *

### enable()

> **enable**(`options`?: `boolean` | [`AroundCenterOptions`](../type-aliases/aroundcenteroptions.md)): `void`

Enables the “pinch to rotate and zoom” interaction.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | `boolean` | [`AroundCenterOptions`](../type-aliases/aroundcenteroptions.md) | Options object. |

#### Returns

`void`

#### Example

```ts
map.touchZoomRotate.enable();
map.touchZoomRotate.enable({ around: 'center' });
```

* * *

### enableRotation()

> **enableRotation**(): `void`

Enables the “pinch to rotate” interaction.

#### Returns

`void`

#### Example

```ts
map.touchZoomRotate.enable();
map.touchZoomRotate.enableRotation();
```

* * *

### isActive()

> **isActive**(): `boolean`

Returns true if the handler is enabled and has detected the start of a zoom/rotate gesture.

#### Returns

`boolean`

`true` if the handler is active, `false` otherwise

* * *

### isEnabled()

> **isEnabled**(): `boolean`

Returns a Boolean indicating whether the “pinch to rotate and zoom” interaction is enabled.

#### Returns

`boolean`

`true` if the “pinch to rotate and zoom” interaction is enabled.
