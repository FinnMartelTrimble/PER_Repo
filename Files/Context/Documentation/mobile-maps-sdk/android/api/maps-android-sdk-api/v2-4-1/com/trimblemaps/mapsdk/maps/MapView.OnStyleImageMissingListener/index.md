---
title: "Interface MapView.OnStyleImageMissingListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnStyleImageMissingListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:54.169Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnStyleImageMissingListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnStyleImageMissingListener

Interface definition for a callback to be invoked with the id of a missing icon. The icon should be added synchronously with [`Style.addImage(String, Bitmap)`](../Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)) to be rendered on the current zoom level. When loading icons asynchronously, you can load a placeholder image and replace it when you icon has loaded.

[`MapView.addOnStyleImageMissingListener(OnStyleImageMissingListener)`](../MapView/index.md#addOnStyleImageMissingListener\(com.trimblemaps.mapsdk.maps.MapView.OnStyleImageMissingListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onStyleImageMissing](./index.md#onStyleImageMissing\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)` |
    Called when the map is missing an icon.The icon should be added synchronously with [`Style.addImage(String, Bitmap)`](../Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)) to be rendered on the current zoom level.

     |

-   ## Method Details

    -   ### onStyleImageMissing

        ```
        void onStyleImageMissing(@NonNull String id)
        ```

        Called when the map is missing an icon.The icon should be added synchronously with [`Style.addImage(String, Bitmap)`](../Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)) to be rendered on the current zoom level. When loading icons asynchronously, you can load a placeholder image and replace it when you icon has loaded.

        -   **Parameters:** `id` - the id of the icon that is missing
