---
title: "Interface TrimbleMapsMap.OnCameraMoveListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCameraMoveListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:12.777Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnCameraMoveListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnCameraMoveListener

Interface definition for a callback to be invoked for when the camera changes position.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCameraMove](./index.md#onCameraMove\(\))()` |
    Called repeatedly as the camera continues to move after an onCameraMoveStarted call.

     |

-   ## Method Details

    -   ### onCameraMove

        ```
        void onCameraMove()
        ```

        Called repeatedly as the camera continues to move after an onCameraMoveStarted call. This may be called as often as once every frame and should not perform expensive operations.
