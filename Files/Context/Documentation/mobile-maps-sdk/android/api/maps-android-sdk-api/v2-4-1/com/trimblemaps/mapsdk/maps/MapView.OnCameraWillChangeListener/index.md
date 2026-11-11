---
title: "Interface MapView.OnCameraWillChangeListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnCameraWillChangeListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:48.321Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnCameraWillChangeListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnCameraWillChangeListener

Interface definition for a callback to be invoked when the camera will change.

[`MapView.addOnCameraWillChangeListener(OnCameraWillChangeListener)`](../MapView/index.md#addOnCameraWillChangeListener\(com.trimblemaps.mapsdk.maps.MapView.OnCameraWillChangeListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCameraWillChange](./index.md#onCameraWillChange\(boolean\))(boolean animated)` |
    Called when the camera region will change.

     |

-   ## Method Details

    -   ### onCameraWillChange

        ```
        void onCameraWillChange(boolean animated)
        ```

        Called when the camera region will change.
