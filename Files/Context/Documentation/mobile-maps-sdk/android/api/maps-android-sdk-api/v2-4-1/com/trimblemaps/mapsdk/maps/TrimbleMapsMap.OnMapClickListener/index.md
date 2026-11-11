---
title: "Interface TrimbleMapsMap.OnMapClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMapClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:19.323Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnMapClickListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnMapClickListener

Interface definition for a callback to be invoked when the user clicks on the map view.

-   **See Also:**
    -   [`TrimbleMapsMap.addOnMapClickListener(OnMapClickListener)`](../TrimbleMapsMap/index.md#addOnMapClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMapClickListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[onMapClick](./index.md#onMapClick\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng point)` |
    Called when the user clicks on the map view.

     |

-   ## Method Details

    -   ### onMapClick

        ```
        boolean onMapClick(@NonNull com.trimblemaps.mapsdk.geometry.LatLng point)
        ```

        Called when the user clicks on the map view.

        -   **Parameters:** `point` - The projected map coordinate the user clicked on.
        -   **Returns:** True if this click should be consumed and not passed further to other listeners registered afterwards, false otherwise.
