---
title: "Interface TrimbleMapsMap.OnScaleListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnScaleListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:23.511Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnScaleListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnScaleListener

Interface definition for a callback to be invoked when the map is scaled.

-   **See Also:**
    -   [`TrimbleMapsMap.addOnScaleListener(OnScaleListener)`](../TrimbleMapsMap/index.md#addOnScaleListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnScaleListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onScale](./index.md#onScale\(com.trimblemaps.android.gestures.StandardScaleGestureDetector\))(com.trimblemaps.android.gestures.StandardScaleGestureDetector detector)` |   |
    | `void` | `[onScaleBegin](./index.md#onScaleBegin\(com.trimblemaps.android.gestures.StandardScaleGestureDetector\))(com.trimblemaps.android.gestures.StandardScaleGestureDetector detector)` |   |
    | `void` | `[onScaleEnd](./index.md#onScaleEnd\(com.trimblemaps.android.gestures.StandardScaleGestureDetector\))(com.trimblemaps.android.gestures.StandardScaleGestureDetector detector)` |   |

-   ## Method Details

    -   ### onScaleBegin

        ```
        void onScaleBegin(@NonNull com.trimblemaps.android.gestures.StandardScaleGestureDetector detector)
        ```

    -   ### onScale

        ```
        void onScale(@NonNull com.trimblemaps.android.gestures.StandardScaleGestureDetector detector)
        ```

    -   ### onScaleEnd

        ```
        void onScaleEnd(@NonNull com.trimblemaps.android.gestures.StandardScaleGestureDetector detector)
        ```
