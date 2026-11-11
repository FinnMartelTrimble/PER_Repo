---
title: "All Classes and Interfaces"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/allclasses-index.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:48.770Z"
---
# All Classes and Interfaces

| Class | Description |
| --- | --- |
| [AccountUtil](../com/trimblemaps/mapsdk/utils/AccountUtil/index.md) |   |
| [AnimatorUtils](../com/trimblemaps/mapsdk/utils/AnimatorUtils/index.md) |
Animator utility class.

 |
| [AnimatorUtils.OnAnimationEndListener](../com/trimblemaps/mapsdk/utils/AnimatorUtils.OnAnimationEndListener/index.md) |

An interface definition that is invoked when an animation ends.

 |
| [Annotation](../com/trimblemaps/mapsdk/annotations/Annotation/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [Attribution](../com/trimblemaps/mapsdk/attribution/Attribution/index.md) |   |
| [AttributionDialogManager](../com/trimblemaps/mapsdk/maps/AttributionDialogManager/index.md) |

Responsible for managing attribution interactions on the map.

 |
| [AttributionLayout](../com/trimblemaps/mapsdk/attribution/AttributionLayout/index.md) |   |
| [AttributionMeasure](../com/trimblemaps/mapsdk/attribution/AttributionMeasure/index.md) |   |
| [AttributionMeasure.Builder](../com/trimblemaps/mapsdk/attribution/AttributionMeasure.Builder/index.md) |   |
| [AttributionMeasure.Command](../com/trimblemaps/mapsdk/attribution/AttributionMeasure.Command/index.md) |   |
| [AttributionParser](../com/trimblemaps/mapsdk/attribution/AttributionParser/index.md) |

Responsible for parsing attribution data coming from Sources and MapSnapshot.

 |
| [AttributionParser.Options](../com/trimblemaps/mapsdk/attribution/AttributionParser.Options/index.md) |

Builder to configure using an AttributionParser.

 |
| [BackgroundLayer](../com/trimblemaps/mapsdk/style/layers/BackgroundLayer/index.md) |

The background color or pattern of the map.

 |
| [BaseMarkerOptions](../com/trimblemaps/mapsdk/annotations/BaseMarkerOptions/index.md)<[U](../com/trimblemaps/mapsdk/annotations/BaseMarkerOptions/index.md) extends [Marker](../com/trimblemaps/mapsdk/annotations/Marker/index.md),[T](../com/trimblemaps/mapsdk/annotations/BaseMarkerOptions/index.md) extends [BaseMarkerOptions](../com/trimblemaps/mapsdk/annotations/BaseMarkerOptions/index.md)<[U](../com/trimblemaps/mapsdk/annotations/BaseMarkerOptions/index.md),[T](../com/trimblemaps/mapsdk/annotations/BaseMarkerOptions/index.md)\>> | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [BasePointCollection](../com/trimblemaps/mapsdk/annotations/BasePointCollection/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [BitmapUtils](../com/trimblemaps/mapsdk/utils/BitmapUtils/index.md) |

Utility class for creating bitmaps

 |
| [BubbleLayout](../com/trimblemaps/mapsdk/annotations/BubbleLayout/index.md) | Deprecated. |
| [BuildConfig](../com/trimblemaps/mapsdk/BuildConfig/index.md) |   |
| [CalledFromWorkerThreadException](../com/trimblemaps/mapsdk/exceptions/CalledFromWorkerThreadException/index.md) |   |
| [CameraMode](../com/trimblemaps/mapsdk/location/modes/CameraMode/index.md) |

Contains the variety of camera modes which determine how the camera will track the user location.

 |
| [CameraMode.Mode](../com/trimblemaps/mapsdk/location/modes/CameraMode.Mode/index.md) |

Determine the camera tracking behavior in the [`LocationComponent`](../com/trimblemaps/mapsdk/location/LocationComponent/index.md).

 |
| [CannotAddLayerException](../com/trimblemaps/mapsdk/style/layers/CannotAddLayerException/index.md) |

Thrown when adding a layer to a map twice

 |
| [CircleLayer](../com/trimblemaps/mapsdk/style/layers/CircleLayer/index.md) |

A filled circle.

 |
| [ColorUtils](../com/trimblemaps/mapsdk/utils/ColorUtils/index.md) |

Color utility class.

 |
| [Compare](../com/trimblemaps/mapsdk/utils/Compare/index.md) |

Comparisons from std sdk, which aren't available in API level 15 and below

 |
| [CompassEngine](../com/trimblemaps/mapsdk/location/CompassEngine/index.md) |

Interface defining the source of compass heading data that is consumed by the [`LocationComponent`](../com/trimblemaps/mapsdk/location/LocationComponent/index.md) when in compass related [`RenderMode`](../com/trimblemaps/mapsdk/location/modes/RenderMode/index.md) or [`CameraMode`](../com/trimblemaps/mapsdk/location/modes/CameraMode/index.md)s.

 |
| [CompassListener](../com/trimblemaps/mapsdk/location/CompassListener/index.md) |

Callbacks related to the compass

 |
| [CompassView](../com/trimblemaps/mapsdk/maps/widgets/CompassView/index.md) |

UI element overlaid on a map to show the map's bearing when it isn't true north (0.0).

 |
| [ConnectivityListener](../com/trimblemaps/mapsdk/net/ConnectivityListener/index.md) |

Receives updates on connectivity state

 |
| [ConnectivityReceiver](../com/trimblemaps/mapsdk/net/ConnectivityReceiver/index.md) |

Interface definition for a callback to be invoked when connectivity changes.

 |
| [ConversionException](../com/trimblemaps/mapsdk/exceptions/ConversionException/index.md) |

A ConversionException is thrown when a conversion failed to execute.

 |
| [CustomLayer](../com/trimblemaps/mapsdk/style/layers/CustomLayer/index.md) |

Custom layer.

 |
| [DefaultStyle](../com/trimblemaps/mapsdk/util/DefaultStyle/index.md) |

Default style definition

 |
| [EGLConfigChooser](../com/trimblemaps/mapsdk/maps/renderer/egl/EGLConfigChooser/index.md) |

Selects the right EGLConfig needed for \`mapbox-gl-native\`

 |
| [EGLContextFactory](../com/trimblemaps/mapsdk/maps/renderer/egl/EGLContextFactory/index.md) |   |
| [EGLLogWrapper](../com/trimblemaps/mapsdk/maps/renderer/egl/EGLLogWrapper/index.md) |   |
| [EGLWindowSurfaceFactory](../com/trimblemaps/mapsdk/maps/renderer/egl/EGLWindowSurfaceFactory/index.md) |   |
| [Expression](../com/trimblemaps/mapsdk/style/expressions/Expression/index.md) |

The value for any layout property, paint property, or filter may be specified as an expression.

 |
| [Expression.Array](../com/trimblemaps/mapsdk/style/expressions/Expression.Array/index.md) |

Expression array type.

 |
| [Expression.Converter](../com/trimblemaps/mapsdk/style/expressions/Expression.Converter/index.md) |

Converts a JsonArray or a raw expression to a Java expression.

 |
| [Expression.ExpressionLiteral](../com/trimblemaps/mapsdk/style/expressions/Expression.ExpressionLiteral/index.md) |

ExpressionLiteral wraps an object to be used as a literal in an expression.

 |
| [Expression.FormatEntry](../com/trimblemaps/mapsdk/style/expressions/Expression.FormatEntry/index.md) |

Holds format entries used in a [`Expression.format(FormatEntry...)`](../com/trimblemaps/mapsdk/style/expressions/Expression/index.md#format\(com.trimblemaps.mapsdk.style.expressions.Expression.FormatEntry...\)) expression.

 |
| [Expression.FormatOption](../com/trimblemaps/mapsdk/style/expressions/Expression.FormatOption/index.md) |

Holds format options used in a [`Expression.formatEntry(Expression, FormatOption...)`](../com/trimblemaps/mapsdk/style/expressions/Expression/index.md#formatEntry\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression.FormatOption...\)) that builds a [`Expression.format(FormatEntry...)`](../com/trimblemaps/mapsdk/style/expressions/Expression/index.md#format\(com.trimblemaps.mapsdk.style.expressions.Expression.FormatEntry...\)) expression.

 |
| [Expression.Interpolator](../com/trimblemaps/mapsdk/style/expressions/Expression.Interpolator/index.md) |

Expression interpolator type.

 |
| [Expression.NumberFormatOption](../com/trimblemaps/mapsdk/style/expressions/Expression.NumberFormatOption/index.md) |

Holds format options used in a [`Expression.numberFormat(Number, NumberFormatOption...)`](../com/trimblemaps/mapsdk/style/expressions/Expression/index.md#numberFormat\(java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression.NumberFormatOption...\)) expression.

 |
| [Expression.Stop](../com/trimblemaps/mapsdk/style/expressions/Expression.Stop/index.md) |

Expression stop type.

 |
| [FileSource](../com/trimblemaps/mapsdk/storage/FileSource/index.md) |

Holds a central reference to the core's DefaultFileSource for as long as there are active mapviews / offline managers

 |
| [FileSource.OnlineDataRequestedWhileOfflineCallback](../com/trimblemaps/mapsdk/storage/FileSource.OnlineDataRequestedWhileOfflineCallback/index.md) |   |
| [FileSource.ResourcesCachePathChangeCallback](../com/trimblemaps/mapsdk/storage/FileSource.ResourcesCachePathChangeCallback/index.md) |

This callback receives an asynchronous response containing the new path of the resources cache database.

 |
| [FileSource.ResourceTransformCallback](../com/trimblemaps/mapsdk/storage/FileSource.ResourceTransformCallback/index.md) |

This callback allows implementors to transform URLs before they are requested from the internet.

 |
| [FileUtils](../com/trimblemaps/mapsdk/utils/FileUtils/index.md) |   |
| [FileUtils.CheckFileReadPermissionTask](../com/trimblemaps/mapsdk/utils/FileUtils.CheckFileReadPermissionTask/index.md) |

Task checking whether app's process can read a file.

 |
| [FileUtils.CheckFileWritePermissionTask](../com/trimblemaps/mapsdk/utils/FileUtils.CheckFileWritePermissionTask/index.md) |

Task checking whether app's process can write to a file.

 |
| [FileUtils.OnCheckFileReadPermissionListener](../com/trimblemaps/mapsdk/utils/FileUtils.OnCheckFileReadPermissionListener/index.md) |

Interface definition for a callback invoked when checking file's read permissions.

 |
| [FileUtils.OnCheckFileWritePermissionListener](../com/trimblemaps/mapsdk/utils/FileUtils.OnCheckFileWritePermissionListener/index.md) |

Interface definition for a callback invoked when checking file's write permissions.

 |
| [FillExtrusionLayer](../com/trimblemaps/mapsdk/style/layers/FillExtrusionLayer/index.md) |

An extruded (3D) polygon.

 |
| [FillLayer](../com/trimblemaps/mapsdk/style/layers/FillLayer/index.md) |

A filled polygon with an optional stroked border.

 |
| [FocalPointChangeListener](../com/trimblemaps/mapsdk/maps/FocalPointChangeListener/index.md) |

Interface definition of a callback that is invoked when the focal point will change.

 |
| [FontUtils](../com/trimblemaps/mapsdk/utils/FontUtils/index.md) |

Utility class to select a font from a range of font names based on the availability of fonts on the device.

 |
| [FormattedSection](../com/trimblemaps/mapsdk/style/types/FormattedSection/index.md) |

A component of the `Formatted`.

 |
| [GeometryConstants](../com/trimblemaps/mapsdk/constants/GeometryConstants/index.md) |

Contains constants used throughout the sdk classes.

 |
| [GLSurfaceMapRenderer](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/GLSurfaceMapRenderer/index.md) |

The [`GLSurfaceViewMapRenderer`](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/GLSurfaceViewMapRenderer/index.md) encapsulates the GL thread and `GLSurfaceView` specifics to render the map.

 |
| [GLSurfaceViewMapRenderer](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/GLSurfaceViewMapRenderer/index.md) |

The [`GLSurfaceViewMapRenderer`](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/GLSurfaceViewMapRenderer/index.md) encapsulates the GL thread and `GLSurfaceView` specifics to render the map.

 |
| [HeatmapLayer](../com/trimblemaps/mapsdk/style/layers/HeatmapLayer/index.md) |

A heatmap.

 |
| [HillshadeLayer](../com/trimblemaps/mapsdk/style/layers/HillshadeLayer/index.md) |

Client-side hillshading visualization based on DEM data.

 |
| [HttpRequestImpl](../com/trimblemaps/mapsdk/module/http/HttpRequestImpl/index.md) |   |
| [HttpRequestUrl](../com/trimblemaps/mapsdk/http/HttpRequestUrl/index.md) |   |
| [HttpRequestUtil](../com/trimblemaps/mapsdk/module/http/HttpRequestUtil/index.md) |

Utility class for setting OkHttpRequest configurations

 |
| [HttpResponder](../com/trimblemaps/mapsdk/http/HttpResponder/index.md) |

Interface definition for a callback to be invoked when either a response was returned for a requested resource or when an error occurred when requesting the resource.

 |
| [Icon](../com/trimblemaps/mapsdk/annotations/Icon/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [IconBitmapChangedException](../com/trimblemaps/mapsdk/exceptions/IconBitmapChangedException/index.md) |

An IconBitmapChangedException is thrown by MapView when a Marker is added that has an Icon with a Bitmap that has been modified since the creation of the Icon.

 |
| [IconFactory](../com/trimblemaps/mapsdk/annotations/IconFactory/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

 |
| [Image](../com/trimblemaps/mapsdk/maps/Image/index.md) |   |
| [ImageContent](../com/trimblemaps/mapsdk/maps/ImageContent/index.md) |

Describes the image content, e.g.

 |
| [ImageStretches](../com/trimblemaps/mapsdk/maps/ImageStretches/index.md) |

Describes the image stretch areas.

 |
| [InfoWindow](../com/trimblemaps/mapsdk/annotations/InfoWindow/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [InvalidLatLngBoundsException](../com/trimblemaps/mapsdk/exceptions/InvalidLatLngBoundsException/index.md) |

An InvalidLatLngBoundsException is thrown by LatLngBounds when there aren't enough LatLng to create a bounds.

 |
| [InvalidMarkerPositionException](../com/trimblemaps/mapsdk/exceptions/InvalidMarkerPositionException/index.md) |

A InvalidMarkerPositionException is thrown when a Marker object is created with an invalid LatLng position.

 |
| [Layer](../com/trimblemaps/mapsdk/style/layers/Layer/index.md) |

Base class for the different Layer types

 |
| [LayoutPropertyValue](../com/trimblemaps/mapsdk/style/layers/LayoutPropertyValue/index.md)<[T](../com/trimblemaps/mapsdk/style/layers/LayoutPropertyValue/index.md)\> |   |
| [LibraryLoader](../com/trimblemaps/mapsdk/LibraryLoader/index.md) |

Loads the mapbox-gl shared library

 |
| [LibraryLoaderProvider](../com/trimblemaps/mapsdk/LibraryLoaderProvider/index.md) |

Injects the default library loader.

 |
| [LibraryLoaderProviderImpl](../com/trimblemaps/mapsdk/module/loader/LibraryLoaderProviderImpl/index.md) |

Concrete implementation of a native library loader.

 |
| [Light](../com/trimblemaps/mapsdk/style/light/Light/index.md) |

The global light source.

 |
| [LineLayer](../com/trimblemaps/mapsdk/style/layers/LineLayer/index.md) |

A stroked line.

 |
| [LocalGlyphRasterizer](../com/trimblemaps/mapsdk/text/LocalGlyphRasterizer/index.md) |

LocalGlyphRasterizer is the Android-specific platform implementation used by the portable local\_glyph\_rasterizer.hpp

 |
| [LocationComponent](../com/trimblemaps/mapsdk/location/LocationComponent/index.md) |

The Location Component provides location awareness to your mobile application.

 |
| [LocationComponentActivationOptions](../com/trimblemaps/mapsdk/location/LocationComponentActivationOptions/index.md) |

A class which holds the various options for activating the Maps SDK's [`LocationComponent`](../com/trimblemaps/mapsdk/location/LocationComponent/index.md) to eventually show the device location on the map.

 |
| [LocationComponentActivationOptions.Builder](../com/trimblemaps/mapsdk/location/LocationComponentActivationOptions.Builder/index.md) |

Builder class for constructing a new instance of [`LocationComponentActivationOptions`](../com/trimblemaps/mapsdk/location/LocationComponentActivationOptions/index.md).

 |
| [LocationComponentConstants](../com/trimblemaps/mapsdk/location/LocationComponentConstants/index.md) |

Contains all the constants being used for the [`LocationComponent`](../com/trimblemaps/mapsdk/location/LocationComponent/index.md).

 |
| [LocationComponentOptions](../com/trimblemaps/mapsdk/location/LocationComponentOptions/index.md) |

This class exposes options for the Location Component.

 |
| [LocationComponentOptions.Builder](../com/trimblemaps/mapsdk/location/LocationComponentOptions.Builder/index.md) |

Builder class for constructing a new instance of [`LocationComponentOptions`](../com/trimblemaps/mapsdk/location/LocationComponentOptions/index.md).

 |
| [LocationUpdate](../com/trimblemaps/mapsdk/location/LocationUpdate/index.md) |

A class that contains the location update configuration.

 |
| [LocationUpdate.Builder](../com/trimblemaps/mapsdk/location/LocationUpdate.Builder/index.md) |   |
| [Logger](../com/trimblemaps/mapsdk/log/Logger/index.md) |

Logger for the TrimbleMaps Maps SDK for Android

 |
| [Logger.LogLevel](../com/trimblemaps/mapsdk/log/Logger.LogLevel/index.md) |

Log level indicates which logs are allowed to be emitted by the TrimbleMaps Maps SDK for Android.

 |
| [LoggerDefinition](../com/trimblemaps/mapsdk/log/LoggerDefinition/index.md) |

Definition of a logger for the TrimbleMaps Maps SDK for Android.

 |
| [MapComponent](../com/trimblemaps/mapsdk/maps/MapComponent/index.md) |   |
| [MapFragment](../com/trimblemaps/mapsdk/maps/MapFragment/index.md) |

Fragment wrapper around a map view.

 |
| [MapFragment.OnMapViewReadyCallback](../com/trimblemaps/mapsdk/maps/MapFragment.OnMapViewReadyCallback/index.md) |

Callback to be invoked when the map fragment has inflated its MapView.

 |
| [MapFragmentUtils](../com/trimblemaps/mapsdk/utils/MapFragmentUtils/index.md) |

MapFragment utility class.

 |
| [MapRenderer](../com/trimblemaps/mapsdk/maps/renderer/MapRenderer/index.md) |

The [`MapRenderer`](../com/trimblemaps/mapsdk/maps/renderer/MapRenderer/index.md) encapsulates the GL thread.

 |
| [MapRendererScheduler](../com/trimblemaps/mapsdk/maps/renderer/MapRendererScheduler/index.md) |

Can be used to schedule work on the map renderer thread or request a render.

 |
| [MapStrictMode](../com/trimblemaps/mapsdk/MapStrictMode/index.md) |

Using this class you can enable a strict mode that will throw the [`MapStrictModeException`](../com/trimblemaps/mapsdk/MapStrictModeException/index.md) whenever the map would fail silently otherwise.

 |
| [MapStrictModeException](../com/trimblemaps/mapsdk/MapStrictModeException/index.md) |   |
| [MapSurface](../com/trimblemaps/mapsdk/maps/MapSurface/index.md) |

A `MapView` provides an embeddable map interface.

 |
| [MapView](../com/trimblemaps/mapsdk/maps/MapView/index.md) |

A `MapView` provides an embeddable map interface.

 |
| [MapView.OnCameraDidChangeListener](../com/trimblemaps/mapsdk/maps/MapView.OnCameraDidChangeListener/index.md) |

Interface definition for a callback to be invoked when the map region did change.

 |
| [MapView.OnCameraIsChangingListener](../com/trimblemaps/mapsdk/maps/MapView.OnCameraIsChangingListener/index.md) |

Interface definition for a callback to be invoked when the camera is changing.

 |
| [MapView.OnCameraWillChangeListener](../com/trimblemaps/mapsdk/maps/MapView.OnCameraWillChangeListener/index.md) |

Interface definition for a callback to be invoked when the camera will change.

 |
| [MapView.OnCanRemoveUnusedStyleImageListener](../com/trimblemaps/mapsdk/maps/MapView.OnCanRemoveUnusedStyleImageListener/index.md) |

Interface definition for a callback to be invoked with an unused image identifier.

 |
| [MapView.OnDidBecomeIdleListener](../com/trimblemaps/mapsdk/maps/MapView.OnDidBecomeIdleListener/index.md) |

Interface definition for a callback to be invoked when the map has entered the idle state.

 |
| [MapView.OnDidFailLoadingMapListener](../com/trimblemaps/mapsdk/maps/MapView.OnDidFailLoadingMapListener/index.md) |

Interface definition for a callback to be invoked when the map is changing.

 |
| [MapView.OnDidFinishLoadingMapListener](../com/trimblemaps/mapsdk/maps/MapView.OnDidFinishLoadingMapListener/index.md) |

Interface definition for a callback to be invoked when the map finished loading.

 |
| [MapView.OnDidFinishLoadingStyleListener](../com/trimblemaps/mapsdk/maps/MapView.OnDidFinishLoadingStyleListener/index.md) |

Interface definition for a callback to be invoked when the map has loaded the style.

 |
| [MapView.OnDidFinishRenderingFrameListener](../com/trimblemaps/mapsdk/maps/MapView.OnDidFinishRenderingFrameListener/index.md) |

Interface definition for a callback to be invoked when the map finished rendering a frame.

 |
| [MapView.OnDidFinishRenderingMapListener](../com/trimblemaps/mapsdk/maps/MapView.OnDidFinishRenderingMapListener/index.md) |

Interface definition for a callback to be invoked when the map is changing.

 |
| [MapView.OnSourceChangedListener](../com/trimblemaps/mapsdk/maps/MapView.OnSourceChangedListener/index.md) |

Interface definition for a callback to be invoked when a map source has changed.

 |
| [MapView.OnStyleImageMissingListener](../com/trimblemaps/mapsdk/maps/MapView.OnStyleImageMissingListener/index.md) |

Interface definition for a callback to be invoked with the id of a missing icon.

 |
| [MapView.OnWillStartLoadingMapListener](../com/trimblemaps/mapsdk/maps/MapView.OnWillStartLoadingMapListener/index.md) |

Interface definition for a callback to be invoked when the map will start loading.

 |
| [MapView.OnWillStartRenderingFrameListener](../com/trimblemaps/mapsdk/maps/MapView.OnWillStartRenderingFrameListener/index.md) |

Interface definition for a callback to be invoked when the map will start rendering a frame.

 |
| [MapView.OnWillStartRenderingMapListener](../com/trimblemaps/mapsdk/maps/MapView.OnWillStartRenderingMapListener/index.md) |

Interface definition for a callback to be invoked when the map will start rendering the map.

 |
| [Marker](../com/trimblemaps/mapsdk/annotations/Marker/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [MarkerOptions](../com/trimblemaps/mapsdk/annotations/MarkerOptions/index.md) | Deprecated. |
| [MathUtils](../com/trimblemaps/mapsdk/utils/MathUtils/index.md) |   |
| [ModuleProvider](../com/trimblemaps/mapsdk/ModuleProvider/index.md) |

Injects concrete instances of configurable abstractions

 |
| [ModuleProviderImpl](../com/trimblemaps/mapsdk/ModuleProviderImpl/index.md) |   |
| [NativeHttpRequest](../com/trimblemaps/mapsdk/http/NativeHttpRequest/index.md) |   |
| [OnCameraTrackingChangedListener](../com/trimblemaps/mapsdk/location/OnCameraTrackingChangedListener/index.md) |

Listener that gets invoked when camera tracking state changes.

 |
| [OnIndicatorPositionChangedListener](../com/trimblemaps/mapsdk/location/OnIndicatorPositionChangedListener/index.md) |

Listener that gets invoked when indicator position changes.

 |
| [OnlineDataRequestedWhenOfflineListener](../com/trimblemaps/mapsdk/net/OnlineDataRequestedWhenOfflineListener/index.md) |   |
| [OnLocationCameraTransitionListener](../com/trimblemaps/mapsdk/location/OnLocationCameraTransitionListener/index.md) |

Callback for [`CameraMode`](../com/trimblemaps/mapsdk/location/modes/CameraMode/index.md) transition state.

 |
| [OnLocationClickListener](../com/trimblemaps/mapsdk/location/OnLocationClickListener/index.md) |

The Location Component exposes an API for listening to when the user clicks on the location layer icon visible on the map.

 |
| [OnLocationLongClickListener](../com/trimblemaps/mapsdk/location/OnLocationLongClickListener/index.md) |

The Location Component exposes an API for listening to when the user long clicks on the location layer icon visible on the map.

 |
| [OnLocationStaleListener](../com/trimblemaps/mapsdk/location/OnLocationStaleListener/index.md) |

Listener that can be added as a callback when the last location update is considered stale.

 |
| [OnMapReadyCallback](../com/trimblemaps/mapsdk/maps/OnMapReadyCallback/index.md) |

Interface definition for a callback to be invoked when the map is ready to be used.

 |
| [OnRenderModeChangedListener](../com/trimblemaps/mapsdk/location/OnRenderModeChangedListener/index.md) |

Listener that gets invoked when layer render mode changes.

 |
| [PaintPropertyValue](../com/trimblemaps/mapsdk/style/layers/PaintPropertyValue/index.md)<[T](../com/trimblemaps/mapsdk/style/layers/PaintPropertyValue/index.md)\> |   |
| [PermissionsListener](../com/trimblemaps/mapsdk/location/permissions/PermissionsListener/index.md) |

Callback used in PermissionsManager

 |
| [PermissionsManager](../com/trimblemaps/mapsdk/location/permissions/PermissionsManager/index.md) |

Helps request permissions at runtime.

 |
| [Polygon](../com/trimblemaps/mapsdk/annotations/Polygon/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [PolygonOptions](../com/trimblemaps/mapsdk/annotations/PolygonOptions/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [Polyline](../com/trimblemaps/mapsdk/annotations/Polyline/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [PolylineOptions](../com/trimblemaps/mapsdk/annotations/PolylineOptions/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead

 |
| [Position](../com/trimblemaps/mapsdk/style/light/Position/index.md) |

Position of the light source relative to lit (extruded) geometries.

 |
| [Projection](../com/trimblemaps/mapsdk/maps/Projection/index.md) |

A projection is used to translate between on screen location and geographic coordinates on the surface of the Earth.

 |
| [Property](../com/trimblemaps/mapsdk/style/layers/Property/index.md) |

Paint/Layout properties for Layer

 |
| [Property.ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.ANCHOR/index.md) |

Whether extruded geometries are lit relative to the map or viewport.

 |
| [Property.CIRCLE\_PITCH\_ALIGNMENT](../com/trimblemaps/mapsdk/style/layers/Property.CIRCLE_PITCH_ALIGNMENT/index.md) |

Orientation of circle when map is pitched.

 |
| [Property.CIRCLE\_PITCH\_SCALE](../com/trimblemaps/mapsdk/style/layers/Property.CIRCLE_PITCH_SCALE/index.md) |

Controls the scaling behavior of the circle when the map is pitched.

 |
| [Property.CIRCLE\_TRANSLATE\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.CIRCLE_TRANSLATE_ANCHOR/index.md) |

Controls the frame of reference for \`circle-translate\`.

 |
| [Property.FILL\_EXTRUSION\_TRANSLATE\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.FILL_EXTRUSION_TRANSLATE_ANCHOR/index.md) |

Controls the frame of reference for \`fill-extrusion-translate\`.

 |
| [Property.FILL\_TRANSLATE\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.FILL_TRANSLATE_ANCHOR/index.md) |

Controls the frame of reference for \`fill-translate\`.

 |
| [Property.HILLSHADE\_ILLUMINATION\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.HILLSHADE_ILLUMINATION_ANCHOR/index.md) |

Direction of light source when map is rotated.

 |
| [Property.ICON\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.ICON_ANCHOR/index.md) |

Part of the icon placed closest to the anchor.

 |
| [Property.ICON\_PITCH\_ALIGNMENT](../com/trimblemaps/mapsdk/style/layers/Property.ICON_PITCH_ALIGNMENT/index.md) |

Orientation of icon when map is pitched.

 |
| [Property.ICON\_ROTATION\_ALIGNMENT](../com/trimblemaps/mapsdk/style/layers/Property.ICON_ROTATION_ALIGNMENT/index.md) |

In combination with \`symbol-placement\`, determines the rotation behavior of icons.

 |
| [Property.ICON\_TEXT\_FIT](../com/trimblemaps/mapsdk/style/layers/Property.ICON_TEXT_FIT/index.md) |

Scales the icon to fit around the associated text.

 |
| [Property.ICON\_TRANSLATE\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.ICON_TRANSLATE_ANCHOR/index.md) |

Controls the frame of reference for \`icon-translate\`.

 |
| [Property.LINE\_CAP](../com/trimblemaps/mapsdk/style/layers/Property.LINE_CAP/index.md) |

The display of line endings.

 |
| [Property.LINE\_JOIN](../com/trimblemaps/mapsdk/style/layers/Property.LINE_JOIN/index.md) |

The display of lines when joining.

 |
| [Property.LINE\_TRANSLATE\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.LINE_TRANSLATE_ANCHOR/index.md) |

Controls the frame of reference for \`line-translate\`.

 |
| [Property.RASTER\_RESAMPLING](../com/trimblemaps/mapsdk/style/layers/Property.RASTER_RESAMPLING/index.md) |

The resampling/interpolation method to use for overscaling, also known as texture magnification filter

 |
| [Property.SYMBOL\_PLACEMENT](../com/trimblemaps/mapsdk/style/layers/Property.SYMBOL_PLACEMENT/index.md) |

Label placement relative to its geometry.

 |
| [Property.SYMBOL\_Z\_ORDER](../com/trimblemaps/mapsdk/style/layers/Property.SYMBOL_Z_ORDER/index.md) |

Controls the order in which overlapping symbols in the same layer are rendered

 |
| [Property.TEXT\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.TEXT_ANCHOR/index.md) |

Part of the text placed closest to the anchor.

 |
| [Property.TEXT\_JUSTIFY](../com/trimblemaps/mapsdk/style/layers/Property.TEXT_JUSTIFY/index.md) |

Text justification options.

 |
| [Property.TEXT\_PITCH\_ALIGNMENT](../com/trimblemaps/mapsdk/style/layers/Property.TEXT_PITCH_ALIGNMENT/index.md) |

Orientation of text when map is pitched.

 |
| [Property.TEXT\_ROTATION\_ALIGNMENT](../com/trimblemaps/mapsdk/style/layers/Property.TEXT_ROTATION_ALIGNMENT/index.md) |

In combination with \`symbol-placement\`, determines the rotation behavior of the individual glyphs forming the text.

 |
| [Property.TEXT\_TRANSFORM](../com/trimblemaps/mapsdk/style/layers/Property.TEXT_TRANSFORM/index.md) |

Specifies how to capitalize text, similar to the CSS \`text-transform\` property.

 |
| [Property.TEXT\_TRANSLATE\_ANCHOR](../com/trimblemaps/mapsdk/style/layers/Property.TEXT_TRANSLATE_ANCHOR/index.md) |

Controls the frame of reference for \`text-translate\`.

 |
| [Property.TEXT\_WRITING\_MODE](../com/trimblemaps/mapsdk/style/layers/Property.TEXT_WRITING_MODE/index.md) |

The property allows control over a symbol's orientation.

 |
| [Property.VISIBILITY](../com/trimblemaps/mapsdk/style/layers/Property.VISIBILITY/index.md) |   |
| [PropertyFactory](../com/trimblemaps/mapsdk/style/layers/PropertyFactory/index.md) |

Constructs paint/layout properties for Layers

 |
| [PropertyValue](../com/trimblemaps/mapsdk/style/layers/PropertyValue/index.md)<[T](../com/trimblemaps/mapsdk/style/layers/PropertyValue/index.md)\> |

Properties for Layer

 |
| [PulsingLocationCircleAnimator](../com/trimblemaps/mapsdk/location/PulsingLocationCircleAnimator/index.md) |

Manages the logic of the interpolated animation which is applied to the LocationComponent's pulsing circle

 |
| [RasterLayer](../com/trimblemaps/mapsdk/style/layers/RasterLayer/index.md) |

Raster map textures such as satellite imagery.

 |
| [RenderMode](../com/trimblemaps/mapsdk/location/modes/RenderMode/index.md) |

Contains the variety of ways the user location can be rendered on the map.

 |
| [RenderMode.Mode](../com/trimblemaps/mapsdk/location/modes/RenderMode.Mode/index.md) |

One of these constants should be used with [`LocationComponent.setRenderMode(int)`](../com/trimblemaps/mapsdk/location/LocationComponent/index.md#setRenderMode\(int\)).

 |
| [Resource](../com/trimblemaps/mapsdk/storage/Resource/index.md) |

Resource provides access to resource types.

 |
| [Resource.Kind](../com/trimblemaps/mapsdk/storage/Resource.Kind/index.md) |

Resource type variants.

 |
| [Source](../com/trimblemaps/mapsdk/style/sources/Source/index.md) |

Base Peer class for sources.

 |
| [Style](../com/trimblemaps/mapsdk/maps/Style/index.md) |

The proxy object for current map style.

 |
| [Style.Builder](../com/trimblemaps/mapsdk/maps/Style.Builder/index.md) |

Builder for composing a style object.

 |
| [Style.Builder.ImageWrapper](../com/trimblemaps/mapsdk/maps/Style.Builder.ImageWrapper/index.md) |   |
| [Style.OnStyleLoaded](../com/trimblemaps/mapsdk/maps/Style.OnStyleLoaded/index.md) |

Callback to be invoked when a style has finished loading.

 |
| [Style.TrimbleMobileStyle](../com/trimblemaps/mapsdk/maps/Style.TrimbleMobileStyle/index.md) |   |
| [Style.TrimbleStyle](../com/trimblemaps/mapsdk/maps/Style.TrimbleStyle/index.md) |   |
| [SupportMapFragment](../com/trimblemaps/mapsdk/maps/SupportMapFragment/index.md) |

Support Fragment wrapper around a map view.

 |
| [SymbolLayer](../com/trimblemaps/mapsdk/style/layers/SymbolLayer/index.md) |

An icon or a text label.

 |
| [TextureViewMapRenderer](../com/trimblemaps/mapsdk/maps/renderer/textureview/TextureViewMapRenderer/index.md) |

The [`TextureViewMapRenderer`](../com/trimblemaps/mapsdk/maps/renderer/textureview/TextureViewMapRenderer/index.md) encapsulates the GL thread and `TextureView` specifics to render the map.

 |
| [ThreadUtils](../com/trimblemaps/mapsdk/utils/ThreadUtils/index.md) |

Utility class to verify if execution is running on the main thread.

 |
| [TileServerOptions](../com/trimblemaps/mapsdk/util/TileServerOptions/index.md) |

Tile server options - baseUrl and similar properties

 |
| [TooManyIconsException](../com/trimblemaps/mapsdk/exceptions/TooManyIconsException/index.md) |

A TooManyIconsException is thrown by IconFactory when it cannot create a Icon because there are already too many icons created.

 |
| [Transform](../com/trimblemaps/mapsdk/maps/Transform/index.md) |

Internal use.

 |
| [TransitionOptions](../com/trimblemaps/mapsdk/style/layers/TransitionOptions/index.md) |

Resembles transition property from the style specification.

 |
| [TrimbleMapComponent](../com/trimblemaps/mapsdk/maps/TrimbleMapComponent/index.md) |   |
| [TrimbleMaps](../com/trimblemaps/mapsdk/TrimbleMaps/index.md) |

The entry point to initialize the TrimbleMaps Android SDK.

 |
| [TrimbleMapsAnimator](../com/trimblemaps/mapsdk/location/TrimbleMapsAnimator/index.md)<[K](../com/trimblemaps/mapsdk/location/TrimbleMapsAnimator/index.md)\> |

Abstract class for all of the location component animators.

 |
| [TrimbleMapsConfigurationException](../com/trimblemaps/mapsdk/exceptions/TrimbleMapsConfigurationException/index.md) |

A MapboxConfigurationException is thrown by TrimbleMapsMap when the SDK hasn't been properly initialised.

 |
| [TrimbleMapsConstants](../com/trimblemaps/mapsdk/constants/TrimbleMapsConstants/index.md) |

TrimbleMapsConstants exposes TrimbleMaps related constants

 |
| [TrimbleMapsGLSurface](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/TrimbleMapsGLSurface/index.md) |

`GLSurfaceView` extension that notifies a listener when the view is detached from window, which is the point of destruction of the GL thread.

 |
| [TrimbleMapsGLSurface.OnGLSurfaceViewDetachedListener](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/TrimbleMapsGLSurface.OnGLSurfaceViewDetachedListener/index.md) |

Listener interface that notifies when a [`TrimbleMapsGLSurfaceView`](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/TrimbleMapsGLSurfaceView/index.md) is detached from window.

 |
| [TrimbleMapsGLSurfaceView](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/TrimbleMapsGLSurfaceView/index.md) |

`GLSurfaceView` extension that notifies a listener when the view is detached from window, which is the point of destruction of the GL thread.

 |
| [TrimbleMapsGLSurfaceView.OnGLSurfaceViewDetachedListener](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/TrimbleMapsGLSurfaceView.OnGLSurfaceViewDetachedListener/index.md) |

Listener interface that notifies when a [`TrimbleMapsGLSurfaceView`](../com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/TrimbleMapsGLSurfaceView/index.md) is detached from window.

 |
| [TrimbleMapsMap](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap/index.md) |

The general class to interact with in the Android TrimbleMaps SDK.

 |
| [TrimbleMapsMap.CancelableCallback](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.CancelableCallback/index.md) |

Interface definition for a callback to be invoked when a task is complete or cancelled.

 |
| [TrimbleMapsMap.InfoWindowAdapter](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.InfoWindowAdapter/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

 |
| [TrimbleMapsMap.OnCameraIdleListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCameraIdleListener/index.md) |

Interface definition for a callback to be invoked for when camera movement has ended.

 |
| [TrimbleMapsMap.OnCameraMoveCanceledListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCameraMoveCanceledListener/index.md) |

Interface definition for a callback to be invoked for when the camera's motion has been stopped or when the camera starts moving for a new reason.

 |
| [TrimbleMapsMap.OnCameraMoveListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCameraMoveListener/index.md) |

Interface definition for a callback to be invoked for when the camera changes position.

 |
| [TrimbleMapsMap.OnCameraMoveStartedListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCameraMoveStartedListener/index.md) |

Interface definition for a callback to be invoked for when the camera motion starts.

 |
| [TrimbleMapsMap.OnCompassAnimationListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCompassAnimationListener/index.md) |

Interface definition for a callback to be invoked for when the compass is animating.

 |
| [TrimbleMapsMap.OnDeveloperAnimationListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnDeveloperAnimationListener/index.md) |

Internal use.

 |
| [TrimbleMapsMap.OnFlingListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnFlingListener/index.md) |

Interface definition for a callback to be invoked when the map is flinged.

 |
| [TrimbleMapsMap.OnFpsChangedListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnFpsChangedListener/index.md) |

Interface definition for a callback to be invoked when a frame is rendered to the map view.

 |
| [TrimbleMapsMap.OnInfoWindowClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnInfoWindowClickListener/index.md) |

Interface definition for a callback to be invoked when the user clicks on an info window.

 |
| [TrimbleMapsMap.OnInfoWindowCloseListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnInfoWindowCloseListener/index.md) |

Interface definition for a callback to be invoked when a marker's info window is closed.

 |
| [TrimbleMapsMap.OnInfoWindowLongClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnInfoWindowLongClickListener/index.md) |

Interface definition for a callback to be invoked when the user long presses on a marker's info window.

 |
| [TrimbleMapsMap.OnMapClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMapClickListener/index.md) |

Interface definition for a callback to be invoked when the user clicks on the map view.

 |
| [TrimbleMapsMap.OnMapLongClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMapLongClickListener/index.md) |

Interface definition for a callback to be invoked when the user long clicks on the map view.

 |
| [TrimbleMapsMap.OnMarkerClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMarkerClickListener/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

 |
| [TrimbleMapsMap.OnMoveListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMoveListener/index.md) |

Interface definition for a callback to be invoked when the map is moved.

 |
| [TrimbleMapsMap.OnPolygonClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnPolygonClickListener/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

 |
| [TrimbleMapsMap.OnPolylineClickListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnPolylineClickListener/index.md) | Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

 |
| [TrimbleMapsMap.OnRotateListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnRotateListener/index.md) |

Interface definition for a callback to be invoked when the map is rotated.

 |
| [TrimbleMapsMap.OnScaleListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnScaleListener/index.md) |

Interface definition for a callback to be invoked when the map is scaled.

 |
| [TrimbleMapsMap.OnShoveListener](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnShoveListener/index.md) |

Interface definition for a callback to be invoked when the map is tilted.

 |
| [TrimbleMapsMap.SnapshotReadyCallback](../com/trimblemaps/mapsdk/maps/TrimbleMapsMap.SnapshotReadyCallback/index.md) |

Interface definition for a callback to be invoked when the snapshot has been taken.

 |
| [TrimbleMapsMapOptions](../com/trimblemaps/mapsdk/maps/TrimbleMapsMapOptions/index.md) |

Defines configuration TrimbleMapsMapOptions for a TrimbleMapsMap.

 |
| [TruckRestrictions](../com/trimblemaps/mapsdk/maps/TruckRestrictions/index.md) |   |
| [TruckRestrictionsFilter](../com/trimblemaps/mapsdk/maps/TruckRestrictionsFilter/index.md) |   |
| [TruckRestrictionsFilter.Builder](../com/trimblemaps/mapsdk/maps/TruckRestrictionsFilter.Builder/index.md) |   |
| [TruckRestrictionsFilter.CATEGORY](../com/trimblemaps/mapsdk/maps/TruckRestrictionsFilter.CATEGORY/index.md) |

These values MUST match the strings that appear in the "category" property in the map

 |
| [TruckRestrictionsFilter.HAZMAT\_TYPE](../com/trimblemaps/mapsdk/maps/TruckRestrictionsFilter.HAZMAT_TYPE/index.md) |

These values MUST match the strings that appear in the "hazmatType" property in the map

 |
| [TruckRestrictionsFilter.UNITS](../com/trimblemaps/mapsdk/maps/TruckRestrictionsFilter.UNITS/index.md) |   |
| [TruckRestrictionsFilter.VEHICLE\_TYPE](../com/trimblemaps/mapsdk/maps/TruckRestrictionsFilter.VEHICLE_TYPE/index.md) |   |
| [UiSettings](../com/trimblemaps/mapsdk/maps/UiSettings/index.md) |

Settings for the user interface of a TrimbleMapsMap.

 |
| [Utils](../com/trimblemaps/mapsdk/location/Utils/index.md) |   |
| [WellKnownTileServer](../com/trimblemaps/mapsdk/WellKnownTileServer/index.md) |   |
