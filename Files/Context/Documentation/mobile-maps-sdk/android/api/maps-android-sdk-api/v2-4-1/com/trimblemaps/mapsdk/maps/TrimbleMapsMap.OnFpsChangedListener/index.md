---
title: "Interface TrimbleMapsMap.OnFpsChangedListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnFpsChangedListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:16.318Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnFpsChangedListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnFpsChangedListener

Interface definition for a callback to be invoked when a frame is rendered to the map view.

-   **See Also:**
    -   [`TrimbleMapsMap.setOnFpsChangedListener(OnFpsChangedListener)`](../TrimbleMapsMap/index.md#setOnFpsChangedListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnFpsChangedListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onFpsChanged](./index.md#onFpsChanged\(double\))(double fps)` |
    Called for every frame rendered to the map view.

     |

-   ## Method Details

    -   ### onFpsChanged

        ```
        void onFpsChanged(double fps)
        ```

        Called for every frame rendered to the map view.

        -   **Parameters:** `fps` - The average number of frames rendered over the last second.
