---
title: "Interface TrimbleMapsMap.CancelableCallback"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.CancelableCallback.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:10.093Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.CancelableCallback

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.CancelableCallback

Interface definition for a callback to be invoked when a task is complete or cancelled.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCancel](./index.md#onCancel\(\))()` |
    Invoked when a task is cancelled.

     |
    | `void` | `[onFinish](./index.md#onFinish\(\))()` |

    Invoked when a task is complete.

     |

-   ## Method Details

    -   ### onCancel

        ```
        void onCancel()
        ```

        Invoked when a task is cancelled.

    -   ### onFinish

        ```
        void onFinish()
        ```

        Invoked when a task is complete.
