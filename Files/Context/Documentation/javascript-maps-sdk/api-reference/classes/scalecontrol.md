---
title: "ScaleControl"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/scalecontrol/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:41:35.348Z"
---
# ScaleControl

A `ScaleControl` control displays the ratio of a distance on the map to the corresponding distance on the ground.

## Example

```ts
 let scale = new TrimbleMaps.ScaleControl({
    maxWidth: 80,
    unit: 'imperial'
});
map.addControl(scale);

scale.setUnit('metric');
```

## Implements

-   [`IControl`](../interfaces/icontrol.md)

## Constructors

### new ScaleControl()

> **new ScaleControl**(`options`?: [`ScaleControlOptions`](../type-aliases/scalecontroloptions.md)): [`ScaleControl`](./scalecontrol.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | [`ScaleControlOptions`](../type-aliases/scalecontroloptions.md) | the control’s options |

#### Returns

[`ScaleControl`](./scalecontrol.md)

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

* * *

### setUnit()

> **setUnit**(`unit`: [`Unit`](../type-aliases/unit.md)): `void`

Set the scale’s unit of the distance

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | [`Unit`](../type-aliases/unit.md) | Unit of the distance (`'imperial'`, `'metric'` or `'nautical'`). |

#### Returns

`void`
