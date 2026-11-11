---
title: "Interface MapView.OnWillStartRenderingFrameListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnWillStartRenderingFrameListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:56.670Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnWillStartRenderingFrameListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnWillStartRenderingFrameListener

Interface definition for a callback to be invoked when the map will start rendering a frame.

[`MapView.addOnWillStartRenderingFrameListener(OnWillStartRenderingFrameListener)`](../MapView/index.md#addOnWillStartRenderingFrameListener\(com.trimblemaps.mapsdk.maps.MapView.OnWillStartRenderingFrameListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onWillStartRenderingFrame](./index.md#onWillStartRenderingFrame\(\))()` |
    Called when the map will start rendering a frame.

     |

-   ## Method Details

    -   ### onWillStartRenderingFrame

        ```
        void onWillStartRenderingFrame()
        ```

        Called when the map will start rendering a frame.
