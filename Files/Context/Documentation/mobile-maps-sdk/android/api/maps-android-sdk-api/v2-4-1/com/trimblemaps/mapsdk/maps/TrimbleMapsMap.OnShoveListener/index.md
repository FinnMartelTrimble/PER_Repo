---
title: "Interface TrimbleMapsMap.OnShoveListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnShoveListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:24.278Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnShoveListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnShoveListener

Interface definition for a callback to be invoked when the map is tilted.

-   **See Also:**
    -   [`TrimbleMapsMap.addOnShoveListener(OnShoveListener)`](../TrimbleMapsMap/index.md#addOnShoveListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnShoveListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onShove](./index.md#onShove\(com.trimblemaps.android.gestures.ShoveGestureDetector\))(com.trimblemaps.android.gestures.ShoveGestureDetector detector)` |   |
    | `void` | `[onShoveBegin](./index.md#onShoveBegin\(com.trimblemaps.android.gestures.ShoveGestureDetector\))(com.trimblemaps.android.gestures.ShoveGestureDetector detector)` |   |
    | `void` | `[onShoveEnd](./index.md#onShoveEnd\(com.trimblemaps.android.gestures.ShoveGestureDetector\))(com.trimblemaps.android.gestures.ShoveGestureDetector detector)` |   |

-   ## Method Details

    -   ### onShoveBegin

        ```
        void onShoveBegin(@NonNull com.trimblemaps.android.gestures.ShoveGestureDetector detector)
        ```

    -   ### onShove

        ```
        void onShove(@NonNull com.trimblemaps.android.gestures.ShoveGestureDetector detector)
        ```

    -   ### onShoveEnd

        ```
        void onShoveEnd(@NonNull com.trimblemaps.android.gestures.ShoveGestureDetector detector)
        ```
