---
title: "Interface MapView.OnDidFailLoadingMapListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnDidFailLoadingMapListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:50.004Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnDidFailLoadingMapListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnDidFailLoadingMapListener

Interface definition for a callback to be invoked when the map is changing.

[`MapView.addOnDidFailLoadingMapListener(OnDidFailLoadingMapListener)`](../MapView/index.md#addOnDidFailLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFailLoadingMapListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onDidFailLoadingMap](./index.md#onDidFailLoadingMap\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") errorMessage)` |
    Called when the map failed to load.

     |

-   ## Method Details

    -   ### onDidFailLoadingMap

        ```
        void onDidFailLoadingMap(String errorMessage)
        ```

        Called when the map failed to load.

        -   **Parameters:** `errorMessage` - The reason why the map failed to load
