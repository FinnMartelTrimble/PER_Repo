---
title: "Interface OnLocationStaleListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/OnLocationStaleListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:33.213Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface OnLocationStaleListener

* * *

public interface OnLocationStaleListener

Listener that can be added as a callback when the last location update is considered stale.

The time from the last location update that determines if a location update is stale or not is provided by [`LocationComponentOptions.staleStateTimeout()`](../LocationComponentOptions/index.md#staleStateTimeout\(\)).

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onStaleStateChange](./index.md#onStaleStateChange\(boolean\))(boolean isStale)` |
    Called when the stale state changes.

     |

-   ## Method Details

    -   ### onStaleStateChange

        ```
        void onStaleStateChange(boolean isStale)
        ```

        Called when the stale state changes.

        -   **Parameters:** `isStale` - true if location is stale, false otherwise
