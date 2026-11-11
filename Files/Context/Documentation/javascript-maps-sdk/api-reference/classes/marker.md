---
title: "Marker"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/marker/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:39:31.080Z"
---
# Marker

Creates a marker component

## Examples

```ts
let marker = new Marker()
  .setLngLat([30.5, 50.5])
  .addTo(map);
```

Set options

```ts
let marker = new Marker({
    color: "#FFFFFF",
    draggable: true
  }).setLngLat([30.5, 50.5])
  .addTo(map);
```

## See

-   [Add custom icons with Markers](https://developer.trimblemaps.com/maps-sdk/examples/custom-marker-icons/)
-   [Create a draggable Marker](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-marker/)

## Events

**Event** `dragstart` of type [Event](./event.md) will be fired when dragging starts.

**Event** `drag` of type [Event](./event.md) will be fired while dragging.

**Event** `dragend` of type [Event](./event.md) will be fired when the marker is finished being dragged.

## Extends

-   [`Evented`](./evented.md)

## Constructors

### new Marker()

> **new Marker**(`options`?: [`MarkerOptions`](../type-aliases/markeroptions.md)): [`Marker`](./marker.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | [`MarkerOptions`](../type-aliases/markeroptions.md) | the options |

#### Returns

[`Marker`](./marker.md)

#### Overrides

`Evented.constructor`

## Methods

### addClassName()

> **addClassName**(`className`: `string`): `void`

Adds a CSS class to the marker element.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `className` | `string` | on-empty string with CSS class name to add to marker element |

#### Returns

`void`

#### Example

```
let marker = new Marker()
marker.addClassName('some-class')
```

* * *

### addTo()

> **addTo**(`map`: [`Map`](./map.md)): `this`

Attaches the `Marker` to a `Map` object.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `map` | [`Map`](./map.md) | The map to add the marker to. |

#### Returns

`this`

#### Example

```ts
let marker = new Marker()
  .setLngLat([30.5, 50.5])
  .addTo(map); // add the marker to the map
```

* * *

### getElement()

> **getElement**(): `HTMLElement`

Returns the `Marker`’s HTML element.

#### Returns

`HTMLElement`

element

* * *

### getLngLat()

> **getLngLat**(): [`LngLat`](./lnglat.md)

Get the marker’s geographical location.

The longitude of the result may differ by a multiple of 360 degrees from the longitude previously set by `setLngLat` because `Marker` wraps the anchor longitude across copies of the world to keep the marker on screen.

#### Returns

[`LngLat`](./lnglat.md)

A [LngLat](./lnglat.md) describing the marker’s location.

#### Example

```ts
// Store the marker's longitude and latitude coordinates in a variable
let lngLat = marker.getLngLat();
// Print the marker's longitude and latitude values in the console
console.log("Longitude: " + lngLat.lng + ", Latitude: " + lngLat.lat);
```

#### See

[Create a draggable Marker](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-marker/)

* * *

### getOffset()

> **getOffset**(): `Point`

Get the marker’s offset.

#### Returns

`Point`

The marker’s screen coordinates in pixels.

* * *

### getPitchAlignment()

> **getPitchAlignment**(): [`Alignment`](../type-aliases/alignment.md)

Returns the current `pitchAlignment` property of the marker.

#### Returns

[`Alignment`](../type-aliases/alignment.md)

The current pitch alignment of the marker in degrees.

* * *

### getPopup()

> **getPopup**(): [`Popup`](./popup.md)

Returns the [Popup](./popup.md) instance that is bound to the [Marker](./marker.md).

#### Returns

[`Popup`](./popup.md)

popup

#### Example

```ts
let marker = new Marker()
  .setLngLat([0, 0])
  .setPopup(new Popup().setHTML("<h1>Hello World!</h1>"))
  .addTo(map);

console.log(marker.getPopup()); // return the popup instance
```

* * *

### getRotation()

> **getRotation**(): `number`

Returns the current rotation angle of the marker (in degrees).

#### Returns

`number`

The current rotation angle of the marker.

* * *

### getRotationAlignment()

> **getRotationAlignment**(): [`Alignment`](../type-aliases/alignment.md)

Returns the current `rotationAlignment` property of the marker.

#### Returns

[`Alignment`](../type-aliases/alignment.md)

The current rotational alignment of the marker.

* * *

### isDraggable()

> **isDraggable**(): `boolean`

Returns true if the marker can be dragged

#### Returns

`boolean`

True if the marker is draggable.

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

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): [`Marker`](./marker.md)

Removes a previously registered event listener.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to remove listeners for. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener function to remove. |

#### Returns

[`Marker`](./marker.md)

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

### once()

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`Marker`](./marker.md)

Adds a listener that will be called only once to a specified event type.

The listener will be called first time the event fires after the listener is registered.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type to listen for. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The function to be called when the event is fired the first time. |

#### Returns

`Promise`<`any`\> | [`Marker`](./marker.md)

`this` or a promise if a listener is not provided

#### Inherited from

