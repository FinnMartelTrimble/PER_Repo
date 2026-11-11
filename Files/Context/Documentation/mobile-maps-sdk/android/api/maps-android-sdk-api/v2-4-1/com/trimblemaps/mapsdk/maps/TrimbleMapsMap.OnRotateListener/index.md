---
title: "Interface TrimbleMapsMap.OnRotateListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnRotateListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:23.217Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnRotateListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnRotateListener

Interface definition for a callback to be invoked when the map is rotated.

-   **See Also:**
    -   [`TrimbleMapsMap.addOnRotateListener(OnRotateListener)`](../TrimbleMapsMap/index.md#addOnRotateListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnRotateListener\))

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onRotate](./index.md#onRotate\(com.trimblemaps.android.gestures.RotateGestureDetector\))(com.trimblemaps.android.gestures.RotateGestureDetector detector)` |   |
    | `void` | `[onRotateBegin](./index.md#onRotateBegin\(com.trimblemaps.android.gestures.RotateGestureDetector\))(com.trimblemaps.android.gestures.RotateGestureDetector detector)` |   |
    | `void` | `[onRotateEnd](./index.md#onRotateEnd\(com.trimblemaps.android.gestures.RotateGestureDetector\))(com.trimblemaps.android.gestures.RotateGestureDetector detector)` |   |

-   ## Method Details

    -   ### onRotateBegin

        ```
        void onRotateBegin(@NonNull com.trimblemaps.android.gestures.RotateGestureDetector detector)
        ```

    -   ### onRotate

        ```
        void onRotate(@NonNull com.trimblemaps.android.gestures.RotateGestureDetector detector)
        ```

    -   ### onRotateEnd

        ```
        void onRotateEnd(@NonNull com.trimblemaps.android.gestures.RotateGestureDetector detector)
        ```
