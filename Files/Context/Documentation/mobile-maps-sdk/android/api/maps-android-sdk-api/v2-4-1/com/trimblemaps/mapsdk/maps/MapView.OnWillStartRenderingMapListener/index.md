---
title: "Interface MapView.OnWillStartRenderingMapListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnWillStartRenderingMapListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:57.769Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnWillStartRenderingMapListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnWillStartRenderingMapListener

Interface definition for a callback to be invoked when the map will start rendering the map.

[`MapView.addOnDidFailLoadingMapListener(OnDidFailLoadingMapListener)`](../MapView/index.md#addOnDidFailLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFailLoadingMapListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onWillStartRenderingMap](./index.md#onWillStartRenderingMap\(\))()` |
    Called when the map will start rendering.

     |

-   ## Method Details

    -   ### onWillStartRenderingMap

        ```
        void onWillStartRenderingMap()
        ```

        Called when the map will start rendering.
