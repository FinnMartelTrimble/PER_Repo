---
title: "Interface TrimbleMapsMap.OnCameraMoveStartedListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCameraMoveStartedListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:13.590Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnCameraMoveStartedListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnCameraMoveStartedListener

Interface definition for a callback to be invoked for when the camera motion starts.

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final int` | `[REASON_API_ANIMATION](./index.md#REASON_API_ANIMATION)` |   |
    | `static final int` | `[REASON_API_GESTURE](./index.md#REASON_API_GESTURE)` |   |
    | `static final int` | `[REASON_DEVELOPER_ANIMATION](./index.md#REASON_DEVELOPER_ANIMATION)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCameraMoveStarted](./index.md#onCameraMoveStarted\(int\))(int reason)` |
    Called when the camera starts moving after it has been idle or when the reason for camera motion has changed.

     |

-   ## Field Details

    -   ### REASON\_API\_GESTURE

        ```
        static final int REASON_API_GESTURE
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener.REASON_API_GESTURE)

    -   ### REASON\_DEVELOPER\_ANIMATION

        ```
        static final int REASON_DEVELOPER_ANIMATION
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener.REASON_DEVELOPER_ANIMATION)

    -   ### REASON\_API\_ANIMATION

        ```
        static final int REASON_API_ANIMATION
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener.REASON_API_ANIMATION)

-   ## Method Details

    -   ### onCameraMoveStarted

        ```
        void onCameraMoveStarted(int reason)
        ```

        Called when the camera starts moving after it has been idle or when the reason for camera motion has changed.

        -   **Parameters:** `reason` - the reason for the camera change
