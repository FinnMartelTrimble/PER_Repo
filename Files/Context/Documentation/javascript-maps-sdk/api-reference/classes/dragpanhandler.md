---
title: "DragPanHandler"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/dragpanhandler/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:37:06.579Z"
---
# DragPanHandler

The `DragPanHandler` allows the user to pan the map by clicking and dragging the cursor.

## Methods

### disable()

> **disable**(): `void`

Disables the “drag to pan” interaction.

#### Returns

`void`

#### Example

```ts
map.dragPan.disable();
```

* * *

### enable()

> **enable**(`options`?: `boolean` | [`DragPanOptions`](../type-aliases/dragpanoptions.md)): `void`

Enables the “drag to pan” interaction.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | `boolean` | [`DragPanOptions`](../type-aliases/dragpanoptions.md) | Options object |

#### Returns

`void`

#### Example

```ts
  map.dragPan.enable();
  map.dragPan.enable({
     linearity: 0.3,
     easing: bezier(0, 0, 0.3, 1),
     maxSpeed: 1400,
     deceleration: 2500,
  });
```

* * *

### isActive()

> **isActive**(): `boolean`

Returns a Boolean indicating whether the “drag to pan” interaction is active, i.e. currently being used.

#### Returns

`boolean`

`true` if the “drag to pan” interaction is active.

* * *

### isEnabled()

> **isEnabled**(): `boolean`

Returns a Boolean indicating whether the “drag to pan” interaction is enabled.

#### Returns

`boolean`

`true` if the “drag to pan” interaction is enabled.
