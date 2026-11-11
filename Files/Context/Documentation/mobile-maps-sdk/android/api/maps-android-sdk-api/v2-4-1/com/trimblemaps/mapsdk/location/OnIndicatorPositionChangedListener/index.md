---
title: "Interface OnIndicatorPositionChangedListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/OnIndicatorPositionChangedListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:31.113Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface OnIndicatorPositionChangedListener

* * *

public interface OnIndicatorPositionChangedListener

Listener that gets invoked when indicator position changes.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onIndicatorPositionChanged](./index.md#onIndicatorPositionChanged\(com.trimblemaps.geojson.Point\))(com.trimblemaps.geojson.Point point)` |
    This method is called on each position change of the location indicator, including each animation frame.

     |

-   ## Method Details

    -   ### onIndicatorPositionChanged

        ```
        void onIndicatorPositionChanged(@NonNull com.trimblemaps.geojson.Point point)
        ```

        This method is called on each position change of the location indicator, including each animation frame.

        -   **Parameters:** `point` - indicator's position
