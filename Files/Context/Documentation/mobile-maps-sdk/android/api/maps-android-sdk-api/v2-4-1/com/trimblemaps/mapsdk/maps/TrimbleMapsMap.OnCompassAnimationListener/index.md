---
title: "Interface TrimbleMapsMap.OnCompassAnimationListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapsMap.OnCompassAnimationListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:14.017Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface TrimbleMapsMap.OnCompassAnimationListener

-   **Enclosing class:** [TrimbleMapsMap](../TrimbleMapsMap/index.md)

* * *

public static interface TrimbleMapsMap.OnCompassAnimationListener

Interface definition for a callback to be invoked for when the compass is animating.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCompassAnimation](./index.md#onCompassAnimation\(\))()` |
    Called repeatedly as the compass continues to move after clicking on it.

     |
    | `void` | `[onCompassAnimationFinished](./index.md#onCompassAnimationFinished\(\))()` |

    Called when compass animation has ended.

     |

-   ## Method Details

    -   ### onCompassAnimation

        ```
        void onCompassAnimation()
        ```

        Called repeatedly as the compass continues to move after clicking on it.

    -   ### onCompassAnimationFinished

        ```
        void onCompassAnimationFinished()
        ```

        Called when compass animation has ended.
