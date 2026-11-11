---
title: "Interface TrimbleMapsMap.OnCameraMoveCanceledListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCameraMoveCanceledListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:12.305Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnCameraMoveCanceledListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnCameraMoveCanceledListener

Interface definition for a callback to be invoked for when the camera's motion has been stopped or when the camera starts moving for a new reason.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCameraMoveCanceled](./index.md#onCameraMoveCanceled\(\))()` |
    Called when the developer explicitly calls the cancelTransitions() method or if the reason for camera motion has changed before the onCameraIdle had a chance to fire after the previous animation.

     |

-   ## Method Details

    -   ### onCameraMoveCanceled

        ```
        void onCameraMoveCanceled()
        ```

        Called when the developer explicitly calls the cancelTransitions() method or if the reason for camera motion has changed before the onCameraIdle had a chance to fire after the previous animation. Do not update or animate the camera from within this method.
