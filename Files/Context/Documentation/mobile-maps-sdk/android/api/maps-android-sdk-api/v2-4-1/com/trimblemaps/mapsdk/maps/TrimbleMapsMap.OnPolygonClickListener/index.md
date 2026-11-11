---
title: "Interface TrimbleMapsMap.OnPolygonClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnPolygonClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:22.096Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnPolygonClickListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public static interface TrimbleMapsMap.OnPolygonClickListener

Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

Interface definition for a callback to be invoked when the user clicks on a polygon.

-   **See Also:**
    -   [`TrimbleMapsMap.setOnPolygonClickListener(OnPolygonClickListener)`](../TrimbleMapsMap/index.md#setOnPolygonClickListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnPolygonClickListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onPolygonClick](./index.md#onPolygonClick\(com.trimblemaps.mapsdk.annotations.Polygon\))([Polygon](../../annotations/Polygon/index.md) polygon)` |
    Deprecated.

    Called when the user clicks on a polygon.

     |

-   ## Method Details

    -   ### onPolygonClick

        ```
        void onPolygonClick(@NonNull Polygon polygon)
        ```

        Deprecated.

        Called when the user clicks on a polygon.

        -   **Parameters:** `polygon` - The polygon the user clicked on.
