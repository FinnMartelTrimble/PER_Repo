---
title: "Interface MapView.OnCameraDidChangeListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnCameraDidChangeListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:47.161Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnCameraDidChangeListener

-   **All Known Implementing Classes:** `[Transform](../Transform/index.md)`

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnCameraDidChangeListener

Interface definition for a callback to be invoked when the map region did change.

[`MapView.addOnCameraDidChangeListener(OnCameraDidChangeListener)`](../MapView/index.md#addOnCameraDidChangeListener\(com.trimblemaps.mapsdk.maps.MapView.OnCameraDidChangeListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCameraDidChange](./index.md#onCameraDidChange\(boolean\))(boolean animated)` |
    Called when the camera did change.

     |

-   ## Method Details

    -   ### onCameraDidChange

        ```
        void onCameraDidChange(boolean animated)
        ```

        Called when the camera did change.
