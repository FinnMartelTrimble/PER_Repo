---
title: "MapTouchEvent"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/maptouchevent/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:39:23.972Z"
---
# MapTouchEvent

`MapTouchEvent` is the event type for touch-related map events.

## Extends

-   [`Event`](./event.md)

## Implements

-   [`TrimbleMapsEvent`](../type-aliases/trimblemapsevent.md)<`TouchEvent`\>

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

-   On `touchstart` events, the behavior of [DragPanHandler](./dragpanhandler.md)
-   On `touchstart` events, the behavior of [TwoFingersTouchZoomRotateHandler](./twofingerstouchzoomrotatehandler.md)

#### Returns

`void`

## Properties

### lngLat

> **lngLat**: [`LngLat`](./lnglat.md)

The geographic location on the map of the center of the touch event points.

* * *

### lngLats

> **lngLats**: [`LngLat`](./lnglat.md)\[\]

The geographical locations on the map corresponding to a [touch event’s `touches`](https://developer.mozilla.org/en-US/docs/Web/API/TouchEvent/touches) property.

* * *

### originalEvent

> **originalEvent**: `TouchEvent`

The DOM event which caused the map event.

#### Implementation of

`TrimbleMapsEvent.originalEvent`

* * *

### point

> **point**: `Point`

The pixel coordinates of the center of the touch event points, relative to the map and measured from the top left corner.

* * *

### points

> **points**: `Point`\[\]

The array of pixel coordinates corresponding to a [touch event’s `touches`](https://developer.mozilla.org/en-US/docs/Web/API/TouchEvent/touches) property.

* * *

### target

> **target**: [`Map`](./map.md)

The `Map` object that fired the event.

#### Implementation of

`TrimbleMapsEvent.target`

* * *

### type

> **type**: `"touchcancel"` | `"touchend"` | `"touchmove"` | `"touchstart"`

The event type.

#### Implementation of

`TrimbleMapsEvent.type`

#### Overrides

`Event.type`