[`Evented`](./evented.md).[`once`](./evented.md#once)

* * *

### remove()

> **remove**(): `this`

Removes the marker from a map

#### Returns

`this`

#### Example

```ts
let marker = new Marker().addTo(map);
marker.remove();
```

* * *

### removeClassName()

> **removeClassName**(`className`: `string`): `void`

Removes a CSS class from the marker element.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `className` | `string` | Non-empty string with CSS class name to remove from marker element |

#### Returns

`void`

#### Example

```ts
let marker = new Marker();
marker.removeClassName("some-class");
```

* * *

### setDraggable()

> **setDraggable**(`shouldBeDraggable`?: `boolean`): `this`

Sets the `draggable` property and functionality of the marker

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `shouldBeDraggable`? | `boolean` | Turns drag functionality on/off |

#### Returns

`this`

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`Marker`](./marker.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`Marker`](./marker.md)

#### Inherited from

[`Evented`](./evented.md).[`setEventedParent`](./evented.md#seteventedparent)

* * *

### setLngLat()

> **setLngLat**(`lnglat`: [`LngLatLike`](../type-aliases/lnglatlike.md)): `this`

Set the marker’s geographical position and move it.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `lnglat` | [`LngLatLike`](../type-aliases/lnglatlike.md) | A [LngLat](./lnglat.md) describing where the marker should be located. |

#### Returns

`this`

#### Example

Create a new marker, set the longitude and latitude, and add it to the map

```ts
new Marker()
  .setLngLat([-65.017, -16.457])
  .addTo(map);
```

#### See

-   [Add custom icons with Markers](https://developer.trimblemaps.com/maps-sdk/examples/custom-marker-icons/)
-   [Create a draggable Marker](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-marker/)

* * *

### setOffset()

> **setOffset**(`offset`: [`PointLike`](../type-aliases/pointlike.md)): `this`

Sets the offset of the marker

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `offset` | [`PointLike`](../type-aliases/pointlike.md) | The offset in pixels as a [PointLike](../type-aliases/pointlike.md) object to apply relative to the element’s center. Negatives indicate left and up. |

#### Returns

`this`

* * *

### setOpacity()

> **setOpacity**(`opacity`?: `string`, `opacityWhenCovered`?: `string`): `this`

Sets the `opacity` and `opacityWhenCovered` properties of the marker. When called without arguments, resets opacity and opacityWhenCovered to defaults

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `opacity`? | `string` | Sets the `opacity` property of the marker. |
| `opacityWhenCovered`? | `string` | Sets the `opacityWhenCovered` property of the marker. |

#### Returns

`this`

* * *

### setPitchAlignment()

> **setPitchAlignment**(`alignment`?: [`Alignment`](../type-aliases/alignment.md)): `this`

Sets the `pitchAlignment` property of the marker.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `alignment`? | [`Alignment`](../type-aliases/alignment.md) | Sets the `pitchAlignment` property of the marker. If alignment is ‘auto’, it will automatically match `rotationAlignment`. |

#### Returns

`this`

* * *

### setPopup()

> **setPopup**(`popup`?: [`Popup`](./popup.md)): `this`

Binds a [Popup](./popup.md) to the [Marker](./marker.md).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `popup`? | [`Popup`](./popup.md) | An instance of the [Popup](./popup.md) class. If undefined or null, any popup set on this [Marker](./marker.md) instance is unset. |

#### Returns

`this`

#### Example

```ts
let marker = new Marker()
  .setLngLat([0, 0])
  .setPopup(new Popup().setHTML("<h1>Hello World!</h1>")) // add popup
  .addTo(map);
```

#### See

[Attach a popup to a marker instance](../../examples/pages/set-popup/index.md)

* * *

### setRotation()

> **setRotation**(`rotation`?: `number`): `this`

Sets the `rotation` property of the marker.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `rotation`? | `number` | The rotation angle of the marker (clockwise, in degrees), relative to its respective [Marker#setRotationAlignment](./marker.md#setrotationalignment) setting. |

#### Returns

`this`

* * *

### setRotationAlignment()

> **setRotationAlignment**(`alignment`?: [`Alignment`](../type-aliases/alignment.md)): `this`

Sets the `rotationAlignment` property of the marker.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `alignment`? | [`Alignment`](../type-aliases/alignment.md) | Sets the `rotationAlignment` property of the marker. defaults to ‘auto’ |

#### Returns

`this`

* * *

### toggleClassName()

> **toggleClassName**(`className`: `string`): `boolean`

Add or remove the given CSS class on the marker element, depending on whether the element currently has that class.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `className` | `string` | Non-empty string with CSS class name to add/remove |

#### Returns

`boolean`

if the class was removed return false, if class was added, then return true

#### Example

```ts
let marker = new Marker();
marker.toggleClassName("toggleClass");
```

* * *

### togglePopup()

> **togglePopup**(): `this`

Opens or closes the [Popup](./popup.md) instance that is bound to the [Marker](./marker.md), depending on the current state of the [Popup](./popup.md).

#### Returns

`this`

#### Example

```ts
let marker = new Marker()
  .setLngLat([0, 0])
  .setPopup(new Popup().setHTML("<h1>Hello World!</h1>"))
  .addTo(map);

marker.togglePopup(); // toggle popup open or closed
```
