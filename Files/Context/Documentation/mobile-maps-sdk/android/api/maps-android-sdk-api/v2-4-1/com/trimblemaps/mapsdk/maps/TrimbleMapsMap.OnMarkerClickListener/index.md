---
title: "Interface TrimbleMapsMap.OnMarkerClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMarkerClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:20.621Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnMarkerClickListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public static interface TrimbleMapsMap.OnMarkerClickListener

Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

Interface definition for a callback to be invoked when the user clicks on a marker.

-   **See Also:**
    -   [`TrimbleMapsMap.setOnMarkerClickListener(OnMarkerClickListener)`](../TrimbleMapsMap/index.md#setOnMarkerClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMarkerClickListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[onMarkerClick](./index.md#onMarkerClick\(com.trimblemaps.mapsdk.annotations.Marker\))([Marker](../../annotations/Marker/index.md) marker)` |
    Deprecated.

    Called when the user clicks on a marker.

     |

-   ## Method Details

    -   ### onMarkerClick

        ```
        boolean onMarkerClick(@NonNull Marker marker)
        ```

        Deprecated.

        Called when the user clicks on a marker.

        -   **Parameters:** `marker` - The marker the user clicked on.
        -   **Returns:** If true the listener has consumed the event and the info window will not be shown.
