---
title: "LogoControl"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/logocontrol/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:39:12.562Z"
---
# LogoControl

A `LogoControl` is a control that adds the watermark.

## Example

```ts
map.addControl(new LogoControl({compact: false}));
```

## Implements

-   [`IControl`](../interfaces/icontrol.md)

## Constructors

### new LogoControl()

> **new LogoControl**(`options`: [`LogoControlOptions`](../type-aliases/logocontroloptions.md)): [`LogoControl`](./logocontrol.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | [`LogoControlOptions`](../type-aliases/logocontroloptions.md) | the control’s options |

#### Returns

[`LogoControl`](./logocontrol.md)

## Methods

### getDefaultPosition()

> **getDefaultPosition**(): [`ControlPosition`](../type-aliases/controlposition.md)

Optionally provide a default position for this control. If this method is implemented and [Map#addControl](./map.md#addcontrol) is called without the `position` parameter, the value returned by getDefaultPosition will be used as the control’s position.

#### Returns

[`ControlPosition`](../type-aliases/controlposition.md)

a control position, one of the values valid in addControl.

#### Implementation of

[`IControl`](../interfaces/icontrol.md).[`getDefaultPosition`](../interfaces/icontrol.md#getdefaultposition)

* * *

### onAdd()

> **onAdd**(`map`: [`Map`](./map.md)): `HTMLElement`

Register a control on the map and give it a chance to register event listeners and resources. This method is called by [Map#addControl](./map.md#addcontrol) internally.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](./map.md) | the Map this control will be added to |

#### Returns

`HTMLElement`

The control’s container element. This should be created by the control and returned by onAdd without being attached to the DOM: the map will insert the control’s element into the DOM as necessary.

#### Implementation of

[`IControl`](../interfaces/icontrol.md).[`onAdd`](../interfaces/icontrol.md#onadd)

* * *

### onRemove()

> **onRemove**(): `void`

Unregister a control on the map and give it a chance to detach event listeners and resources. This method is called by [Map#removeControl](./map.md#removecontrol) internally.

#### Returns

`void`

#### Implementation of

[`IControl`](../interfaces/icontrol.md).[`onRemove`](../interfaces/icontrol.md#onremove)
