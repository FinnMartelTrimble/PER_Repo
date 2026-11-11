---
title: "IControl"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/interfaces/icontrol/"
section: "api-reference"
api_category: "interfaces"
sdk_version: null
fetched_at: "2026-11-03T23:48:50.044Z"
---
# IControl

Interface for interactive controls added to the map. This is a specification for implementers to model: it is not an exported method or class.

Controls must implement `onAdd` and `onRemove`, and must own an element, which is often a `div` element. To use Maps SDK JS’s default control styling, add the `trimblemaps-ctrl` class to your control’s node.

## Example

```ts
class HelloWorldControl: IControl {
    onAdd(map) {
        this._map = map;
        this._container = document.createElement('div');
        this._container.className = 'trimblemaps-ctrl';
        this._container.textContent = 'Hello, world';
        return this._container;
    }

    onRemove() {
        this._container.parentNode.removeChild(this._container);
        this._map = undefined;
    }
}
```

## Methods

### onAdd()

> **onAdd**(`map`: [`Map`](../classes/map.md)): `HTMLElement`

Register a control on the map and give it a chance to register event listeners and resources. This method is called by [Map#addControl](../classes/map.md#addcontrol) internally.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](../classes/map.md) | the Map this control will be added to |

#### Returns

`HTMLElement`

The control’s container element. This should be created by the control and returned by onAdd without being attached to the DOM: the map will insert the control’s element into the DOM as necessary.

* * *

### onRemove()

> **onRemove**(`map`: [`Map`](../classes/map.md)): `void`

Unregister a control on the map and give it a chance to detach event listeners and resources. This method is called by [Map#removeControl](../classes/map.md#removecontrol) internally.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](../classes/map.md) | the Map this control will be removed from |

#### Returns

`void`

## Properties

### getDefaultPosition()?

> `readonly` `optional` **getDefaultPosition**: () => [`ControlPosition`](../type-aliases/controlposition.md)

#### Returns

[`ControlPosition`](../type-aliases/controlposition.md)

a control position, one of the values valid in addControl.
