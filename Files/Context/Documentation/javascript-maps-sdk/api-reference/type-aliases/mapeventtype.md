---
title: "MapEventType"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/mapeventtype/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:12.438Z"
---
# MapEventType

> **MapEventType**: `object`

`MapEventType` - a mapping between the event name and the event value. These events are used with the [Map#on](../classes/map.md#on) method. When using a `layerId` with [Map#on](../classes/map.md#on) method, please refer to [MapLayerEventType](./maplayereventtype.md). The following example can be used for all the events.

## Example

```ts
// Initialize the map
let map = new TrimbleMaps.Map({ // map options });
// Set an event listener
map.on('the-event-name', () => {
  console.log('An event has occurred!');
});
```

## Type declaration

### boxzoomcancel

> **boxzoomcancel**: [`TrimbleMapsZoomEvent`](./trimblemapszoomevent.md)

Fired when the user cancels a “box zoom” interaction, or when the bounding box does not meet the minimum size threshold. See [BoxZoomHandler](../classes/boxzoomhandler.md).

### boxzoomend

> **boxzoomend**: [`TrimbleMapsZoomEvent`](./trimblemapszoomevent.md)

Fired when a “box zoom” interaction ends. See [BoxZoomHandler](../classes/boxzoomhandler.md).

### boxzoomstart

> **boxzoomstart**: [`TrimbleMapsZoomEvent`](./trimblemapszoomevent.md)

Fired when a “box zoom” interaction starts. See [BoxZoomHandler](../classes/boxzoomhandler.md).

### click

> **click**: [`MapMouseEvent`](../classes/mapmouseevent.md)

Fired when a pointing device (usually a mouse) is pressed and released at the same point on the map.

#### See

-   [Measure distances](https://developer.trimblemaps.com/maps-sdk/examples/measure/)
-   [Center the map on a clicked symbol](../../examples/pages/center-on-symbol/index.md)

### contentfilter

> **contentfilter**: [`ContentFilter`](./contentfilter.md)

Fired when content filter changes

### contentremove

> **contentremove**: [`ContentRemove`](./contentremove.md)

Fired when content is removed

### contentvisibility

> **contentvisibility**: [`ContentVisibility`](./contentvisibility.md)

Fired when content visibility changes

### contextmenu

> **contextmenu**: [`MapMouseEvent`](../classes/mapmouseevent.md)

Fired when the right button of the mouse is clicked or the context menu key is pressed within the map.

### customplaces

> **customplaces**: [`customplaces`](./customplaces.md)

Fires when custom places layer loaded

### customroad

> **customroad**: [`customRoad`](./customroad.md)

Fired when customroad is loaded

### customroadloading

> **customroadloading**: [`customRoadLoading`](./customroadloading.md)

Fired when customroad is loading

### data

> **data**: [`MapDataEvent`](./mapdataevent.md)

Fired when any map data loads or changes. See [MapDataEvent](./mapdataevent.md) for more information.

#### See

[Display HTML clusters with custom properties](../../examples/pages/cluster-html/index.md)

### dataabort

> **dataabort**: [`MapDataEvent`](./mapdataevent.md)

Fired when a request for one of the map’s sources’ tiles or data is aborted.

### dataloading

> **dataloading**: [`MapDataEvent`](./mapdataevent.md)

Fired when any map data (style, source, tile, etc) begins loading or changing asynchronously. All `dataloading` events are followed by a `data`, `dataabort` or `error` event.

### dblclick

> **dblclick**: [`MapMouseEvent`](../classes/mapmouseevent.md)

Fired when a pointing device (usually a mouse) is pressed and released twice at the same point on the map in rapid succession.

**Note:** Under normal conditions, this event will be preceded by two `click` events.

### drag

> **drag**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired repeatedly during a “drag to pan” interaction. See [DragPanHandler](../classes/dragpanhandler.md).

### dragend

> **dragend**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired when a “drag to pan” interaction ends. See [DragPanHandler](../classes/dragpanhandler.md).

#### See

[Create a draggable marker](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-marker/)

### dragstart

> **dragstart**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired when a “drag to pan” interaction starts. See [DragPanHandler](../classes/dragpanhandler.md).

### error

> **error**: `ErrorEvent`

Fired when an error occurs. This is GL JS’s primary error reporting mechanism. We use an event instead of `throw` to better accommodate asynchronous operations. If no listeners are bound to the `error` event, the error will be printed to the console.

### idle

> **idle**: [`TrimbleMapsEvent`](./trimblemapsevent.md)

Fired after the last frame rendered before the map enters an “idle” state:

-   No camera transitions are in progress
-   All currently requested tiles have loaded
-   All fade/transition animations have completed

### load

> **load**: [`TrimbleMapsEvent`](./trimblemapsevent.md)

Fired immediately after all necessary resources have been downloaded and the first visually complete rendering of the map has occurred.

#### See

-   [Draw GeoJSON points](../../examples/pages/geojson-markers/index.md)
-   [Add live realtime data](https://developer.trimblemaps.com/maps-sdk/examples/live-geojson/)
-   [Animate a point](https://developer.trimblemaps.com/maps-sdk/examples/animate-point-along-line/)

### mousedown

> **mousedown**: [`MapMouseEvent`](../classes/mapmouseevent.md)

Fired when a pointing device (usually a mouse) is pressed within the map.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### mousemove

> **mousemove**: [`MapMouseEvent`](../classes/mapmouseevent.md)

Fired when a pointing device (usually a mouse) is moved while the cursor is inside the map. As you move the cursor across the map, the event will fire every time the cursor changes position within the map.

#### See

-   [Get coordinates of the mouse pointer](../../examples/pages/mouse-position/index.md)
-   [Highlight features under the mouse pointer](../../examples/pages/hover-styles/index.md)
-   [Display a popup on over](https://developer.trimblemaps.com/maps-sdk/examples/popup-on-hover/)

### mouseout

> **mouseout**: [`MapMouseEvent`](../classes/mapmouseevent.md)

Fired when a point device (usually a mouse) leaves the map’s canvas.

### mouseover

> **mouseover**: [`MapMouseEvent`](../classes/mapmouseevent.md)

Fired when a pointing device (usually a mouse) is moved within the map. As you move the cursor across a web page containing a map, the event will fire each time it enters the map or any child elements.

#### See

-   [Get coordinates of the mouse pointer](../../examples/pages/mouse-position/index.md)
-   [Highlight features under the mouse pointer](../../examples/pages/hover-styles/index.md)
-   [Display a popup on hover](https://developer.trimblemaps.com/maps-sdk/examples/popup-on-hover/)

### mouseup

> **mouseup**: [`MapMouseEvent`](../classes/mapmouseevent.md)

Fired when a pointing device (usually a mouse) is released within the map.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### move

> **move**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `WheelEvent` | `undefined`\>

Fired repeatedly during an animated transition from one view to another, as the result of either user interaction or methods such as [Map#flyTo](../classes/map.md#flyto).

#### See

[Display HTML clusters with custom properties](../../examples/pages/cluster-html/index.md)

### moveend

> **moveend**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `WheelEvent` | `undefined`\>

Fired just after the map completes a transition from one view to another, as the result of either user interaction or methods such as [Map#jumpTo](../classes/map.md#jumpto).

#### See

[Display HTML clusters with custom properties](../../examples/pages/cluster-html/index.md)

### movestart

> **movestart**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `WheelEvent` | `undefined`\>

Fired just before the map begins a transition from one view to another, as the result of either user interaction or methods such as [Map#jumpTo](../classes/map.md#jumpto).

### pitch

> **pitch**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired repeatedly during the map’s pitch (tilt) animation between one state and another as the result of either user interaction or methods such as [Map#flyTo](../classes/map.md#flyto).

### pitchend

> **pitchend**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired immediately after the map’s pitch (tilt) finishes changing as the result of either user interaction or methods such as [Map#flyTo](../classes/map.md#flyto).

### pitchstart

> **pitchstart**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired whenever the map’s pitch (tilt) begins a change as the result of either user interaction or methods such as [Map#flyTo](../classes/map.md#flyto) .

### pointsofinterest

> **pointsofinterest**: [`PointsofInterestEvent`](./pointsofinterestevent.md)

Fired when pointsofinterest is loaded

### pointsofinterestloading

> **pointsofinterestloading**: [`PointsofInterestLoading`](./pointsofinterestloading.md)

Fired when pointsofinterest is loading

### remove

> **remove**: [`TrimbleMapsEvent`](./trimblemapsevent.md)

Fired immediately after the map has been removed with [Map#remove](../classes/map.md#remove).

### render

> **render**: [`TrimbleMapsEvent`](./trimblemapsevent.md)

Fired whenever the map is drawn to the screen, as the result of

-   a change to the map’s position, zoom, pitch, or bearing
-   a change to the map’s style
-   a change to a GeoJSON source
-   the loading of a vector tile, GeoJSON file, glyph, or sprite

### resize

> **resize**: [`TrimbleMapsEvent`](./trimblemapsevent.md)

Fired immediately after the map has been resized.

### roadsurface

> **roadsurface**: [`RoadSurfaceEvent`](./roadsurfaceevent.md)

Fired when roadsurface is loaded

### roadsurfaceloading

> **roadsurfaceloading**: [`RoadSurfaceLoading`](./roadsurfaceloading.md)

Fired when roadsurface is loading

### rotate

> **rotate**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired repeatedly during a “drag to rotate” interaction. See [DragRotateHandler](../classes/dragrotatehandler.md).

### rotateend

> **rotateend**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired when a “drag to rotate” interaction ends. See [DragRotateHandler](../classes/dragrotatehandler.md).

### rotatestart

> **rotatestart**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `undefined`\>

Fired when a “drag to rotate” interaction starts. See [DragRotateHandler](../classes/dragrotatehandler.md).

### sourcedata

> **sourcedata**: [`MapSourceDataEvent`](./mapsourcedataevent.md)

Fired when one of the map’s sources loads or changes, including if a tile belonging to a source loads or changes.

### sourcedataabort

> **sourcedataabort**: [`MapSourceDataEvent`](./mapsourcedataevent.md)

Fired when a request for one of the map’s sources’ data is aborted.

### sourcedataloading

> **sourcedataloading**: [`MapSourceDataEvent`](./mapsourcedataevent.md)

Fired when one of the map’s sources begins loading or changing asynchronously. All `sourcedataloading` events are followed by a `sourcedata`, `sourcedataabort` or `error` event.

### styledata

> **styledata**: [`MapStyleDataEvent`](./mapstyledataevent.md)

Fired when the map’s style loads or changes.

### styledataloading

> **styledataloading**: [`MapStyleDataEvent`](./mapstyledataevent.md)

Fired when the map’s style begins loading or changing asynchronously. All `styledataloading` events are followed by a `styledata` or `error` event.

### styleimagemissing

> **styleimagemissing**: [`MapStyleImageMissingEvent`](./mapstyleimagemissingevent.md)

Fired when an icon or pattern needed by the style is missing. The missing image can be added with [Map#addImage](../classes/map.md#addimage) within this event listener callback to prevent the image from being skipped. This event can be used to dynamically generate icons and patterns.

#### See

[Generate and add a missing icon to the map](../../examples/pages/add-image-missing-generated/index.md)

### terrain

> **terrain**: [`MapTerrainEvent`](./mapterrainevent.md)

Fired when terrain is changed

### tiledataloading

> **tiledataloading**: [`MapDataEvent`](./mapdataevent.md)

### touchcancel

> **touchcancel**: [`MapTouchEvent`](../classes/maptouchevent.md)

Fired when a [`touchcancel`](https://developer.mozilla.org/en-US/docs/Web/Events/touchcancel) event occurs within the map.

### touchend

> **touchend**: [`MapTouchEvent`](../classes/maptouchevent.md)

Fired when a [`touchend`](https://developer.mozilla.org/en-US/docs/Web/Events/touchend) event occurs within the map.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### touchmove

> **touchmove**: [`MapTouchEvent`](../classes/maptouchevent.md)

Fired when a [`touchmove`](https://developer.mozilla.org/en-US/docs/Web/Events/touchmove) event occurs within the map.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### touchstart

> **touchstart**: [`MapTouchEvent`](../classes/maptouchevent.md)

Fired when a [`touchstart`](https://developer.mozilla.org/en-US/docs/Web/Events/touchstart) event occurs within the map.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

### traffic

> **traffic**: [`TrafficEvent`](./trafficevent.md)

Fired when traffic is loaded

### trafficcamera

> **trafficcamera**: [`TrafficCameraEvent`](./trafficcameraevent.md)

Fired when trafficcamera is loaded

### trafficcameraloading

> **trafficcameraloading**: [`TrafficCameraLoading`](./trafficcameraloading.md)

Fired when trafficcamera is loading

### trafficincident

> **trafficincident**: [`TrafficIncidentEvent`](./trafficincidentevent.md)

Fired when trafficincident is loaded

### trafficincidentloading

> **trafficincidentloading**: [`TrafficIncidentLoading`](./trafficincidentloading.md)

Fired when trafficincident is loading

### trafficloading

> **trafficloading**: [`TrafficLoading`](./trafficloading.md)

Fired when traffic is loading

### truckrestriction

> **truckrestriction**: [`TruckRestrictionEvent`](./truckrestrictionevent.md)

Fired when truckrestriction is loaded

### truckrestrictionloading

> **truckrestrictionloading**: [`TruckRestrictionLoading`](./truckrestrictionloading.md)

Fired when truckrestriction is loading

### weatheralert

> **weatheralert**: [`WeatherAlertEvent`](./weatheralertevent.md)

Fired when weatheralert is loaded

### weatheralerteventname

> **weatheralerteventname**: [`WeatherAlertEventname`](./weatheralerteventname.md)

Fired when customroad is loading

### weatheralertloading

> **weatheralertloading**: [`WeatherAlertLoading`](./weatheralertloading.md)

Fired when weatheralert is loading

### weathercloud

> **weathercloud**: [`WeatherCloudEvent`](./weathercloudevent.md)

Fired when weathercloud is loaded

### weathercloudloading

> **weathercloudloading**: [`WeatherCloudLoading`](./weathercloudloading.md)

Fired when weathercloud is loading

### weatherradar

> **weatherradar**: [`WeatherRadarEvent`](./weatherradarevent.md)

Fired when weatherradar is loaded

### weatherradarloading

> **weatherradarloading**: [`WeatherRadarLoading`](./weatherradarloading.md)

Fired when weatherradar is loading

### webglcontextlost

> **webglcontextlost**: [`MapContextEvent`](./mapcontextevent.md)

Fired when the WebGL context is lost.

### webglcontextrestored

> **webglcontextrestored**: [`MapContextEvent`](./mapcontextevent.md)

Fired when the WebGL context is restored.

### wheel

> **wheel**: [`MapWheelEvent`](../classes/mapwheelevent.md)

Fired when a [`wheel`](https://developer.mozilla.org/en-US/docs/Web/Events/wheel) event occurs within the map.

### zoom

> **zoom**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `WheelEvent` | `undefined`\>

Fired repeatedly during an animated transition from one zoom level to another, as the result of either user interaction or methods such as [Map#flyTo](../classes/map.md#flyto).

### zoomend

> **zoomend**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `WheelEvent` | `undefined`\>

Fired just after the map completes a transition from one zoom level to another, as the result of either user interaction or methods such as [Map#flyTo](../classes/map.md#flyto).

### zoomstart

> **zoomstart**: [`TrimbleMapsEvent`](./trimblemapsevent.md)<`MouseEvent` | `TouchEvent` | `WheelEvent` | `undefined`\>

Fired just before the map begins a transition from one zoom level to another, as the result of either user interaction or methods such as [Map#flyTo](../classes/map.md#flyto).
