---
title: "GeolocateControl"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/geolocatecontrol/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:38:05.893Z"
---
# GeolocateControl

A `GeolocateControl` control provides a button that uses the browser’s geolocation API to locate the user on the map.

Not all browsers support geolocation, and some users may disable the feature. Geolocation support for modern browsers including Chrome requires sites to be served over HTTPS. If geolocation support is not available, the `GeolocateControl` will show as disabled.

The zoom level applied will depend on the accuracy of the geolocation provided by the device.

The `GeolocateControl` has two modes. If `trackUserLocation` is `false` (default) the control acts as a button, which when pressed will set the map’s camera to target the user location. If the user moves, the map won’t update. This is most suited for the desktop. If `trackUserLocation` is `true` the control acts as a toggle button that when active the user’s location is actively monitored for changes. In this mode the `GeolocateControl` has three interaction states:

-   active - the map’s camera automatically updates as the user’s location changes, keeping the location dot in the center. Initial state and upon clicking the `GeolocateControl` button.
-   passive - the user’s location dot automatically updates, but the map’s camera does not. Occurs upon the user initiating a map movement.
-   disabled - occurs if Geolocation is not available, disabled or denied.

These interaction states can’t be controlled programmatically, rather they are set based on user interactions.

## State Diagram

![GeolocateControl state diagram](https://developer.trimblemaps.com/maps-sdk/assets/geolocate-control-state-diagram.png)

## Examples

```ts
map.addControl(new GeolocateControl({
    positionOptions: {
        enableHighAccuracy: true
    },
    trackUserLocation: true
}));
```

```ts
// Initialize the geolocate control.
let geolocate = new GeolocateControl({
  positionOptions: {
      enableHighAccuracy: true
  },
  trackUserLocation: true
});
// Add the control to the map.
map.addControl(geolocate);
// Set an event listener that fires
// when a trackuserlocationend event occurs.
geolocate.on('trackuserlocationend', () => {
  console.log('A trackuserlocationend event has occurred.')
});
```

```ts
// Initialize the geolocate control.
let geolocate = new GeolocateControl({
  positionOptions: {
      enableHighAccuracy: true
  },
  trackUserLocation: true
});
// Add the control to the map.
map.addControl(geolocate);
// Set an event listener that fires
// when a trackuserlocationstart event occurs.
geolocate.on('trackuserlocationstart', () => {
  console.log('A trackuserlocationstart event has occurred.')
});
```

```ts
// Initialize the geolocate control.
let geolocate = new GeolocateControl({
  positionOptions: {
      enableHighAccuracy: true
  },
  trackUserLocation: true
});
// Add the control to the map.
map.addControl(geolocate);
// Set an event listener that fires
// when an userlocationlostfocus event occurs.
geolocate.on('userlocationlostfocus', function() {
  console.log('An userlocationlostfocus event has occurred.')
});
```

```ts
// Initialize the geolocate control.
let geolocate = new GeolocateControl({
  positionOptions: {
      enableHighAccuracy: true
  },
  trackUserLocation: true
});
// Add the control to the map.
map.addControl(geolocate);
// Set an event listener that fires
// when an userlocationfocus event occurs.
geolocate.on('userlocationfocus', function() {
  console.log('An userlocationfocus event has occurred.')
});
```

```ts
// Initialize the geolocate control.
let geolocate = new GeolocateControl({
  positionOptions: {
      enableHighAccuracy: true
  },
  trackUserLocation: true
});
// Add the control to the map.
map.addControl(geolocate);
// Set an event listener that fires
// when a geolocate event occurs.
geolocate.on('geolocate', () => {
  console.log('A geolocate event has occurred.')
});
```

```ts
// Initialize the geolocate control.
let geolocate = new GeolocateControl({
  positionOptions: {
      enableHighAccuracy: true
  },
  trackUserLocation: true
});
// Add the control to the map.
map.addControl(geolocate);
// Set an event listener that fires
// when an error event occurs.
geolocate.on('error', () => {
  console.log('An error event has occurred.')
});
```

```ts
// Initialize the geolocate control.
let geolocate = new GeolocateControl({
  positionOptions: {
      enableHighAccuracy: true
  },
  trackUserLocation: true
});
// Add the control to the map.
map.addControl(geolocate);
// Set an event listener that fires
// when an outofmaxbounds event occurs.
geolocate.on('outofmaxbounds', () => {
  console.log('An outofmaxbounds event has occurred.')
});
```

## See

[Locate the user](https://developer.trimblemaps.com/maps-sdk/examples/locate-user/)

## Events

**Event** `trackuserlocationend` of type [Event](./event.md) will be fired when the `GeolocateControl` changes to the background state, which happens when a user changes the camera during an active position lock. This only applies when `trackUserLocation` is `true`. In the background state, the dot on the map will update with location updates but the camera will not.

**Event** `trackuserlocationstart` of type [Event](./event.md) will be fired when the `GeolocateControl` changes to the active lock state, which happens either upon first obtaining a successful Geolocation API position for the user (a `geolocate` event will follow), or the user clicks the geolocate button when in the background state which uses the last known position to recenter the map and enter active lock state (no `geolocate` event will follow unless the users’s location changes).

**Event** `userlocationlostfocus` of type [Event](./event.md) will be fired when the `GeolocateControl` changes to the background state, which happens when a user changes the camera during an active position lock. This only applies when `trackUserLocation` is `true`. In the background state, the dot on the map will update with location updates but the camera will not.

**Event** `userlocationfocus` of type [Event](./event.md) will be fired when the `GeolocateControl` changes to the active lock state, which happens upon the user clicks the geolocate button when in the background state which uses the last known position to recenter the map and enter active lock state.

**Event** `geolocate` of type [Event](./event.md) will be fired on each Geolocation API position update which returned as success. `data` - The returned [Position](https://developer.mozilla.org/en-US/docs/Web/API/Position) object from the callback in [Geolocation.getCurrentPosition()](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/getCurrentPosition) or [Geolocation.watchPosition()](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/watchPosition).

**Event** `error` of type [Event](./event.md) will be fired on each Geolocation API position update which returned as an error. `data` - The returned [PositionError](https://developer.mozilla.org/en-US/docs/Web/API/PositionError) object from the callback in [Geolocation.getCurrentPosition()](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/getCurrentPosition) or [Geolocation.watchPosition()](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/watchPosition).

**Event** `outofmaxbounds` of type [Event](./event.md) will be fired on each Geolocation API position update which returned as success but user position is out of map `maxBounds`. `data` - The returned [Position](https://developer.mozilla.org/en-US/docs/Web/API/Position) object from the callback in [Geolocation.getCurrentPosition()](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/getCurrentPosition) or [Geolocation.watchPosition()](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/watchPosition).

## Extends

-   [`Evented`](./evented.md)

## Implements

-   [`IControl`](../interfaces/icontrol.md)

## Constructors

### new GeolocateControl()

> **new GeolocateControl**(`options`: [`GeolocateControlOptions`](../type-aliases/geolocatecontroloptions.md)): [`GeolocateControl`](./geolocatecontrol.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | [`GeolocateControlOptions`](../type-aliases/geolocatecontroloptions.md) | the control’s options |

#### Returns

[`GeolocateControl`](./geolocatecontrol.md)

#### Overrides

`Evented.constructor`

## Methods

### \_isOutOfMapMaxBounds()

> **\_isOutOfMapMaxBounds**(`position`: `GeolocationPosition`): `boolean`

Check if the Geolocation API Position is outside the map’s `maxBounds`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `GeolocationPosition` | the Geolocation API Position |

#### Returns

`boolean`

`true` if position is outside the map’s `maxBounds`, otherwise returns `false`.

* * *

### \_onSuccess()

> **\_onSuccess**(`position`: `GeolocationPosition`): `void`

When the Geolocation API returns a new location, update the `GeolocateControl`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `GeolocationPosition` | the Geolocation API Position |

#### Returns

`void`

* * *

### \_updateCamera()

> **\_updateCamera**(`position`: `GeolocationPosition`): `void`

Update the camera location to center on the current position

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `GeolocationPosition` | the Geolocation API Position |

#### Returns

`void`

* * *

### \_updateMarker()

> **\_updateMarker**(`position`?: `GeolocationPosition`): `void`

Update the user location dot Marker to the current position

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position`? | `GeolocationPosition` | the Geolocation API Position |

#### Returns

`void`

* * *

### listens()

> **listens**(`type`: `string`): `boolean`

Returns a true if this instance of Evented or any forwardeed instances of Evented have a listener for the specified type.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type |

#### Returns

`boolean`

`true` if there is at least one registered listener for specified event type, `false` otherwise

#### Inherited from

[`Evented`](./evented.md).[`listens`](./evented.md#listens)

* * *

### off()

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`GeolocateControl`](./geolocatecontrol.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`GeolocateControl`](./geolocatecontrol.md)

#### Inherited from

[`Evented`](./evented.md).[`off`](./evented.md#off)

* * *

### on()

> **on**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): `this`

Adds a listener to a specified event type.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to add a listen for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired. The listener function is called with the data object passed to `fire`, extended with `target` and `type` properties. |

#### Returns

`this`

#### Inherited from

[`Evented`](./evented.md).[`on`](./evented.md#on)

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

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`GeolocateControl`](./geolocatecontrol.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`GeolocateControl`](./geolocatecontrol.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`Evented`](./evented.md).[`once`](./evented.md#once)

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`GeolocateControl`](./geolocatecontrol.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`GeolocateControl`](./geolocatecontrol.md)

#### Inherited from

[`Evented`](./evented.md).[`setEventedParent`](./evented.md#seteventedparent)

* * *

### trigger()

> **trigger**(): `boolean`

Programmatically request and move the map to the user’s location.

#### Returns

`boolean`

`false` if called before control was added to a map, otherwise returns `true`.

#### Example

```ts
// Initialize the geolocate control.
let geolocate = new GeolocateControl({
 positionOptions: {
   enableHighAccuracy: true
 },
 trackUserLocation: true
});
// Add the control to the map.
map.addControl(geolocate);
map.on('load', () => {
  geolocate.trigger();
});
```
