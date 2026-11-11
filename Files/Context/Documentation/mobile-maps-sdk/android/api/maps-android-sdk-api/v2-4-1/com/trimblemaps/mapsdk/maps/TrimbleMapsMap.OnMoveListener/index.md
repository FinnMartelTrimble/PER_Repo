---
title: "Interface TrimbleMapsMap.OnMoveListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnMoveListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:21.193Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnMoveListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnMoveListener

Interface definition for a callback to be invoked when the map is moved.

-   **See Also:**
    -   [`TrimbleMapsMap.addOnMoveListener(OnMoveListener)`](../TrimbleMapsMap/index.md#addOnMoveListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMoveListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onMove](./index.md#onMove\(com.trimblemaps.android.gestures.MoveGestureDetector\))(com.trimblemaps.android.gestures.MoveGestureDetector detector)` |   |
    | `void` | `[onMoveBegin](./index.md#onMoveBegin\(com.trimblemaps.android.gestures.MoveGestureDetector\))(com.trimblemaps.android.gestures.MoveGestureDetector detector)` |   |
    | `void` | `[onMoveEnd](./index.md#onMoveEnd\(com.trimblemaps.android.gestures.MoveGestureDetector\))(com.trimblemaps.android.gestures.MoveGestureDetector detector)` |   |

-   ## Method Details

    -   ### onMoveBegin

        ```
        void onMoveBegin(@NonNull com.trimblemaps.android.gestures.MoveGestureDetector detector)
        ```

    -   ### onMove

        ```
        void onMove(@NonNull com.trimblemaps.android.gestures.MoveGestureDetector detector)
        ```

    -   ### onMoveEnd

        ```
        void onMoveEnd(@NonNull com.trimblemaps.android.gestures.MoveGestureDetector detector)
        ```
