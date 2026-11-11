---
title: "Interface MapView.OnCanRemoveUnusedStyleImageListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnCanRemoveUnusedStyleImageListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:48.814Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnCanRemoveUnusedStyleImageListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnCanRemoveUnusedStyleImageListener

Interface definition for a callback to be invoked with an unused image identifier.

[`MapView.addOnCanRemoveUnusedStyleImageListener(OnCanRemoveUnusedStyleImageListener)`](../MapView/index.md#addOnCanRemoveUnusedStyleImageListener\(com.trimblemaps.mapsdk.maps.MapView.OnCanRemoveUnusedStyleImageListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[onCanRemoveUnusedStyleImage](./index.md#onCanRemoveUnusedStyleImage\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)` |
    Called when the map needs to release unused image resources.

     |

-   ## Method Details

    -   ### onCanRemoveUnusedStyleImage

        ```
        boolean onCanRemoveUnusedStyleImage(@NonNull String id)
        ```

        Called when the map needs to release unused image resources.

        -   **Parameters:** `id` - of an image that is not used by the map and can be removed from the style.
        -   **Returns:** true if image can be removed, false otherwise.
