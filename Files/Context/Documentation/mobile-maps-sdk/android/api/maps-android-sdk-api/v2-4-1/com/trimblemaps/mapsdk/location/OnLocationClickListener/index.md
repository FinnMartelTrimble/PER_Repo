---
title: "Interface OnLocationClickListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/OnLocationClickListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:32.155Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface OnLocationClickListener

* * *

public interface OnLocationClickListener

The Location Component exposes an API for listening to when the user clicks on the location layer icon visible on the map. When this event occurs, the [`onLocationComponentClick()`](./index.md#onLocationComponentClick\(\)) method gets invoked.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onLocationComponentClick](./index.md#onLocationComponentClick\(\))()` |
    Called whenever user clicks on the location layer drawn on the map.

     |

-   ## Method Details

    -   ### onLocationComponentClick

        ```
        void onLocationComponentClick()
        ```

        Called whenever user clicks on the location layer drawn on the map.
