---
title: "Interface TrimbleMapsMap.OnInfoWindowLongClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnInfoWindowLongClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:18.409Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnInfoWindowLongClickListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnInfoWindowLongClickListener

Interface definition for a callback to be invoked when the user long presses on a marker's info window.

-   **See Also:**
    -   [`TrimbleMapsMap.setOnInfoWindowClickListener(OnInfoWindowClickListener)`](../TrimbleMapsMap/index.md#setOnInfoWindowClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnInfoWindowClickListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onInfoWindowLongClick](./index.md#onInfoWindowLongClick\(com.trimblemaps.mapsdk.annotations.Marker\))([Marker](../../annotations/Marker/index.md) marker)` |
    Called when the user makes a long-press gesture on the marker's info window.

     |

-   ## Method Details

    -   ### onInfoWindowLongClick

        ```
        void onInfoWindowLongClick(@NonNull Marker marker)
        ```

        Called when the user makes a long-press gesture on the marker's info window.

        -   **Parameters:** `marker` - The marker were the info window is attached to
