---
title: "Interface MapView.OnDidFinishRenderingFrameListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnDidFinishRenderingFrameListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:52.375Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnDidFinishRenderingFrameListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnDidFinishRenderingFrameListener

Interface definition for a callback to be invoked when the map finished rendering a frame.

[`MapView.addOnDidFinishRenderingFrameListener(OnDidFinishRenderingFrameListener)`](../MapView/index.md#addOnDidFinishRenderingFrameListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishRenderingFrameListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onDidFinishRenderingFrame](./index.md#onDidFinishRenderingFrame\(boolean,double,double\))(boolean fully, double frameEncodingTime, double frameRenderingTime)` |
    Called when the map has finished rendering a frame

     |

-   ## Method Details

    -   ### onDidFinishRenderingFrame

        ```
        void onDidFinishRenderingFrame(boolean fully, double frameEncodingTime, double frameRenderingTime)
        ```

        Called when the map has finished rendering a frame

        -   **Parameters:** `fully` - true if all frames have been rendered, false if partially rendered
