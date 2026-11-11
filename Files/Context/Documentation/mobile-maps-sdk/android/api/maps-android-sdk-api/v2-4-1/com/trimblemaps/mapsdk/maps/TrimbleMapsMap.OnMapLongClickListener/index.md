---
title: "Interface TrimbleMapsMap.OnMapLongClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMapLongClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:19.947Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnMapLongClickListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnMapLongClickListener

Interface definition for a callback to be invoked when the user long clicks on the map view.

-   **See Also:**
    -   [`TrimbleMapsMap.addOnMapLongClickListener(OnMapLongClickListener)`](../TrimbleMapsMap/index.md#addOnMapLongClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMapLongClickListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[onMapLongClick](./index.md#onMapLongClick\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng point)` |
    Called when the user long clicks on the map view.

     |

-   ## Method Details

    -   ### onMapLongClick

        ```
        boolean onMapLongClick(@NonNull com.trimblemaps.mapsdk.geometry.LatLng point)
        ```

        Called when the user long clicks on the map view.

        -   **Parameters:** `point` - The projected map coordinate the user long clicked on.
        -   **Returns:** True if this click should be consumed and not passed further to other listeners registered afterwards, false otherwise.
