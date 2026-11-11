---
title: "Interface TrimbleMapsMap.InfoWindowAdapter"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.InfoWindowAdapter.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:10.789Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.InfoWindowAdapter

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public static interface TrimbleMapsMap.InfoWindowAdapter

Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

Interface definition for a callback to be invoked when an info window will be shown.

-   **See Also:**
    -   [`TrimbleMapsMap.setInfoWindowAdapter(InfoWindowAdapter)`](../TrimbleMapsMap/index.md#setInfoWindowAdapter\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.InfoWindowAdapter\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `android.view.View` | `[getInfoWindow](./index.md#getInfoWindow\(com.trimblemaps.mapsdk.annotations.Marker\))([Marker](../../annotations/Marker/index.md) marker)` |
    Deprecated.

    Called when an info window will be shown as a result of a marker click.

     |

-   ## Method Details

    -   ### getInfoWindow

        ```
        @Nullable android.view.View getInfoWindow(@NonNull Marker marker)
        ```

        Deprecated.

        Called when an info window will be shown as a result of a marker click.

        -   **Parameters:** `marker` - The marker the user clicked on.
        -   **Returns:** View to be shown as a info window. If null is returned the default info window will be shown.
