---
title: "Class Transform"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/Transform.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:07.687Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class Transform

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.Transform

-   **All Implemented Interfaces:** `[MapView.OnCameraDidChangeListener](../MapView.OnCameraDidChangeListener/index.md)`

* * *

public final class Transform extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements [MapView.OnCameraDidChangeListener](../MapView.OnCameraDidChangeListener/index.md)

Internal use.

Resembles the current Map transformation.

Responsible for synchronising `CameraPosition` state and notifying camera change listeners.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `final void` | `[animateCamera](./index.md#animateCamera\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.camera.CameraUpdate,int,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\))([TrimbleMapsMap](../TrimbleMapsMap/index.md) trimbleMapsMap, com.trimblemaps.mapsdk.camera.CameraUpdate update, int durationMs, [TrimbleMapsMap.CancelableCallback](../TrimbleMapsMap.CancelableCallback/index.md) callback)` |
    Internal use.

     |
    | `final com.trimblemaps.mapsdk.camera.CameraPosition` | `[getCameraPosition](./index.md#getCameraPosition\(\))()` |   |
    | `final void` | `[moveCamera](./index.md#moveCamera\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.camera.CameraUpdate,com.trimblemaps.mapsdk.maps.TrimbleMapsMap.CancelableCallback\))([TrimbleMapsMap](../TrimbleMapsMap/index.md) trimbleMapsMap, com.trimblemaps.mapsdk.camera.CameraUpdate update, [TrimbleMapsMap.CancelableCallback](../TrimbleMapsMap.CancelableCallback/index.md) callback)` |

    Internal use.

     |
    | `void` | `[onCameraDidChange](./index.md#onCameraDidChange\(boolean\))(boolean animated)` |

    Called when the camera did change.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getCameraPosition

        ```
        @Nullable @UiThread public final com.trimblemaps.mapsdk.camera.CameraPosition getCameraPosition()
        ```

    -   ### onCameraDidChange

        ```
        public void onCameraDidChange(boolean animated)
        ```

        Description copied from interface: `[MapView.OnCameraDidChangeListener](../MapView.OnCameraDidChangeListener/index.md#onCameraDidChange\(boolean\))`

        Called when the camera did change.

        -   **Specified by:** `[onCameraDidChange](../MapView.OnCameraDidChangeListener/index.md#onCameraDidChange\(boolean\))` in interface `[MapView.OnCameraDidChangeListener](../MapView.OnCameraDidChangeListener/index.md)`

    -   ### moveCamera

        ```
        @UiThread public final void moveCamera(@NonNull TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.camera.CameraUpdate update, @Nullable TrimbleMapsMap.CancelableCallback callback)
        ```

        Internal use.

    -   ### animateCamera

        ```
        @UiThread public final void animateCamera(@NonNull TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.camera.CameraUpdate update, int durationMs, @Nullable TrimbleMapsMap.CancelableCallback callback)
        ```

        Internal use.
