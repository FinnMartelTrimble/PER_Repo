---
title: "Interface MapView.OnSourceChangedListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnSourceChangedListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:53.519Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnSourceChangedListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnSourceChangedListener

Interface definition for a callback to be invoked when a map source has changed.

[`MapView.addOnDidFailLoadingMapListener(OnDidFailLoadingMapListener)`](../MapView/index.md#addOnDidFailLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFailLoadingMapListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onSourceChangedListener](./index.md#onSourceChangedListener\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)` |
    Called when a map source has changed.

     |

-   ## Method Details

    -   ### onSourceChangedListener

        ```
        void onSourceChangedListener(String id)
        ```

        Called when a map source has changed.

        -   **Parameters:** `id` - the id of the source that has changed
