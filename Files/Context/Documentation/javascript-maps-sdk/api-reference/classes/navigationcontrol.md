---
title: "NavigationControl"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/navigationcontrol/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:39:48.476Z"
---
# NavigationControl

A `NavigationControl` control contains zoom buttons and a compass.

## Example

```ts
let nav = new NavigationControl();
map.addControl(nav, 'top-left');
```

## See

[Display map navigation controls](https://developer.trimblemaps.com/maps-sdk/examples/navigation/)

## Implements

-   [`IControl`](../interfaces/icontrol.md)

## Constructors

### new NavigationControl()

> **new NavigationControl**(`options`?: [`NavigationControlOptions`](../type-aliases/navigationcontroloptions.md)): [`NavigationControl`](./navigationcontrol.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | [`NavigationControlOptions`](../type-aliases/navigationcontroloptions.md) | the control’s options |

#### Returns

[`NavigationControl`](./navigationcontrol.md)

## Methods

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
