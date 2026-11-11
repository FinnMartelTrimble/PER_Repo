---
title: "Interface OnLocationLongClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/OnLocationLongClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:32.441Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface OnLocationLongClickListener

* * *

public interface OnLocationLongClickListener

The Location Component exposes an API for listening to when the user long clicks on the location layer icon visible on the map. when this event occurs, the [`onLocationComponentLongClick()`](./index.md#onLocationComponentLongClick\(\)) method gets invoked.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onLocationComponentLongClick](./index.md#onLocationComponentLongClick\(\))()` |
    Called whenever user long clicks on the location layer drawn on the map.

     |

-   ## Method Details

    -   ### onLocationComponentLongClick

        ```
        void onLocationComponentLongClick()
        ```

        Called whenever user long clicks on the location layer drawn on the map.
