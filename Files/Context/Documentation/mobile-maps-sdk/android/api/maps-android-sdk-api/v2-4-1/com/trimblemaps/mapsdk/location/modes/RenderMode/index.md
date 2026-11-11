---
title: "Class RenderMode"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/modes/RenderMode.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:23.011Z"
---
Package [com.trimblemaps.mapsdk.location.modes](../package-summary/index.md)

# Class RenderMode

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.modes.RenderMode

* * *

public final class RenderMode extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Contains the variety of ways the user location can be rendered on the map.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static @interface`  | `[RenderMode.Mode](../RenderMode.Mode/index.md)` |
    One of these constants should be used with [`LocationComponent.setRenderMode(int)`](../../LocationComponent/index.md#setRenderMode\(int\)).

     |

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final int` | `[COMPASS](./index.md#COMPASS)` |
    Tracking the user location with bearing considered from a [`CompassEngine`](../../CompassEngine/index.md).

     |
    | `static final int` | `[GPS](./index.md#GPS)` |

    Tracking the user location with bearing considered from `Location`.

     |
    | `static final int` | `[NORMAL](./index.md#NORMAL)` |

    Basic tracking is enabled, bearing ignored.

     |

-   ## Method Summary

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### NORMAL

        ```
        public static final int NORMAL
        ```

        Basic tracking is enabled, bearing ignored.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.RenderMode.NORMAL)

    -   ### COMPASS

        ```
        public static final int COMPASS
        ```

        Tracking the user location with bearing considered from a [`CompassEngine`](../../CompassEngine/index.md).

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.RenderMode.COMPASS)

    -   ### GPS

        ```
        public static final int GPS
        ```

        Tracking the user location with bearing considered from `Location`.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.RenderMode.GPS)
