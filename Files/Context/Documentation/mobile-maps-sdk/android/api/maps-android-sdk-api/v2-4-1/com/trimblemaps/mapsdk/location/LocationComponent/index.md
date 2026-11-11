---
title: "Class LocationComponent"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/LocationComponent.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:22.839Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class LocationComponent

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.LocationComponent

* * *

public final class LocationComponent extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

The Location Component provides location awareness to your mobile application. Enabling this component provides a contextual experience to your users by showing an icon representing the users current location. A few different modes are offered to provide the right context to your users at the correct time. [`RenderMode.NORMAL`](../modes/RenderMode/index.md#NORMAL) simply shows the users location on the map represented as a dot. [`RenderMode.COMPASS`](../modes/RenderMode/index.md#COMPASS) mode allows you to display an arrow icon (by default) that points in the direction the device is pointing in. [`RenderMode.GPS`](../modes/RenderMode/index.md#GPS) can be used in conjunction with our Navigation SDK to display a larger icon (customized with [`LocationComponentOptions.gpsDrawable()`](../LocationComponentOptions/index.md#gpsDrawable\(\))) we call the user puck.

This component also offers the ability to set a map camera behavior for tracking the user location. These different [`CameraMode`](../modes/CameraMode/index.md)s will track, stop tracking the location based on the mode set with [`setCameraMode(int)`](./index.md#setCameraMode\(int\)).

**To get the component object use [`TrimbleMapsMap.getLocationComponent()`](../../maps/TrimbleMapsMap/index.md#getLocationComponent\(\)) and activate it with [`activateLocationComponent(LocationComponentActivationOptions)`](./index.md#activateLocationComponent\(com.trimblemaps.mapsdk.location.LocationComponentActivationOptions\)). Then, manage its visibility with [`setLocationComponentEnabled(boolean)`](./index.md#setLocationComponentEnabled\(boolean\)). The component will not process location updates right after activation, but only after being enabled.**

Using this component requires you to request permission beforehand manually or using [`PermissionsManager`](../permissions/PermissionsManager/index.md). Either `ACCESS_COARSE_LOCATION` or `ACCESS_FINE_LOCATION` permissions can be requested for this component to work as expected.

This component offers a default, built-in `LocationEngine` called `TrimbleMapsFusedLocationEngineImpl`. If you'd like to utilize the previously available Google Play Services for more precise location updates, refer to the migration guide of 10.0.0 in the changelog. After a custom engine is passed to the component, or the built-in is initialized, the location updates are going to be requested with the `LocationEngineRequest`, either a default one, or the one passed during the activation. When using any engine, requesting/removing the location updates is going to be managed internally.

You can also push location updates to the component without any internal engine management. To achieve that, set \`useDefaultLocationEngine\` in [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md) to false. No engine is going to be initialized and you can push location updates with [`forceLocationUpdate(Location)`](./index.md#forceLocationUpdate\(android.location.Location\)).

For location puck animation purposes, like navigation, we recommend limiting the maximum zoom level of the map for the best user experience.

Location Component doesn't support state saving out-of-the-box.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[LocationComponent](./index.md#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Transform,java.util.List\))([TrimbleMapsMap](../../maps/TrimbleMapsMap/index.md) trimbleMapsMap, [Transform](../../maps/Transform/index.md) transform, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[TrimbleMapsMap.OnDeveloperAnimationListener](../../maps/TrimbleMapsMap.OnDeveloperAnimationListener/index.md)> developerAnimationListeners)` |
    Internal use.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[activateLocationComponent](./index.md#activateLocationComponent\(com.trimblemaps.mapsdk.location.LocationComponentActivationOptions\))([LocationComponentActivationOptions](../LocationComponentActivationOptions/index.md) activationOptions)` |
    This method initializes the component and needs to be called before any other operations are performed.

     |
    | `void` | `[addOnCameraTrackingChangedListener](./index.md#addOnCameraTrackingChangedListener\(com.trimblemaps.mapsdk.location.OnCameraTrackingChangedListener\))([OnCameraTrackingChangedListener](../OnCameraTrackingChangedListener/index.md) listener)` |

    Adds a listener that gets invoked when camera tracking state changes.

     |
    | `void` | `[addOnIndicatorPositionChangedListener](./index.md#addOnIndicatorPositionChangedListener\(com.trimblemaps.mapsdk.location.OnIndicatorPositionChangedListener\))([OnIndicatorPositionChangedListener](../OnIndicatorPositionChangedListener/index.md) listener)` |

    Adds a listener that gets invoked when indicator position changes.

     |
    | `void` | `[addOnLocationClickListener](./index.md#addOnLocationClickListener\(com.trimblemaps.mapsdk.location.OnLocationClickListener\))([OnLocationClickListener](../OnLocationClickListener/index.md) listener)` |

    Adds a listener that gets invoked when the user clicks the displayed location.

     |
    | `void` | `[addOnLocationLongClickListener](./index.md#addOnLocationLongClickListener\(com.trimblemaps.mapsdk.location.OnLocationLongClickListener\))([OnLocationLongClickListener](../OnLocationLongClickListener/index.md) listener)` |

    Adds a listener that gets invoked when the user long clicks the displayed location.

     |
    | `void` | `[addOnLocationStaleListener](./index.md#addOnLocationStaleListener\(com.trimblemaps.mapsdk.location.OnLocationStaleListener\))([OnLocationStaleListener](../OnLocationStaleListener/index.md) listener)` |

    Adds the passed listener that gets invoked when user updates have stopped long enough for the last update to be considered stale.

     |
    | `void` | `[addOnRenderModeChangedListener](./index.md#addOnRenderModeChangedListener\(com.trimblemaps.mapsdk.location.OnRenderModeChangedListener\))([OnRenderModeChangedListener](../OnRenderModeChangedListener/index.md) listener)` |

    Adds a listener that gets invoked when render mode changes.

     |
    | `void` | `[applyStyle](./index.md#applyStyle\(android.content.Context,int\))(android.content.Context context, int styleRes)` |

    Apply a new component style with a style resource.

     |
    | `void` | `[applyStyle](./index.md#applyStyle\(com.trimblemaps.mapsdk.location.LocationComponentOptions\))([LocationComponentOptions](../LocationComponentOptions/index.md) options)` |

    Apply a new component style with location component options.

     |
    | `void` | `[cancelPaddingWhileTrackingAnimation](./index.md#cancelPaddingWhileTrackingAnimation\(\))()` |

    Cancels animation started by [`paddingWhileTracking(double[], long, TrimbleMapsMap.CancelableCallback)`](./index.md#paddingWhileTracking\(double%5B%5D,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\)).

     |
    | `void` | `[cancelTiltWhileTrackingAnimation](./index.md#cancelTiltWhileTrackingAnimation\(\))()` |

    Cancels animation started by [`tiltWhileTracking(double, long, TrimbleMapsMap.CancelableCallback)`](./index.md#tiltWhileTracking\(double,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\)).

     |
    | `void` | `[cancelZoomWhileTrackingAnimation](./index.md#cancelZoomWhileTrackingAnimation\(\))()` |

    Cancels animation started by [`zoomWhileTracking(double, long, TrimbleMapsMap.CancelableCallback)`](./index.md#zoomWhileTracking\(double,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\)).

     |
    | `void` | `[forceLocationUpdate](./index.md#forceLocationUpdate\(android.location.Location\))(android.location.Location location)` |

    Use to either force a location update or to manually control when the user location gets updated.

     |
    | `void` | `[forceLocationUpdate](./index.md#forceLocationUpdate\(com.trimblemaps.mapsdk.location.LocationUpdate\))([LocationUpdate](../LocationUpdate/index.md) locationUpdate)` |   |
    | `void` | `[forceLocationUpdate](./index.md#forceLocationUpdate\(java.util.List,boolean\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<android.location.Location> locations, boolean lookAheadUpdate)` |

    Use to either force a location update or to manually control when the user location gets updated.

     |
    | `int` | `[getCameraMode](./index.md#getCameraMode\(\))()` |

    Provides the current camera mode being used to track the location or compass updates.

     |
    | `[CompassEngine](../CompassEngine/index.md)` | `[getCompassEngine](./index.md#getCompassEngine\(\))()` |

    Returns the compass engine used to provide compass heading values.

     |
    | `android.location.Location` | `[getLastKnownLocation](./index.md#getLastKnownLocation\(\))()` |

    Get the last know location of the location component.

     |
    | `[LocationComponentOptions](../LocationComponentOptions/index.md)` | `[getLocationComponentOptions](./index.md#getLocationComponentOptions\(\))()` |

    Returns the current location options being used.

     |
    | `com.trimblemaps.android.core.location.LocationEngine` | `[getLocationEngine](./index.md#getLocationEngine\(\))()` |

    Returns the current `LocationEngine` being used for updating the user location.

     |
    | `com.trimblemaps.android.core.location.LocationEngineRequest` | `[getLocationEngineRequest](./index.md#getLocationEngineRequest\(\))()` |

    Get the location request that's going to be used when requesting location updates.

     |
    | `int` | `[getRenderMode](./index.md#getRenderMode\(\))()` |

    Provides the current render mode being used to show the location and/or compass updates on the map.

     |
    | `boolean` | `[isLocationComponentActivated](./index.md#isLocationComponentActivated\(\))()` |

    Returns whether the location component is activated.

     |
    | `boolean` | `[isLocationComponentEnabled](./index.md#isLocationComponentEnabled\(\))()` |

    Returns whether the plugin is enabled, meaning that location can be displayed and camera modes can be used.

     |
    | `void` | `[onDestroy](./index.md#onDestroy\(\))()` |

    Internal use.

     |
    | `void` | `[onFinishLoadingStyle](./index.md#onFinishLoadingStyle\(\))()` |

    Internal use.

     |
    | `void` | `[onStart](./index.md#onStart\(\))()` |

    Internal use.

     |
    | `void` | `[onStartLoadingMap](./index.md#onStartLoadingMap\(\))()` |

    Internal use.

     |
    | `void` | `[onStop](./index.md#onStop\(\))()` |

    Internal use.

     |
    | `void` | `[paddingWhileTracking](./index.md#paddingWhileTracking\(double%5B%5D\))(double[] padding)` |

    Sets the padding.

     |
    | `void` | `[paddingWhileTracking](./index.md#paddingWhileTracking\(double%5B%5D,long\))(double[] padding, long animationDuration)` |

    Sets the padding.

     |
    | `void` | `[paddingWhileTracking](./index.md#paddingWhileTracking\(double%5B%5D,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\))(double[] padding, long animationDuration, [TrimbleMapsMap.CancelableCallback](../../maps/TrimbleMapsMap.CancelableCallback/index.md) callback)` |

    Sets the padding.

     |
    | `void` | `[removeOnCameraTrackingChangedListener](./index.md#removeOnCameraTrackingChangedListener\(com.trimblemaps.mapsdk.location.OnCameraTrackingChangedListener\))([OnCameraTrackingChangedListener](../OnCameraTrackingChangedListener/index.md) listener)` |

    Removes a listener that gets invoked when camera tracking state changes.

     |
    | `void` | `[removeOnIndicatorPositionChangedListener](./index.md#removeOnIndicatorPositionChangedListener\(com.trimblemaps.mapsdk.location.OnIndicatorPositionChangedListener\))([OnIndicatorPositionChangedListener](../OnIndicatorPositionChangedListener/index.md) listener)` |

    Removes a listener that gets invoked when indicator position changes.

     |
    | `void` | `[removeOnLocationClickListener](./index.md#removeOnLocationClickListener\(com.trimblemaps.mapsdk.location.OnLocationClickListener\))([OnLocationClickListener](../OnLocationClickListener/index.md) listener)` |

    Removes the passed listener from the current list of location click listeners.

     |
    | `void` | `[removeOnLocationLongClickListener](./index.md#removeOnLocationLongClickListener\(com.trimblemaps.mapsdk.location.OnLocationLongClickListener\))([OnLocationLongClickListener](../OnLocationLongClickListener/index.md) listener)` |

    Removes the passed listener from the current list of location long click listeners.

     |
    | `void` | `[removeOnLocationStaleListener](./index.md#removeOnLocationStaleListener\(com.trimblemaps.mapsdk.location.OnLocationStaleListener\))([OnLocationStaleListener](../OnLocationStaleListener/index.md) listener)` |

    Removes the passed listener from the current list of stale listeners.

     |
    | `void` | `[removeRenderModeChangedListener](./index.md#removeRenderModeChangedListener\(com.trimblemaps.mapsdk.location.OnRenderModeChangedListener\))([OnRenderModeChangedListener](../OnRenderModeChangedListener/index.md) listener)` |

    Removes a listener that gets invoked when render mode changes.

     |
    | `void` | `[setCameraMode](./index.md#setCameraMode\(int\))(int cameraMode)` |

    Sets the camera mode, which determines how the map camera will track the rendered location.

     |
    | `void` | `[setCameraMode](./index.md#setCameraMode\(int,long,java.lang.Double,java.lang.Double,java.lang.Double,com.trimblemaps.mapsdk.location.OnLocationCameraTransitionListener\))(int cameraMode, long transitionDuration, [Double](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") zoom, [Double](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") bearing, [Double](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") tilt, [OnLocationCameraTransitionListener](../OnLocationCameraTransitionListener/index.md) transitionListener)` |

    Sets the camera mode, which determines how the map camera will track the rendered location.

     |
    | `void` | `[setCameraMode](./index.md#setCameraMode\(int,com.trimblemaps.mapsdk.location.OnLocationCameraTransitionListener\))(int cameraMode, [OnLocationCameraTransitionListener](../OnLocationCameraTransitionListener/index.md) transitionListener)` |

    Sets the camera mode, which determines how the map camera will track the rendered location.

     |
    | `void` | `[setCompassEngine](./index.md#setCompassEngine\(com.trimblemaps.mapsdk.location.CompassEngine\))([CompassEngine](../CompassEngine/index.md) compassEngine)` |

    Sets the compass engine used to provide compass heading values.

     |
    | `void` | `[setLocationComponentEnabled](./index.md#setLocationComponentEnabled\(boolean\))(boolean isEnabled)` |

    Manage component's visibility after activation.

     |
    | `void` | `[setLocationEngine](./index.md#setLocationEngine\(com.trimblemaps.android.core.location.LocationEngine\))(com.trimblemaps.android.core.location.LocationEngine locationEngine)` |

    Set the location engine to update the current user location.

     |
    | `void` | `[setLocationEngineRequest](./index.md#setLocationEngineRequest\(com.trimblemaps.android.core.location.LocationEngineRequest\))(com.trimblemaps.android.core.location.LocationEngineRequest locationEngineRequest)` |

    Set the location request that's going to be used when requesting location updates.

     |
    | `void` | `[setMaxAnimationFps](./index.md#setMaxAnimationFps\(int\))(int maxAnimationFps)` |

    Set max FPS at which location animators can output updates.

     |
    | `void` | `[setRenderMode](./index.md#setRenderMode\(int\))(int renderMode)` |

    Sets the render mode, which determines how the location updates will be rendered on the map.

     |
    | `void` | `[tiltWhileTracking](./index.md#tiltWhileTracking\(double\))(double tilt)` |

    Tilts the camera.

     |
    | `void` | `[tiltWhileTracking](./index.md#tiltWhileTracking\(double,long\))(double tilt, long animationDuration)` |

    Tilts the camera.

     |
    | `void` | `[tiltWhileTracking](./index.md#tiltWhileTracking\(double,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\))(double tilt, long animationDuration, [TrimbleMapsMap.CancelableCallback](../../maps/TrimbleMapsMap.CancelableCallback/index.md) callback)` |

    Tilts the camera.

     |
    | `void` | `[zoomWhileTracking](./index.md#zoomWhileTracking\(double\))(double zoomLevel)` |

    Zooms to the desired zoom level.

     |
    | `void` | `[zoomWhileTracking](./index.md#zoomWhileTracking\(double,long\))(double zoomLevel, long animationDuration)` |

    Zooms to the desired zoom level.

     |
    | `void` | `[zoomWhileTracking](./index.md#zoomWhileTracking\(double,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\))(double zoomLevel, long animationDuration, [TrimbleMapsMap.CancelableCallback](../../maps/TrimbleMapsMap.CancelableCallback/index.md) callback)` |

    Zooms to the desired zoom level.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### LocationComponent

        ```
        public LocationComponent(@NonNull TrimbleMapsMap trimbleMapsMap, @NonNull Transform transform, @NonNull List<TrimbleMapsMap.OnDeveloperAnimationListener> developerAnimationListeners)
        ```

        Internal use.

        To get the component object use [`TrimbleMapsMap.getLocationComponent()`](../../maps/TrimbleMapsMap/index.md#getLocationComponent\(\)).

-   ## Method Details

    -   ### activateLocationComponent

        ```
        public void activateLocationComponent(@NonNull LocationComponentActivationOptions activationOptions)
        ```

        This method initializes the component and needs to be called before any other operations are performed. Afterwards, you can manage component's visibility by [`setLocationComponentEnabled(boolean)`](./index.md#setLocationComponentEnabled\(boolean\)).

        -   **Parameters:** `activationOptions` - a fully built [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md) object

    -   ### setLocationComponentEnabled

        ```
        @RequiresPermission(anyOf={"android.permission.ACCESS_FINE_LOCATION","android.permission.ACCESS_COARSE_LOCATION"}) public void setLocationComponentEnabled(boolean isEnabled)
        ```

        Manage component's visibility after activation.

        -   **Parameters:** `isEnabled` - true if the plugin should be visible and listen for location updates, false otherwise.

    -   ### isLocationComponentEnabled

        ```
        public boolean isLocationComponentEnabled()
        ```

        Returns whether the plugin is enabled, meaning that location can be displayed and camera modes can be used.

        -   **Returns:** true if the plugin is enabled, false otherwise

    -   ### setCameraMode

        ```
        public void setCameraMode(int cameraMode)
        ```

        Sets the camera mode, which determines how the map camera will track the rendered location.

        When camera is transitioning to a new mode, it will reject inputs like [`zoomWhileTracking(double)`](./index.md#zoomWhileTracking\(double\)) or [`tiltWhileTracking(double)`](./index.md#tiltWhileTracking\(double\)). Use [`OnLocationCameraTransitionListener`](../OnLocationCameraTransitionListener/index.md) to listen for the transition state.

        -   [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE): No camera tracking
        -   [`CameraMode.NONE_COMPASS`](../modes/CameraMode/index.md#NONE_COMPASS): Camera does not track location, but does track compass bearing
        -   [`CameraMode.NONE_GPS`](../modes/CameraMode/index.md#NONE_GPS): Camera does not track location, but does track GPS bearing
        -   [`CameraMode.TRACKING`](../modes/CameraMode/index.md#TRACKING): Camera tracks the user location
        -   [`CameraMode.TRACKING_COMPASS`](../modes/CameraMode/index.md#TRACKING_COMPASS): Camera tracks the user location, with bearing provided by a compass
        -   [`CameraMode.TRACKING_GPS`](../modes/CameraMode/index.md#TRACKING_GPS): Camera tracks the user location, with normalized bearing
        -   [`CameraMode.TRACKING_GPS_NORTH`](../modes/CameraMode/index.md#TRACKING_GPS_NORTH): Camera tracks the user location, with bearing always set to north

        -   **Parameters:** `cameraMode` - one of the modes found in [`CameraMode`](../modes/CameraMode/index.md)

    -   ### setCameraMode

        ```
        public void setCameraMode(int cameraMode, @Nullable OnLocationCameraTransitionListener transitionListener)
        ```

        Sets the camera mode, which determines how the map camera will track the rendered location.

        When camera is transitioning to a new mode, it will reject inputs like [`zoomWhileTracking(double)`](./index.md#zoomWhileTracking\(double\)) or [`tiltWhileTracking(double)`](./index.md#tiltWhileTracking\(double\)). Use [`OnLocationCameraTransitionListener`](../OnLocationCameraTransitionListener/index.md) to listen for the transition state.

        -   [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE): No camera tracking
        -   [`CameraMode.NONE_COMPASS`](../modes/CameraMode/index.md#NONE_COMPASS): Camera does not track location, but does track compass bearing
        -   [`CameraMode.NONE_GPS`](../modes/CameraMode/index.md#NONE_GPS): Camera does not track location, but does track GPS bearing
        -   [`CameraMode.TRACKING`](../modes/CameraMode/index.md#TRACKING): Camera tracks the user location
        -   [`CameraMode.TRACKING_COMPASS`](../modes/CameraMode/index.md#TRACKING_COMPASS): Camera tracks the user location, with bearing provided by a compass
        -   [`CameraMode.TRACKING_GPS`](../modes/CameraMode/index.md#TRACKING_GPS): Camera tracks the user location, with normalized bearing
        -   [`CameraMode.TRACKING_GPS_NORTH`](../modes/CameraMode/index.md#TRACKING_GPS_NORTH): Camera tracks the user location, with bearing always set to north

        -   **Parameters:** `cameraMode` - one of the modes found in [`CameraMode`](../modes/CameraMode/index.md)

    -   ### setCameraMode

        ```
        public void setCameraMode(int cameraMode, long transitionDuration, @Nullable Double zoom, @Nullable Double bearing, @Nullable Double tilt, @Nullable OnLocationCameraTransitionListener transitionListener)
        ```

        Sets the camera mode, which determines how the map camera will track the rendered location.

        When camera is transitioning to a new mode, it will reject inputs like [`zoomWhileTracking(double)`](./index.md#zoomWhileTracking\(double\)) or [`tiltWhileTracking(double)`](./index.md#tiltWhileTracking\(double\)). Use [`OnLocationCameraTransitionListener`](../OnLocationCameraTransitionListener/index.md) to listen for the transition state.

        Set values of zoom, bearing and tilt that the camera will transition to. If null is passed to any of those, current value will be used for that parameter instead. If the camera is already tracking, provided values are ignored.

        -   [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE): No camera tracking
        -   [`CameraMode.NONE_COMPASS`](../modes/CameraMode/index.md#NONE_COMPASS): Camera does not track location, but does track compass bearing
        -   [`CameraMode.NONE_GPS`](../modes/CameraMode/index.md#NONE_GPS): Camera does not track location, but does track GPS bearing
        -   [`CameraMode.TRACKING`](../modes/CameraMode/index.md#TRACKING): Camera tracks the user location
        -   [`CameraMode.TRACKING_COMPASS`](../modes/CameraMode/index.md#TRACKING_COMPASS): Camera tracks the user location, with bearing provided by a compass
        -   [`CameraMode.TRACKING_GPS`](../modes/CameraMode/index.md#TRACKING_GPS): Camera tracks the user location, with normalized bearing
        -   [`CameraMode.TRACKING_GPS_NORTH`](../modes/CameraMode/index.md#TRACKING_GPS_NORTH): Camera tracks the user location, with bearing always set to north

        -   **Parameters:** `cameraMode` - one of the modes found in [`CameraMode`](../modes/CameraMode/index.md)

    -   ### getCameraMode

        ```
        public int getCameraMode()
        ```

        Provides the current camera mode being used to track the location or compass updates.

        -   **Returns:** the current camera mode

    -   ### setRenderMode

        ```
        public void setRenderMode(int renderMode)
        ```

        Sets the render mode, which determines how the location updates will be rendered on the map.

        -   [`RenderMode.NORMAL`](../modes/RenderMode/index.md#NORMAL): Shows user location, bearing ignored
        -   [`RenderMode.COMPASS`](../modes/RenderMode/index.md#COMPASS): Shows user location with bearing considered from compass
        -   [`RenderMode.GPS`](../modes/RenderMode/index.md#GPS): Shows user location with bearing considered from location

        -   **Parameters:** `renderMode` - one of the modes found in [`RenderMode`](../modes/RenderMode/index.md)

    -   ### getRenderMode

        ```
        public int getRenderMode()
        ```

        Provides the current render mode being used to show the location and/or compass updates on the map.

        -   **Returns:** the current render mode

    -   ### getLocationComponentOptions

        ```
        public LocationComponentOptions getLocationComponentOptions()
        ```

        Returns the current location options being used.

        -   **Returns:** the current [`LocationComponentOptions`](../LocationComponentOptions/index.md)

    -   ### applyStyle

        ```
        public void applyStyle(@NonNull android.content.Context context, @StyleRes int styleRes)
        ```

        Apply a new component style with a style resource.

        -   **Parameters:** `styleRes` - a XML style overriding some or all the options

    -   ### applyStyle

        ```
        public void applyStyle(@NonNull LocationComponentOptions options)
        ```

        Apply a new component style with location component options.

        -   **Parameters:** `options` - to update the current style

    -   ### zoomWhileTracking

        ```
        public void zoomWhileTracking(double zoomLevel, long animationDuration, @Nullable TrimbleMapsMap.CancelableCallback callback)
        ```

        Zooms to the desired zoom level. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the zoom change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the zoom as a camera change argument.

        -   **Parameters:** `zoomLevel` - The desired zoom level.

    -   ### zoomWhileTracking

        ```
        public void zoomWhileTracking(double zoomLevel, long animationDuration)
        ```

        Zooms to the desired zoom level. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the zoom change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the zoom as a camera change argument.

        -   **Parameters:** `zoomLevel` - The desired zoom level.

    -   ### zoomWhileTracking

        ```
        public void zoomWhileTracking(double zoomLevel)
        ```

        Zooms to the desired zoom level. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the zoom change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the zoom as a camera change argument.

        -   **Parameters:** `zoomLevel` - The desired zoom level.

    -   ### cancelZoomWhileTrackingAnimation

        ```
        public void cancelZoomWhileTrackingAnimation()
        ```

        Cancels animation started by [`zoomWhileTracking(double, long, TrimbleMapsMap.CancelableCallback)`](./index.md#zoomWhileTracking\(double,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\)).

    -   ### paddingWhileTracking

        ```
        public void paddingWhileTracking(double[] padding)
        ```

        Sets the padding. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the padding change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the padding as a camera change argument.

        -   **Parameters:** `padding` - The desired padding.

    -   ### paddingWhileTracking

        ```
        public void paddingWhileTracking(double[] padding, long animationDuration)
        ```

        Sets the padding. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the padding change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the padding as a camera change argument.

        -   **Parameters:** `padding` - The desired padding.

    -   ### paddingWhileTracking

        ```
        public void paddingWhileTracking(double[] padding, long animationDuration, @Nullable TrimbleMapsMap.CancelableCallback callback)
        ```

        Sets the padding. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the padding change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the padding as a camera change argument.

        -   **Parameters:** `padding` - The desired padding.

    -   ### cancelPaddingWhileTrackingAnimation

        ```
        public void cancelPaddingWhileTrackingAnimation()
        ```

        Cancels animation started by [`paddingWhileTracking(double[], long, TrimbleMapsMap.CancelableCallback)`](./index.md#paddingWhileTracking\(double%5B%5D,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\)).

    -   ### tiltWhileTracking

        ```
        public void tiltWhileTracking(double tilt, long animationDuration, @Nullable TrimbleMapsMap.CancelableCallback callback)
        ```

        Tilts the camera. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the tilt change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the tilt as a camera change argument.

        -   **Parameters:** `tilt` - The desired camera tilt.

    -   ### tiltWhileTracking

        ```
        public void tiltWhileTracking(double tilt, long animationDuration)
        ```

        Tilts the camera. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the tilt change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the tilt as a camera change argument.

        -   **Parameters:** `tilt` - The desired camera tilt.

    -   ### tiltWhileTracking

        ```
        public void tiltWhileTracking(double tilt)
        ```

        Tilts the camera. This API can only be used in pair with camera modes other than [`CameraMode.NONE`](../modes/CameraMode/index.md#NONE). If you are not using any of [`CameraMode`](../modes/CameraMode/index.md) modes, use one of [`TrimbleMapsMap.moveCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#moveCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)), [`TrimbleMapsMap.easeCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#easeCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) or [`TrimbleMapsMap.animateCamera(CameraUpdate)`](../../maps/TrimbleMapsMap/index.md#animateCamera\(com.trimblemaps.mapsdk.camera.CameraUpdate\)) instead.

        If the camera is transitioning when the tilt change is requested, the call is going to be ignored. Use `LocationComponent.CameraTransitionListener` to chain the animations, or provide the tilt as a camera change argument.

        -   **Parameters:** `tilt` - The desired camera tilt.

    -   ### cancelTiltWhileTrackingAnimation

        ```
        public void cancelTiltWhileTrackingAnimation()
        ```

        Cancels animation started by [`tiltWhileTracking(double, long, TrimbleMapsMap.CancelableCallback)`](./index.md#tiltWhileTracking\(double,long,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\)).

    -   ### forceLocationUpdate

        ```
        public void forceLocationUpdate(@Nullable android.location.Location location)
        ```

        Use to either force a location update or to manually control when the user location gets updated.

        -   **Parameters:** `location` - where the location icon is placed on the map

    -   ### forceLocationUpdate

        ```
        public void forceLocationUpdate(@NonNull LocationUpdate locationUpdate)
        ```

    -   ### forceLocationUpdate

        ```
        public void forceLocationUpdate(@Nullable List<android.location.Location> locations, boolean lookAheadUpdate)
        ```

        Use to either force a location update or to manually control when the user location gets updated.

        This method can be used to provide the list of locations where the last one is the target location and the rest are intermediate points used as the animation path. The puck and the camera will be animated between each of the points linearly until reaching the target.

        -   **Parameters:** `locations` - where the location icon is placed on the map

    -   ### setMaxAnimationFps

        ```
        public void setMaxAnimationFps(int maxAnimationFps)
        ```

        Set max FPS at which location animators can output updates. The throttling will only impact the location puck and camera tracking smooth animations.

        Setting this **will not impact** any other animations schedule with [`TrimbleMapsMap`](../../maps/TrimbleMapsMap/index.md), gesture animations or [`zoomWhileTracking(double)`](./index.md#zoomWhileTracking\(double\))/[`tiltWhileTracking(double)`](./index.md#tiltWhileTracking\(double\)).

        Use this setting to limit animation rate of the location puck on higher zoom levels to decrease the stress on the device's CPU which can directly improve battery life, without sacrificing UX.

        Example usage:

        ```

         TrimbleMapsMap.addOnCameraIdleListener(new TrimbleMapsMap.OnCameraIdleListener() {
           {@literal @}Override
           public void onCameraIdle() {
             double zoom = TrimbleMapsMap.getCameraPosition().zoom;
             int maxAnimationFps;
             if (zoom < 5) {
               maxAnimationFps = 3;
             } else if (zoom < 10) {
               maxAnimationFps = 5;
             } else if (zoom < 15) {
               maxAnimationFps = 7;
             } else if (zoom < 18) {
               maxAnimationFps = 15;
             } else {
               maxAnimationFps = Integer.MAX_VALUE;
             }
             locationComponent.setMaxAnimationFps(maxAnimationFps);
           }
         });

        ```

        If you're looking for a way to throttle the FPS of the whole map, including other animations and gestures, see [`MapView.setMaximumFps(int)`](../../maps/MapView/index.md#setMaximumFps\(int\)).

        -   **Parameters:** `maxAnimationFps` - max location animation FPS

    -   ### setLocationEngine

        ```
        public void setLocationEngine(@Nullable com.trimblemaps.android.core.location.LocationEngine locationEngine)
        ```

        Set the location engine to update the current user location.

        If `null` is passed in, all updates will have to occur through the [`forceLocationUpdate(Location)`](./index.md#forceLocationUpdate\(android.location.Location\)) method.

        -   **Parameters:** `locationEngine` - a `LocationEngine` this component should use to handle updates

    -   ### setLocationEngineRequest

        ```
        public void setLocationEngineRequest(@NonNull com.trimblemaps.android.core.location.LocationEngineRequest locationEngineRequest)
        ```

        Set the location request that's going to be used when requesting location updates.

        -   **Parameters:** `locationEngineRequest` - the location request

    -   ### getLocationEngineRequest

        ```
        @NonNull public com.trimblemaps.android.core.location.LocationEngineRequest getLocationEngineRequest()
        ```

        Get the location request that's going to be used when requesting location updates.

    -   ### getLocationEngine

        ```
        @Nullable public com.trimblemaps.android.core.location.LocationEngine getLocationEngine()
        ```

        Returns the current `LocationEngine` being used for updating the user location.

        -   **Returns:** the `LocationEngine` being used to update the user location

    -   ### setCompassEngine

        ```
        public void setCompassEngine(@Nullable CompassEngine compassEngine)
        ```

        Sets the compass engine used to provide compass heading values.

        -   **Parameters:** `compassEngine` - to be used

    -   ### getCompassEngine

        ```
        @Nullable public CompassEngine getCompassEngine()
        ```

        Returns the compass engine used to provide compass heading values.

        -   **Returns:** compass engine currently being used

    -   ### getLastKnownLocation

        ```
        @Nullable public android.location.Location getLastKnownLocation()
        ```

        Get the last know location of the location component.

        -   **Returns:** the last known location

    -   ### addOnLocationClickListener

        ```
        public void addOnLocationClickListener(@NonNull OnLocationClickListener listener)
        ```

        Adds a listener that gets invoked when the user clicks the displayed location.

        If there are registered location click listeners and the location is clicked, only [`OnLocationClickListener.onLocationComponentClick()`](../OnLocationClickListener/index.md#onLocationComponentClick\(\)) is going to be delivered, [`TrimbleMapsMap.OnMapClickListener.onMapClick(LatLng)`](../../maps/TrimbleMapsMap.OnMapClickListener/index.md#onMapClick\(com.trimblemaps.mapsdk.geometry.LatLng\)) is going to be consumed and not pushed to the listeners registered after the component's activation.

        -   **Parameters:** `listener` - The location click listener that is invoked when the location is clicked

    -   ### removeOnLocationClickListener

        ```
        public void removeOnLocationClickListener(@NonNull OnLocationClickListener listener)
        ```

        Removes the passed listener from the current list of location click listeners.

        -   **Parameters:** `listener` - to be removed

    -   ### addOnLocationLongClickListener

        ```
        public void addOnLocationLongClickListener(@NonNull OnLocationLongClickListener listener)
        ```

        Adds a listener that gets invoked when the user long clicks the displayed location.

        If there are registered location long click listeners and the location is long clicked, only [`OnLocationLongClickListener.onLocationComponentLongClick()`](../OnLocationLongClickListener/index.md#onLocationComponentLongClick\(\)) is going to be delivered, [`TrimbleMapsMap.OnMapLongClickListener.onMapLongClick(LatLng)`](../../maps/TrimbleMapsMap.OnMapLongClickListener/index.md#onMapLongClick\(com.trimblemaps.mapsdk.geometry.LatLng\)) is going to be consumed and not pushed to the listeners registered after the component's activation.

        -   **Parameters:** `listener` - The location click listener that is invoked when the location is clicked

    -   ### removeOnLocationLongClickListener

        ```
        public void removeOnLocationLongClickListener(@NonNull OnLocationLongClickListener listener)
        ```

        Removes the passed listener from the current list of location long click listeners.

        -   **Parameters:** `listener` - to be removed

    -   ### addOnCameraTrackingChangedListener

        ```
        public void addOnCameraTrackingChangedListener(@NonNull OnCameraTrackingChangedListener listener)
        ```

        Adds a listener that gets invoked when camera tracking state changes.

        -   **Parameters:** `listener` - Listener that gets invoked when camera tracking state changes.

    -   ### removeOnCameraTrackingChangedListener

        ```
        public void removeOnCameraTrackingChangedListener(@NonNull OnCameraTrackingChangedListener listener)
        ```

        Removes a listener that gets invoked when camera tracking state changes.

        -   **Parameters:** `listener` - Listener that gets invoked when camera tracking state changes.

    -   ### addOnRenderModeChangedListener

        ```
        public void addOnRenderModeChangedListener(@NonNull OnRenderModeChangedListener listener)
        ```

        Adds a listener that gets invoked when render mode changes.

        -   **Parameters:** `listener` - Listener that gets invoked when render mode changes.

    -   ### removeRenderModeChangedListener

        ```
        public void removeRenderModeChangedListener(@NonNull OnRenderModeChangedListener listener)
        ```

        Removes a listener that gets invoked when render mode changes.

        -   **Parameters:** `listener` - Listener that gets invoked when render mode changes.

    -   ### addOnLocationStaleListener

        ```
        public void addOnLocationStaleListener(@NonNull OnLocationStaleListener listener)
        ```

        Adds the passed listener that gets invoked when user updates have stopped long enough for the last update to be considered stale.

        This timeout is set by [`LocationComponentOptions.staleStateTimeout()`](../LocationComponentOptions/index.md#staleStateTimeout\(\)).

        -   **Parameters:** `listener` - invoked when last update is considered stale

    -   ### removeOnLocationStaleListener

        ```
        public void removeOnLocationStaleListener(@NonNull OnLocationStaleListener listener)
        ```

        Removes the passed listener from the current list of stale listeners.

        -   **Parameters:** `listener` - to be removed from the list

    -   ### addOnIndicatorPositionChangedListener

        ```
        public void addOnIndicatorPositionChangedListener(@NonNull OnIndicatorPositionChangedListener listener)
        ```

        Adds a listener that gets invoked when indicator position changes.

        -   **Parameters:** `listener` - Listener that gets invoked when indicator position changes

    -   ### removeOnIndicatorPositionChangedListener

        ```
        public void removeOnIndicatorPositionChangedListener(@NonNull OnIndicatorPositionChangedListener listener)
        ```

        Removes a listener that gets invoked when indicator position changes.

        -   **Parameters:** `listener` - Listener that gets invoked when indicator position changes.

    -   ### onStart

        ```
        public void onStart()
        ```

        Internal use.

    -   ### onStop

        ```
        public void onStop()
        ```

        Internal use.

    -   ### onDestroy

        ```
        public void onDestroy()
        ```

        Internal use.

    -   ### onStartLoadingMap

        ```
        public void onStartLoadingMap()
        ```

        Internal use.

    -   ### onFinishLoadingStyle

        ```
        public void onFinishLoadingStyle()
        ```

        Internal use.

    -   ### isLocationComponentActivated

        ```
        public boolean isLocationComponentActivated()
        ```

        Returns whether the location component is activated.

        -   **Returns:** true if the component is activated, false otherwise
