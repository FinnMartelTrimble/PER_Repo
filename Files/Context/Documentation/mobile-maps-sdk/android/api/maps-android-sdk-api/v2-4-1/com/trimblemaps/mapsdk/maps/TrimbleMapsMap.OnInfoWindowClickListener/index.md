---
title: "Interface TrimbleMapsMap.OnInfoWindowClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnInfoWindowClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:16.764Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnInfoWindowClickListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnInfoWindowClickListener

Interface definition for a callback to be invoked when the user clicks on an info window.

-   **See Also:**
    -   [`TrimbleMapsMap.setOnInfoWindowClickListener(OnInfoWindowClickListener)`](../TrimbleMapsMap/index.md#setOnInfoWindowClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnInfoWindowClickListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[onInfoWindowClick](./index.md#onInfoWindowClick\(com.trimblemaps.mapsdk.annotations.Marker\))([Marker](../../annotations/Marker/index.md) marker)` |
    Called when the user clicks on an info window.

     |

-   ## Method Details

    -   ### onInfoWindowClick

        ```
        boolean onInfoWindowClick(@NonNull Marker marker)
        ```

        Called when the user clicks on an info window.

        -   **Parameters:** `marker` - The marker of the info window the user clicked on.
        -   **Returns:** If true the listener has consumed the event and the info window will not be closed.
