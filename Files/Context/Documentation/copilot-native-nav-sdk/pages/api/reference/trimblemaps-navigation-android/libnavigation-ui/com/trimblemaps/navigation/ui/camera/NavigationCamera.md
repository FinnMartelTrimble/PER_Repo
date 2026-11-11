---
title: "NavigationCamera 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/NavigationCamera.html"
fetched_at: "2026-11-03T23:58:07.599Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Class NavigationCamera

-   **All Implemented Interfaces:**

    * * *

    ```
    @UiThread()
    public class NavigationCamera

    ```

    Updates the map camera while navigating.

    This class listens to the progress of TrimbleMapsNavigation and moves the TrimbleMapsMap camera based on the location updates.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public @interface` | `[NavigationCamera.TrackingMode](./NavigationCamera.TrackingMode.md)` |  |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static int` | `[NAVIGATION_TRACKING_MODE_GPS](./NavigationCamera.md#NAVIGATION_TRACKING_MODE_GPS)` |  |
        | `public final static int` | `[NAVIGATION_TRACKING_MODE_NORTH](./NavigationCamera.md#NAVIGATION_TRACKING_MODE_NORTH)` |  |
        | `public final static int` | `[NAVIGATION_TRACKING_MODE_NONE](./NavigationCamera.md#NAVIGATION_TRACKING_MODE_NONE)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationCamera](#NavigationCamera\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(TrimbleMapsMap trimbleMapsMap)` | Creates an instance of [NavigationCamera](./NavigationCamera.md). |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `void` | `[start](./NavigationCamera.md#start\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() DirectionsRoute route)` | Called when beginning navigation with a route. |
        | `void` | `[resume](./NavigationCamera.md#resume\(android.location.Location\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location)` | Called during rotation to update route information. |
        | `void` | `[updateCameraTrackingMode](./NavigationCamera.md#updateCameraTrackingMode\(int\))(int trackingMode)` | Updates the [TrackingMode](./NavigationCamera.TrackingMode.md) that's going to be used when camera tracking is enabled. |
        | `boolean` | `[isTrackingEnabled](./NavigationCamera.md#isTrackingEnabled\(\))()` | Getter for current state of tracking. |
        | `int` | `[getCameraTrackingMode](./NavigationCamera.md#getCameraTrackingMode\(\))()` | Getter for [TrackingMode](./NavigationCamera.TrackingMode.md) that's being used when tracking is enabled. |
        | `void` | `[resetCameraPositionWith](./NavigationCamera.md#resetCameraPositionWith\(int\))(int trackingMode)` | Resets the map camera / padding to the last known camera position. |
        | `boolean` | `[showRouteGeometryOverview](./NavigationCamera.md#showRouteGeometryOverview\(kotlin.Array\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int> padding)` | This method stops the map camera from tracking the current location, and then zooms out to an overview of the current route being traveled. |
        | `void` | `[update](./NavigationCamera.md#update\(com.trimblemaps.navigation.ui.camera.NavigationCameraUpdate\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [NavigationCameraUpdate](./NavigationCameraUpdate.md) update)` | Animate the camera to a new location defined within CameraUpdate passed to the [NavigationCameraUpdate](./NavigationCameraUpdate.md) using a transition animation that evokes powered flight. |
        | `void` | `[update](./NavigationCamera.md#update\(com.trimblemaps.navigation.ui.camera.NavigationCameraUpdate,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [NavigationCameraUpdate](./NavigationCameraUpdate.md) update, int durationMs)` | Animate the camera to a new location defined within CameraUpdate passed to the [NavigationCameraUpdate](./NavigationCameraUpdate.md) using a transition animation that evokes powered flight. |
        | `void` | `[update](./NavigationCamera.md#update\(com.trimblemaps.navigation.ui.camera.NavigationCameraUpdate,int,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [NavigationCameraUpdate](./NavigationCameraUpdate.md) update, int durationMs, @[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() TrimbleMapsMap.CancelableCallback callback)` | Animate the camera to a new location defined within CameraUpdate passed to the [NavigationCameraUpdate](./NavigationCameraUpdate.md) using a transition animation that evokes powered flight. |
        | `void` | `[onStart](./NavigationCamera.md#onStart\(\))()` | Call in [onStart](https://developer.android.com/reference/kotlin/androidx/fragment/app/FragmentActivity.html#onstart) to properly add the RouteProgressObserver and LocationObserver for the camera and prevent any leaks or further updates. |
        | `void` | `[onStop](./NavigationCamera.md#onStop\(\))()` | Call in [onStop](https://developer.android.com/reference/kotlin/androidx/fragment/app/FragmentActivity.html#onstop) to properly remove the RouteProgressObserver and LocationObserver for the camera and prevent any leaks or further updates. |
        | `void` | `[addProgressChangeListener](./NavigationCamera.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() TrimbleMapsNavigation navigation)` | This method can be called if you did not pass an instance of TrimbleMapsNavigation to the constructor. |
        | `void` | `[removeProgressChangeListener](./NavigationCamera.md#removeProgressChangeListener\(\))()` | Removes the previously registered progress change listener. |
        | `void` | `[addOnTrackingModeTransitionListener](./NavigationCamera.md#addOnTrackingModeTransitionListener\(com.trimblemaps.navigation.ui.camera.OnTrackingModeTransitionListener\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [OnTrackingModeTransitionListener](./OnTrackingModeTransitionListener.md) listener)` | Adds given tracking mode transition listener for receiving notification of camera transition updates. |
        | `void` | `[removeOnTrackingModeTransitionListener](./NavigationCamera.md#removeOnTrackingModeTransitionListener\(com.trimblemaps.navigation.ui.camera.OnTrackingModeTransitionListener\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [OnTrackingModeTransitionListener](./OnTrackingModeTransitionListener.md) listener)` | Removes given tracking mode transition listener for receiving notification of camera transition updates. |
        | `void` | `[addOnTrackingModeChangedListener](./NavigationCamera.md#addOnTrackingModeChangedListener\(com.trimblemaps.navigation.ui.camera.OnTrackingModeChangedListener\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [OnTrackingModeChangedListener](./OnTrackingModeChangedListener.md) listener)` | Adds given tracking mode changed listener for receiving notification of camera mode changes. |
        | `void` | `[removeOnTrackingModeChangedListener](./NavigationCamera.md#removeOnTrackingModeChangedListener\(com.trimblemaps.navigation.ui.camera.OnTrackingModeChangedListener\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [OnTrackingModeChangedListener](./OnTrackingModeChangedListener.md) listener)` | Removes given tracking mode transition listener for receiving notification of camera mode changes. |
        | `void` | `[setCamera](./NavigationCamera.md#setCamera\(com.trimblemaps.navigation.ui.camera.Camera\))([Camera](./Camera.md) camera)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationCamera

            ```
            NavigationCamera(TrimbleMapsMap trimbleMapsMap)
            ```

            Creates an instance of [NavigationCamera](./NavigationCamera.md).

            **Parameters:**

            `trimbleMapsMap` - for moving the camera

    -   ### Method Detail

        -   #### start

            ```
             void start(@Nullable() DirectionsRoute route)
            ```

            Called when beginning navigation with a route.

            **Parameters:**

            `route` - used to update route information

        -   #### resume

            ```
             void resume(@Nullable() Location location)
            ```

            Called during rotation to update route information.

            **Parameters:**

            `location` - used to update route information

        -   #### updateCameraTrackingMode

            ```
             void updateCameraTrackingMode(int trackingMode)
            ```

            Updates the [TrackingMode](./NavigationCamera.TrackingMode.md) that's going to be used when camera tracking is enabled.

            **Parameters:**

            `trackingMode` - the tracking mode

        -   #### isTrackingEnabled

            ```
             boolean isTrackingEnabled()
            ```

            Getter for current state of tracking.

        -   #### getCameraTrackingMode

            ```
             int getCameraTrackingMode()
            ```

            Getter for [TrackingMode](./NavigationCamera.TrackingMode.md) that's being used when tracking is enabled.

        -   #### resetCameraPositionWith

            ```
             void resetCameraPositionWith(int trackingMode)
            ```

            Resets the map camera / padding to the last known camera position.

            You can also specify a tracking mode to reset with. For example if you would like to reset the camera and continue tracking, you would use [NAVIGATION\_TRACKING\_MODE\_GPS](./NavigationCamera.md#NAVIGATION_TRACKING_MODE_GPS).

            **Parameters:**

            `trackingMode` - the tracking mode

        -   #### showRouteGeometryOverview

            ```
             boolean showRouteGeometryOverview(@NonNull() Array<int> padding)
            ```

            This method stops the map camera from tracking the current location, and then zooms out to an overview of the current route being traveled.

            **Parameters:**

            `padding` - in pixels around the bounding box of the overview (left, top, right, bottom)

        -   #### update

            ```
             void update(@NonNull() NavigationCameraUpdate update)
            ```

            Animate the camera to a new location defined within CameraUpdate passed to the [NavigationCameraUpdate](./NavigationCameraUpdate.md) using a transition animation that evokes powered flight. If the camera is in a tracking mode, this animation is going to be ignored, or break the tracking, based on the [CameraUpdateMode](./CameraUpdateMode.md).

            **Parameters:**

            `update` - the change that should be applied to the camera.

        -   #### update

            ```
             void update(@NonNull() NavigationCameraUpdate update, int durationMs)
            ```

            Animate the camera to a new location defined within CameraUpdate passed to the [NavigationCameraUpdate](./NavigationCameraUpdate.md) using a transition animation that evokes powered flight. The animation will last a specified amount of time given in milliseconds. If the camera is in a tracking mode, this animation is going to be ignored, or break the tracking, based on the [CameraUpdateMode](./CameraUpdateMode.md).

            **Parameters:**

            `update` - the change that should be applied to the camera.

            `durationMs` - the duration of the animation in milliseconds.

        -   #### update

            ```
             void update(@NonNull() NavigationCameraUpdate update, int durationMs, @Nullable() TrimbleMapsMap.CancelableCallback callback)
            ```

            Animate the camera to a new location defined within CameraUpdate passed to the [NavigationCameraUpdate](./NavigationCameraUpdate.md) using a transition animation that evokes powered flight. The animation will last a specified amount of time given in milliseconds. A callback can be used to be notified when animating the camera stops. During the animation, a call to getCameraPosition returns an intermediate location of the camera in flight. If the camera is in a tracking mode, this animation is going to be ignored, or break the tracking, based on the [CameraUpdateMode](./CameraUpdateMode.md).

            **Parameters:**

            `update` - the change that should be applied to the camera.

            `durationMs` - the duration of the animation in milliseconds.

            `callback` - an optional callback to be notified from the main thread when the animation stops.

        -   #### onStart

            ```
             void onStart()
            ```

            Call in [onStart](https://developer.android.com/reference/kotlin/androidx/fragment/app/FragmentActivity.html#onstart) to properly add the RouteProgressObserver and LocationObserver for the camera and prevent any leaks or further updates.

        -   #### onStop

            ```
             void onStop()
            ```

            Call in [onStop](https://developer.android.com/reference/kotlin/androidx/fragment/app/FragmentActivity.html#onstop) to properly remove the RouteProgressObserver and LocationObserver for the camera and prevent any leaks or further updates.

        -   #### addProgressChangeListener

            ```
             void addProgressChangeListener(@NonNull() TrimbleMapsNavigation navigation)
            ```

            This method can be called if you did not pass an instance of TrimbleMapsNavigation to the constructor.

            The camera will begin listening to progress updates and update the route accordingly.

            **Parameters:**

            `navigation` - to add the camera progress change listener

        -   #### removeProgressChangeListener

            ```
             void removeProgressChangeListener()
            ```

            Removes the previously registered progress change listener.

        -   #### addOnTrackingModeTransitionListener

            ```
             void addOnTrackingModeTransitionListener(@NonNull() OnTrackingModeTransitionListener listener)
            ```

            Adds given tracking mode transition listener for receiving notification of camera transition updates.

            **Parameters:**

            `listener` - to be added

        -   #### removeOnTrackingModeTransitionListener

            ```
             void removeOnTrackingModeTransitionListener(@NonNull() OnTrackingModeTransitionListener listener)
            ```

            Removes given tracking mode transition listener for receiving notification of camera transition updates.

            **Parameters:**

            `listener` - to be removed

        -   #### addOnTrackingModeChangedListener

            ```
             void addOnTrackingModeChangedListener(@NonNull() OnTrackingModeChangedListener listener)
            ```

            Adds given tracking mode changed listener for receiving notification of camera mode changes.

            **Parameters:**

            `listener` - to be added

        -   #### removeOnTrackingModeChangedListener

            ```
             void removeOnTrackingModeChangedListener(@NonNull() OnTrackingModeChangedListener listener)
            ```

            Removes given tracking mode transition listener for receiving notification of camera mode changes.

            **Parameters:**

            `listener` - to be removed

        -   #### setCamera

            ```
             void setCamera(Camera camera)
            ```
