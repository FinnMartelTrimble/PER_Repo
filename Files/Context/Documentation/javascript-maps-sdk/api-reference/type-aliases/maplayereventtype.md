---
title: "MapLayerEventType"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/maplayereventtype/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:15.213Z"
---
# MapLayerEventType

> **MapLayerEventType**: `object`

`MapLayerEventType` - a mapping between the event name and the event. **Note:** These events are compatible with the optional `layerId` parameter. If `layerId` is included as the second argument in [Map#on](../classes/map.md#on), the event listener will fire only when the event action contains a visible portion of the specified layer. The following example can be used for all the events.

## Example

```ts
// Initialize the map
let map = new Map({ // map options });
// Set an event listener for a specific layer
map.on('the-event-name', 'poi-label', (e) => {
  console.log('An event has occurred on a visible portion of the poi-label layer');
});
```

## Type declaration

### click

> **click**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a pointing device (usually a mouse) is pressed and released contains a visible portion of the specified layer.

#### See

-   [Measure distances](https://developer.trimblemaps.com/maps-sdk/examples/measure/)
-   [Center the map on a clicked symbol](../../examples/pages/center-on-symbol/index.md)

### contextmenu

> **contextmenu**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when the right button of the mouse is clicked or the context menu key is pressed within visible portion of the specified layer.

### dblclick

> **dblclick**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a pointing device (usually a mouse) is pressed and released twice contains a visible portion of the specified layer.

**Note:** Under normal conditions, this event will be preceded by two `click` events.

### mousedown

> **mousedown**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a pointing device (usually a mouse) is pressed while inside a visible portion of the specified layer.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### mouseenter

> **mouseenter**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a pointing device (usually a mouse) enters a visible portion of a specified layer from outside that layer or outside the map canvas.

#### See

-   [Center the map on a clicked symbol](../../examples/pages/center-on-symbol/index.md)
-   [Display a popup on click](https://developer.trimblemaps.com/maps-sdk/examples/popup-on-click/)

### mouseleave

> **mouseleave**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a pointing device (usually a mouse) leaves a visible portion of a specified layer, or leaves the map canvas.

#### See

-   [Highlight features under the mouse pointer](../../examples/pages/hover-styles/index.md)
-   [Display a popup on click](https://developer.trimblemaps.com/maps-sdk/examples/popup-on-click/)

### mousemove

> **mousemove**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a pointing device (usually a mouse) is moved while the cursor is inside a visible portion of the specified layer. As you move the cursor across the layer, the event will fire every time the cursor changes position within that layer.

#### See

-   [Get coordinates of the mouse pointer](../../examples/pages/mouse-position/index.md)
-   [Highlight features under the mouse pointer](../../examples/pages/hover-styles/index.md)
-   [Display a popup on over](https://developer.trimblemaps.com/maps-sdk/examples/popup-on-hover/)

### mouseout

> **mouseout**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a point device (usually a mouse) leaves the visible portion of the specified layer.

### mouseover

> **mouseover**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a pointing device (usually a mouse) is moved inside a visible portion of the specified layer.

#### See

-   [Get coordinates of the mouse pointer](../../examples/pages/mouse-position/index.md)
-   [Highlight features under the mouse pointer](../../examples/pages/hover-styles/index.md)
-   [Display a popup on hover](https://developer.trimblemaps.com/maps-sdk/examples/popup-on-hover/)

### mouseup

> **mouseup**: [`MapLayerMouseEvent`](./maplayermouseevent.md)

Fired when a pointing device (usually a mouse) is released while inside a visible portion of the specified layer.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### touchcancel

> **touchcancel**: [`MapLayerTouchEvent`](./maplayertouchevent.md)

Fired when a [`touchstart`](https://developer.mozilla.org/en-US/docs/Web/Events/touchstart) event occurs within the visible portion of the specified layer.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### touchend

> **touchend**: [`MapLayerTouchEvent`](./maplayertouchevent.md)

Fired when a [`touchend`](https://developer.mozilla.org/en-US/docs/Web/Events/touchend) event occurs within the visible portion of the specified layer.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### touchstart

> **touchstart**: [`MapLayerTouchEvent`](./maplayertouchevent.md)

Fired when a [`touchstart`](https://developer.mozilla.org/en-US/docs/Web/Events/touchstart) event occurs within the visible portion of the specified layer.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)
