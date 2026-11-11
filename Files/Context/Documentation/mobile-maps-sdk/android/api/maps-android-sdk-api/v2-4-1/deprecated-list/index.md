---
title: "Deprecated API"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/deprecated-list.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:37:51.144Z"
---
# Deprecated API

## Contents

-   [Interfaces](./index.md#interface)
-   [Classes](./index.md#class)
-   [Fields](./index.md#field)
-   [Methods](./index.md#method)
-   [Constructors](./index.md#constructor)

-   Deprecated Interfaces

    | Interface | Description |
    | --- | --- |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.InfoWindowAdapter](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.InfoWindowAdapter/index.md) |
    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMarkerClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMarkerClickListener/index.md) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnPolygonClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnPolygonClickListener/index.md) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnPolylineClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnPolylineClickListener/index.md) |

    Use TrimbleMaps Annotation Plugin instead instead

     |

-   Deprecated Classes

    | Class | Description |
    | --- | --- |
    | [com.trimblemaps.mapsdk.annotations.Annotation](../com/trimblemaps/mapsdk/annotations/Annotation/index.md) |
    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.BaseMarkerOptions](../com/trimblemaps/mapsdk/annotations/BaseMarkerOptions/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.BasePointCollection](../com/trimblemaps/mapsdk/annotations/BasePointCollection/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.BubbleLayout](../com/trimblemaps/mapsdk/annotations/BubbleLayout/index.md) |  |
    | [com.trimblemaps.mapsdk.annotations.Icon](../com/trimblemaps/mapsdk/annotations/Icon/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.IconFactory](../com/trimblemaps/mapsdk/annotations/IconFactory/index.md) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.annotations.InfoWindow](../com/trimblemaps/mapsdk/annotations/InfoWindow/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.Marker](../com/trimblemaps/mapsdk/annotations/Marker/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.MarkerOptions](../com/trimblemaps/mapsdk/annotations/MarkerOptions/index.md) |  |
    | [com.trimblemaps.mapsdk.annotations.Polygon](../com/trimblemaps/mapsdk/annotations/Polygon/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.PolygonOptions](../com/trimblemaps/mapsdk/annotations/PolygonOptions/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.Polyline](../com/trimblemaps/mapsdk/annotations/Polyline/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |
    | [com.trimblemaps.mapsdk.annotations.PolylineOptions](../com/trimblemaps/mapsdk/annotations/PolylineOptions/index.md) |

    Use TrimbleMaps Annotation Plugin instead

     |

-   Deprecated Fields

    | Field | Description |
    | --- | --- |
    | [com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MAXIMUM\_SCALE\_FACTOR\_CLAMP](../com/trimblemaps/mapsdk/constants/TrimbleMapsConstants/index.md#MAXIMUM_SCALE_FACTOR_CLAMP) |
    unused

     |
    | [com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MINIMUM\_ANGULAR\_VELOCITY](../com/trimblemaps/mapsdk/constants/TrimbleMapsConstants/index.md#MINIMUM_ANGULAR_VELOCITY) |

    unused, see [`TrimbleMapsConstants.ROTATE_VELOCITY_RATIO_THRESHOLD`](../com/trimblemaps/mapsdk/constants/TrimbleMapsConstants/index.md#ROTATE_VELOCITY_RATIO_THRESHOLD)

     |
    | [com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MINIMUM\_SCALE\_FACTOR\_CLAMP](../com/trimblemaps/mapsdk/constants/TrimbleMapsConstants/index.md#MINIMUM_SCALE_FACTOR_CLAMP) |

    unused

     |
    | [com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.ROTATION\_THRESHOLD\_INCREASE\_WHEN\_SCALING](../com/trimblemaps/mapsdk/constants/TrimbleMapsConstants/index.md#ROTATION_THRESHOLD_INCREASE_WHEN_SCALING) |

    unused, see [`UiSettings.setDisableRotateWhenScaling(boolean)`](../com/trimblemaps/mapsdk/maps/UiSettings/index.md#setDisableRotateWhenScaling\(boolean\))

     |

-   Deprecated Methods

    | Method | Description |
    | --- | --- |
    | [com.trimblemaps.mapsdk.location.LocationComponentOptions.Builder.padding(int\[\])](../com/trimblemaps/mapsdk/location/LocationComponentOptions.Builder/index.md#padding\(int%5B%5D\)) |
    Use `CameraPosition.Builder.padding(double, double, double, double)` or `CameraUpdateFactory.paddingTo(double, double, double, double)` instead.

     |
    | [com.trimblemaps.mapsdk.maps.Projection.invalidateContentPadding()](../com/trimblemaps/mapsdk/maps/Projection/index.md#invalidateContentPadding\(\)) |

    unused

     |
    | [com.trimblemaps.mapsdk.maps.renderer.glsurfaceview.TrimbleMapsGLSurfaceView.surfaceRedrawNeeded(SurfaceHolder)](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/TrimbleMapsGLSurfaceView/index.md#surfaceRedrawNeeded\(android.view.SurfaceHolder\)) |  |
    | [com.trimblemaps.mapsdk.maps.Style.Builder.fromUrl(String)](../com/trimblemaps/mapsdk/maps/Style.Builder/index.md#fromUrl\(java.lang.String\)) |

    use [`Style.Builder.fromUri(String)`](../com/trimblemaps/mapsdk/maps/Style.Builder/index.md#fromUri\(java.lang.String\)) instead

     |
    | [com.trimblemaps.mapsdk.maps.Style.getUrl()](../com/trimblemaps/mapsdk/maps/Style/index.md#getUrl\(\)) |

    use [`Style.getUri()`](../com/trimblemaps/mapsdk/maps/Style/index.md#getUri\(\)) instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.addMarker(BaseMarkerOptions)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#addMarker\(com.trimblemaps.mapsdk.annotations.BaseMarkerOptions\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.addMarker(MarkerOptions)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#addMarker\(com.trimblemaps.mapsdk.annotations.MarkerOptions\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.addMarkers(List<? extends BaseMarkerOptions>)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#addMarkers\(java.util.List\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.addPolygon(PolygonOptions)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#addPolygon\(com.trimblemaps.mapsdk.annotations.PolygonOptions\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.addPolygons(List<PolygonOptions>)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#addPolygons\(java.util.List\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.addPolyline(PolylineOptions)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#addPolyline\(com.trimblemaps.mapsdk.annotations.PolylineOptions\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.addPolylines(List<PolylineOptions>)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#addPolylines\(java.util.List\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.clear()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#clear\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.cycleDebugOptions()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#cycleDebugOptions\(\)) |

    use [`TrimbleMapsMap.setDebugActive(boolean)`](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setDebugActive\(boolean\))

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.deselectMarker(Marker)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#deselectMarker\(com.trimblemaps.mapsdk.annotations.Marker\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.deselectMarkers()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#deselectMarkers\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getAnnotation(long)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getAnnotation\(long\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getAnnotations()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getAnnotations\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getInfoWindowAdapter()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getInfoWindowAdapter\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getMarkers()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getMarkers\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getPadding()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getPadding\(\)) |

    Use `CameraPosition.padding` instead.

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getPolygons()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getPolygons\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getPolylines()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getPolylines\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getPrefetchesTiles()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getPrefetchesTiles\(\)) |

    Use [`TrimbleMapsMap.getPrefetchZoomDelta()`](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getPrefetchZoomDelta\(\)) instead.

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.getSelectedMarkers()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#getSelectedMarkers\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.isAllowConcurrentMultipleOpenInfoWindows()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#isAllowConcurrentMultipleOpenInfoWindows\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.removeAnnotation(long)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#removeAnnotation\(long\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.removeAnnotation(Annotation)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#removeAnnotation\(com.trimblemaps.mapsdk.annotations.Annotation\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.removeAnnotations()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#removeAnnotations\(\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.removeAnnotations(List<? extends Annotation>)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#removeAnnotations\(java.util.List\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.removeMarker(Marker)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#removeMarker\(com.trimblemaps.mapsdk.annotations.Marker\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.removePolygon(Polygon)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#removePolygon\(com.trimblemaps.mapsdk.annotations.Polygon\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.removePolyline(Polyline)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#removePolyline\(com.trimblemaps.mapsdk.annotations.Polyline\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.selectMarker(Marker)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#selectMarker\(com.trimblemaps.mapsdk.annotations.Marker\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.setAllowConcurrentMultipleOpenInfoWindows(boolean)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setAllowConcurrentMultipleOpenInfoWindows\(boolean\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.setInfoWindowAdapter(TrimbleMapsMap.InfoWindowAdapter)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setInfoWindowAdapter\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.InfoWindowAdapter\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.setOnMarkerClickListener(TrimbleMapsMap.OnMarkerClickListener)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setOnMarkerClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMarkerClickListener\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.setOnPolygonClickListener(TrimbleMapsMap.OnPolygonClickListener)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setOnPolygonClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnPolygonClickListener\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.setOnPolylineClickListener(TrimbleMapsMap.OnPolylineClickListener)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setOnPolylineClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnPolylineClickListener\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.setPadding(int, int, int, int)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setPadding\(int,int,int,int\)) |

    Use `CameraPosition.Builder.padding(double, double, double, double)` or `CameraUpdateFactory.paddingTo(double, double, double, double)` instead.

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.setPrefetchesTiles(boolean)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setPrefetchesTiles\(boolean\)) |

    Use [`TrimbleMapsMap.setPrefetchZoomDelta(int)`](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#setPrefetchZoomDelta\(int\)) instead.

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.updateMarker(Marker)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#updateMarker\(com.trimblemaps.mapsdk.annotations.Marker\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.updatePolygon(Polygon)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#updatePolygon\(com.trimblemaps.mapsdk.annotations.Polygon\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMap.updatePolyline(Polyline)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#updatePolyline\(com.trimblemaps.mapsdk.annotations.Polyline\)) |

    Use TrimbleMaps Annotation Plugin instead instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions.apiBaseUrl(String)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#apiBaseUrl\(java.lang.String\)) |

    use `TrimbleMapsMapOptions.apiBaseUri` instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions.getApiBaseUrl()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#getApiBaseUrl\(\)) |

    use [`TrimbleMapsMapOptions.getApiBaseUri()`](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#getApiBaseUri\(\)) instead

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions.getPrefetchesTiles()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#getPrefetchesTiles\(\)) |

    Use [`TrimbleMapsMapOptions.getPrefetchZoomDelta()`](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#getPrefetchZoomDelta\(\)) instead.

     |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions.setPrefetchesTiles(boolean)](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#setPrefetchesTiles\(boolean\)) |

    Use [`TrimbleMapsMapOptions.setPrefetchZoomDelta(int)`](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#setPrefetchZoomDelta\(int\)) instead.

     |
    | [com.trimblemaps.mapsdk.maps.UiSettings.isIncreaseRotateThresholdWhenScaling()](../com/trimblemaps/mapsdk/maps/UiSettings/index.md#isIncreaseRotateThresholdWhenScaling\(\)) |

    unused, see [`UiSettings.isDisableRotateWhenScaling()`](../com/trimblemaps/mapsdk/maps/UiSettings/index.md#isDisableRotateWhenScaling\(\)) instead

     |
    | [com.trimblemaps.mapsdk.maps.UiSettings.setIncreaseRotateThresholdWhenScaling(boolean)](../com/trimblemaps/mapsdk/maps/UiSettings/index.md#setIncreaseRotateThresholdWhenScaling\(boolean\)) |

    unused, see [`UiSettings.setDisableRotateWhenScaling(boolean)`](../com/trimblemaps/mapsdk/maps/UiSettings/index.md#setDisableRotateWhenScaling\(boolean\)) instead

     |
    | [com.trimblemaps.mapsdk.storage.FileSource.setResourcesCachePath(Context, String, FileSource.ResourcesCachePathChangeCallback)](../com/trimblemaps/mapsdk/storage/FileSource/index.md#setResourcesCachePath\(android.content.Context,java.lang.String,com.trimblemaps.mapsdk.storage.FileSource.ResourcesCachePathChangeCallback\)) |

    Use [`FileSource.setResourcesCachePath(String, ResourcesCachePathChangeCallback)`](../com/trimblemaps/mapsdk/storage/FileSource/index.md#setResourcesCachePath\(java.lang.String,com.trimblemaps.mapsdk.storage.FileSource.ResourcesCachePathChangeCallback\))

     |
    | [com.trimblemaps.mapsdk.style.layers.CustomLayer.update()](../com/trimblemaps/mapsdk/style/layers/CustomLayer/index.md#update\(\)) |

    Use [`TrimbleMapsMap.triggerRepaint()`](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md#triggerRepaint\(\)) instead.

     |
    | [com.trimblemaps.mapsdk.style.layers.TransitionOptions.fromTransitionOptions(long, long)](../com/trimblemaps/mapsdk/style/layers/TransitionOptions/index.md#fromTransitionOptions\(long,long\)) |

    use `TransitionOptions.fromTransitionOptions(long, long, boolean)` instead

     |
    | [com.trimblemaps.mapsdk.utils.BitmapUtils.mergeBitmap(Bitmap, Bitmap)](../com/trimblemaps/mapsdk/utils/BitmapUtils/index.md#mergeBitmap\(android.graphics.Bitmap,android.graphics.Bitmap\)) |

    [`BitmapUtils.mergeBitmaps(Bitmap, Bitmap)`](../com/trimblemaps/mapsdk/utils/BitmapUtils/index.md#mergeBitmaps\(android.graphics.Bitmap,android.graphics.Bitmap\)) should be used instead, as it does not shift the input by 10px to the right and bottom.

     |

-   Deprecated Constructors

    | Constructor | Description |
    | --- | --- |
    | [com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions()](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#%3Cinit%3E\(\)) |
    Use [`TrimbleMapsMapOptions.createFromAttributes(Context, AttributeSet)`](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md#createFromAttributes\(android.content.Context,android.util.AttributeSet\)) instead.

     |
    | [com.trimblemaps.mapsdk.style.types.FormattedSection(String, Number)](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String,java.lang.Number\)) |

    use [`FormattedSection(String)`](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

     |
    | [com.trimblemaps.mapsdk.style.types.FormattedSection(String, Number, String\[\])](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D\)) |

    use [`FormattedSection(String)`](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

     |
    | [com.trimblemaps.mapsdk.style.types.FormattedSection(String, String\[\])](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String,java.lang.String%5B%5D\)) |

    use [`FormattedSection(String)`](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

     |
