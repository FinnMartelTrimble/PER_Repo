---
title: "API"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/"
section: "api-reference"
api_category: "other"
sdk_version: null
fetched_at: "2026-11-03T23:51:33.595Z"
---
# API

This file is intended as a reference for the important and public classes of this API. We recommend looking at the [examples](../../examples/pages/index.md) as they will help you the most to start with the Maps SDK.

Most of the classes written here have an “Options” object for initialization, it is recommended to check which options exist.

It is recommended to import what you need and then use it. Some examples for classes assume you did that. For example, import the `Map` class like this:

```ts
import { Map } from '@trimblemaps/trimblemaps-js';
const map = new Map(...)
```

Import declarations are omitted from the examples for brevity.

## Main

-   [Map](../classes/map.md)

## Markers and Controls

-   [AttributionControl](../classes/attributioncontrol.md)
-   [FullscreenControl](../classes/fullscreencontrol.md)
-   [GeolocateControl](../classes/geolocatecontrol.md)
-   [Hash](../classes/hash.md)
-   [LogoControl](../classes/logocontrol.md)
-   [Marker](../classes/marker.md)
-   [NavigationControl](../classes/navigationcontrol.md)
-   [Popup](../classes/popup.md)
-   [ScaleControl](../classes/scalecontrol.md)
-   [TerrainControl](../classes/terraincontrol.md)

## Geography and Geometry

-   [EdgeInsets](../classes/edgeinsets.md)
-   [LngLat](../classes/lnglat.md)
-   [LngLatBounds](../classes/lnglatbounds.md)
-   [MercatorCoordinate](../classes/mercatorcoordinate.md)
-   [LngLatBoundsLike](../type-aliases/lnglatboundslike.md)
-   [LngLatLike](../type-aliases/lnglatlike.md)
-   [PaddingOptions](../type-aliases/paddingoptions.md)
-   [PointLike](../type-aliases/pointlike.md)

## Handlers

-   [BoxZoomHandler](../classes/boxzoomhandler.md)
-   [CooperativeGesturesHandler](../classes/cooperativegestureshandler.md)
-   [DoubleClickZoomHandler](../classes/doubleclickzoomhandler.md)
-   [DragPanHandler](../classes/dragpanhandler.md)
-   [DragRotateHandler](../classes/dragrotatehandler.md)
-   [KeyboardHandler](../classes/keyboardhandler.md)
-   [ScrollZoomHandler](../classes/scrollzoomhandler.md)
-   [TwoFingersTouchPitchHandler](../classes/twofingerstouchpitchhandler.md)
-   [TwoFingersTouchRotateHandler](../classes/twofingerstouchrotatehandler.md)
-   [TwoFingersTouchZoomHandler](../classes/twofingerstouchzoomhandler.md)
-   [TwoFingersTouchZoomRotateHandler](../classes/twofingerstouchzoomrotatehandler.md)

## Sources

-   [CanvasSource](../classes/canvassource.md)
-   [GeoJSONSource](../classes/geojsonsource.md)
-   [ImageSource](../classes/imagesource.md)
-   [RasterDEMTileSource](../classes/rasterdemtilesource.md)
-   [RasterTileSource](../classes/rastertilesource.md)
-   [VectorTileSource](../classes/vectortilesource.md)
-   [VideoSource](../classes/videosource.md)
-   [Source](../interfaces/source.md)

## Event Related

-   [Evented](../classes/evented.md)
-   [MapMouseEvent](../classes/mapmouseevent.md)
-   [MapTouchEvent](../classes/maptouchevent.md)
-   [MapWheelEvent](../classes/mapwheelevent.md)
-   [ContentFilter](../type-aliases/contentfilter.md)
-   [ContentRemove](../type-aliases/contentremove.md)
-   [ContentVisibility](../type-aliases/contentvisibility.md)
-   [MapContextEvent](../type-aliases/mapcontextevent.md)
-   [MapDataEvent](../type-aliases/mapdataevent.md)
-   [MapEventType](../type-aliases/mapeventtype.md)
-   [MapLayerEventType](../type-aliases/maplayereventtype.md)
-   [MapLayerMouseEvent](../type-aliases/maplayermouseevent.md)
-   [MapLayerTouchEvent](../type-aliases/maplayertouchevent.md)
-   [MapLibreZoomEvent](../type-aliases/maplibrezoomevent.md)
-   [MapSourceDataEvent](../type-aliases/mapsourcedataevent.md)
-   [MapStyleDataEvent](../type-aliases/mapstyledataevent.md)
-   [MapStyleImageMissingEvent](../type-aliases/mapstyleimagemissingevent.md)
-   [MapTerrainEvent](../type-aliases/mapterrainevent.md)
-   [PointsofInterestEvent](../type-aliases/pointsofinterestevent.md)
-   [PointsofInterestLoading](../type-aliases/pointsofinterestloading.md)
-   [RoadSurfaceEvent](../type-aliases/roadsurfaceevent.md)
-   [RoadSurfaceLoading](../type-aliases/roadsurfaceloading.md)
-   [TrafficCameraEvent](../type-aliases/trafficcameraevent.md)
-   [TrafficCameraLoading](../type-aliases/trafficcameraloading.md)
-   [TrafficEvent](../type-aliases/trafficevent.md)
-   [TrafficIncidentEvent](../type-aliases/trafficincidentevent.md)
-   [TrafficIncidentLoading](../type-aliases/trafficincidentloading.md)
-   [TrafficLoading](../type-aliases/trafficloading.md)
-   [TrimbleMapsEvent](../type-aliases/trimblemapsevent.md)
-   [TruckRestrictionEvent](../type-aliases/truckrestrictionevent.md)
-   [TruckRestrictionLoading](../type-aliases/truckrestrictionloading.md)
-   [WeatherAlertEvent](../type-aliases/weatheralertevent.md)
-   [WeatherAlertEventname](../type-aliases/weatheralerteventname.md)
-   [WeatherAlertLoading](../type-aliases/weatheralertloading.md)
-   [WeatherCloudEvent](../type-aliases/weathercloudevent.md)
-   [WeatherCloudLoading](../type-aliases/weathercloudloading.md)
-   [WeatherRadarEvent](../type-aliases/weatherradarevent.md)
-   [WeatherRadarLoading](../type-aliases/weatherradarloading.md)
-   [customRoad](../type-aliases/customroad.md)
-   [customRoadLoading](../type-aliases/customroadloading.md)
-   [customplaces](../type-aliases/customplaces.md)
