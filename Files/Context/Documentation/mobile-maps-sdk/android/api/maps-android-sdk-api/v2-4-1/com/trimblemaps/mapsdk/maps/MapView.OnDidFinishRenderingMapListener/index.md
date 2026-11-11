---
title: "Interface MapView.OnDidFinishRenderingMapListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnDidFinishRenderingMapListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:52.904Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnDidFinishRenderingMapListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnDidFinishRenderingMapListener

Interface definition for a callback to be invoked when the map is changing.

[`MapView.addOnDidFinishRenderingMapListener(OnDidFinishRenderingMapListener)`](../MapView/index.md#addOnDidFinishRenderingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishRenderingMapListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onDidFinishRenderingMap](./index.md#onDidFinishRenderingMap\(boolean\))(boolean fully)` |
    Called when the map has finished rendering.

     |

-   ## Method Details

    -   ### onDidFinishRenderingMap

        ```
        void onDidFinishRenderingMap(boolean fully)
        ```

        Called when the map has finished rendering.

        -   **Parameters:** `fully` - true if map is fully rendered, false if not fully rendered
