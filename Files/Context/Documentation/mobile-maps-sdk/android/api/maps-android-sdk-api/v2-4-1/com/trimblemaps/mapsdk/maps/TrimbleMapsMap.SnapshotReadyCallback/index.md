---
title: "Interface TrimbleMapsMap.SnapshotReadyCallback"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.SnapshotReadyCallback.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:24.634Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.SnapshotReadyCallback

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.SnapshotReadyCallback

Interface definition for a callback to be invoked when the snapshot has been taken.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onSnapshotReady](./index.md#onSnapshotReady\(android.graphics.Bitmap\))(android.graphics.Bitmap snapshot)` |
    Invoked when the snapshot has been taken.

     |

-   ## Method Details

    -   ### onSnapshotReady

        ```
        void onSnapshotReady(@NonNull android.graphics.Bitmap snapshot)
        ```

        Invoked when the snapshot has been taken.

        -   **Parameters:** `snapshot` - the snapshot bitmap
