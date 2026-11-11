---
title: "Interface MapView.OnDidFinishLoadingStyleListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnDidFinishLoadingStyleListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:51.477Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnDidFinishLoadingStyleListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnDidFinishLoadingStyleListener

Interface definition for a callback to be invoked when the map has loaded the style.

[`MapView.addOnDidFailLoadingMapListener(OnDidFailLoadingMapListener)`](../MapView/index.md#addOnDidFailLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFailLoadingMapListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onDidFinishLoadingStyle](./index.md#onDidFinishLoadingStyle\(\))()` |
    Called when a style has finished loading.

     |

-   ## Method Details

    -   ### onDidFinishLoadingStyle

        ```
        void onDidFinishLoadingStyle()
        ```

        Called when a style has finished loading.
