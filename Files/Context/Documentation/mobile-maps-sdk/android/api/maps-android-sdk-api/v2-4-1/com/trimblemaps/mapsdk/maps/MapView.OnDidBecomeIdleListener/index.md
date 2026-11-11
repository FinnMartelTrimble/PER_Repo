---
title: "Interface MapView.OnDidBecomeIdleListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapView.OnDidBecomeIdleListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:49.459Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapView.OnDidBecomeIdleListener

-   **Enclosing class:** [MapView](../MapView/index.md)

* * *

public static interface MapView.OnDidBecomeIdleListener

Interface definition for a callback to be invoked when the map has entered the idle state.

Calling [`TrimbleMapsMap.snapshot(TrimbleMapsMap.SnapshotReadyCallback)`](../TrimbleMapsMap/index.md#snapshot\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.SnapshotReadyCallback\)) from this callback will result in recursive execution. Use [`MapView.OnDidFinishRenderingFrameListener`](../MapView.OnDidFinishRenderingFrameListener/index.md) instead.

[`MapView.addOnDidBecomeIdleListener(OnDidBecomeIdleListener)`](../MapView/index.md#addOnDidBecomeIdleListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidBecomeIdleListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onDidBecomeIdle](./index.md#onDidBecomeIdle\(\))()` |
    Called when the map has entered the idle state.

     |

-   ## Method Details

    -   ### onDidBecomeIdle

        ```
        void onDidBecomeIdle()
        ```

        Called when the map has entered the idle state.
