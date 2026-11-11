---
title: "TerrainControl"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/terraincontrol/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:42:06.209Z"
---
# TerrainControl

A `TerrainControl` control contains a button for turning the terrain on and off.

## Example

```ts
let map = new Map({TerrainControl: false})
    .addControl(new TerrainControl({
        source: "terrain"
    }));
```

## Implements

-   [`IControl`](../interfaces/icontrol.md)

## Constructors

### new TerrainControl()

> **new TerrainControl**(`options`: `TerrainSpecification`): [`TerrainControl`](./terraincontrol.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `TerrainSpecification` | the control’s options |

#### Returns

[`TerrainControl`](./terraincontrol.md)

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
