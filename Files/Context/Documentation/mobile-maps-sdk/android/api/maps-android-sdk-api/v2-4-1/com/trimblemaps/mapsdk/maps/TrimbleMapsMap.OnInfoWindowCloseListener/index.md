---
title: "Interface TrimbleMapsMap.OnInfoWindowCloseListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnInfoWindowCloseListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:17.749Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnInfoWindowCloseListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnInfoWindowCloseListener

Interface definition for a callback to be invoked when a marker's info window is closed.

-   **See Also:**
    -   [`TrimbleMapsMap.setOnInfoWindowCloseListener(OnInfoWindowCloseListener)`](../TrimbleMapsMap/index.md#setOnInfoWindowCloseListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnInfoWindowCloseListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onInfoWindowClose](./index.md#onInfoWindowClose\(com.trimblemaps.mapsdk.annotations.Marker\))([Marker](../../annotations/Marker/index.md) marker)` |
    Called when the marker's info window is closed.

     |

-   ## Method Details

    -   ### onInfoWindowClose

        ```
        void onInfoWindowClose(@NonNull Marker marker)
        ```

        Called when the marker's info window is closed.

        -   **Parameters:** `marker` - The marker of the info window that was closed.
