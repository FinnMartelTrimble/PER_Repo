---
title: "Interface TrimbleMapsMap.OnPolylineClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnPolylineClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:22.383Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnPolylineClickListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public static interface TrimbleMapsMap.OnPolylineClickListener

Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

Interface definition for a callback to be invoked when the user clicks on a polyline.

-   **See Also:**
    -   [`TrimbleMapsMap.setOnPolylineClickListener(OnPolylineClickListener)`](../TrimbleMapsMap/index.md#setOnPolylineClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnPolylineClickListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onPolylineClick](./index.md#onPolylineClick\(com.trimblemaps.mapsdk.annotations.Polyline\))([Polyline](../../annotations/Polyline/index.md) polyline)` |
    Deprecated.

    Called when the user clicks on a polyline.

     |

-   ## Method Details

    -   ### onPolylineClick

        ```
        void onPolylineClick(@NonNull Polyline polyline)
        ```

        Deprecated.

        Called when the user clicks on a polyline.

        -   **Parameters:** `polyline` - The polyline the user clicked on.
