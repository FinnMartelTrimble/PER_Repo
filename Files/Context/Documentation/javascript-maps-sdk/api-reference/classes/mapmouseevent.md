---
title: "MapMouseEvent"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/mapmouseevent/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:39:20.669Z"
---
# MapMouseEvent

`MapMouseEvent` is the event type for mouse-related map events.

## Example

```ts
// The `click` event is an example of a `MapMouseEvent`.
// Set up an event listener on the map.
map.on('click', (e) => {
  // The event object (e) contains information like the
  // coordinates of the point on the map that was clicked.
  console.log('A click event has occurred at ' + e.lngLat);
});
```

## Extends

-   [`Event`](./event.md)

## Implements

-   [`TrimbleMapsEvent`](../type-aliases/trimblemapsevent.md)<`MouseEvent`\>

## Accessors

### defaultPrevented

> `get` **defaultPrevented**(): `boolean`

`true` if `preventDefault` has been called.

#### Returns

`boolean`

## Methods

### preventDefault()

> **preventDefault**(): `void`

Prevents subsequent default processing of the event by the map.

Calling this method will prevent the following default map behaviors:

-   On `mousedown` events, the behavior of [DragPanHandler](./dragpanhandler.md)
-   On `mousedown` events, the behavior of [DragRotateHandler](./dragrotatehandler.md)
-   On `mousedown` events, the behavior of [BoxZoomHandler](./boxzoomhandler.md)
-   On `dblclick` events, the behavior of [DoubleClickZoomHandler](./doubleclickzoomhandler.md)

#### Returns

`void`

## Properties

### lngLat

> **lngLat**: [`LngLat`](./lnglat.md)

The geographic location on the map of the mouse cursor.

* * *

### originalEvent

> **originalEvent**: `MouseEvent`

The DOM event which caused the map event.

#### Implementation of

`TrimbleMapsEvent.originalEvent`

* * *

### point

> **point**: `Point`

The pixel coordinates of the mouse cursor, relative to the map and measured from the top left corner.

* * *

### target

> **target**: [`Map`](./map.md)

The `Map` object that fired the event.

#### Implementation of

`TrimbleMapsEvent.target`

* * *

### type

> **type**: `"click"` | `"contextmenu"` | `"dblclick"` | `"mousedown"` | `"mouseenter"` | `"mouseleave"` | `"mousemove"` | `"mouseout"` | `"mouseover"` | `"mouseup"`

The event type

#### Implementation of

`TrimbleMapsEvent.type`

#### Overrides

`Event.type`
