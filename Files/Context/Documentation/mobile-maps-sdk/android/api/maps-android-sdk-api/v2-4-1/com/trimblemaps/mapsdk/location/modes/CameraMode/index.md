---
title: "Class CameraMode"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/modes/CameraMode.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:21.582Z"
---
Package [com.trimblemaps.mapsdk.location.modes](../package-summary/index.md)

# Class CameraMode

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.modes.CameraMode

* * *

public final class CameraMode extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Contains the variety of camera modes which determine how the camera will track the user location.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static @interface`  | `[CameraMode.Mode](../CameraMode.Mode/index.md)` |
    Determine the camera tracking behavior in the [`LocationComponent`](../../LocationComponent/index.md).

     |

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final int` | `[NONE](./index.md#NONE)` |
    No camera tracking.

     |
    | `static final int` | `[NONE_COMPASS](./index.md#NONE_COMPASS)` |

    Camera does not track location, but does track compass bearing.

     |
    | `static final int` | `[NONE_GPS](./index.md#NONE_GPS)` |

    Camera does not track location, but does track GPS `Location` bearing.

     |
    | `static final int` | `[TRACKING](./index.md#TRACKING)` |

    Camera tracks the user location.

     |
    | `static final int` | `[TRACKING_COMPASS](./index.md#TRACKING_COMPASS)` |

    Camera tracks the user location, with bearing provided by a compass.

     |
    | `static final int` | `[TRACKING_GPS](./index.md#TRACKING_GPS)` |

    Camera tracks the user location, with bearing provided by a normalized `Location.getBearing()`.

     |
    | `static final int` | `[TRACKING_GPS_NORTH](./index.md#TRACKING_GPS_NORTH)` |

    Camera tracks the user location, with bearing always set to north (0).

     |

-   ## Method Summary

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### NONE

        ```
        public static final int NONE
        ```

        No camera tracking.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.CameraMode.NONE)

    -   ### NONE\_COMPASS

        ```
        public static final int NONE_COMPASS
        ```

        Camera does not track location, but does track compass bearing.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.CameraMode.NONE_COMPASS)

    -   ### NONE\_GPS

        ```
        public static final int NONE_GPS
        ```

        Camera does not track location, but does track GPS `Location` bearing.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.CameraMode.NONE_GPS)

    -   ### TRACKING

        ```
        public static final int TRACKING
        ```

        Camera tracks the user location.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.CameraMode.TRACKING)

    -   ### TRACKING\_COMPASS

        ```
        public static final int TRACKING_COMPASS
        ```

        Camera tracks the user location, with bearing provided by a compass.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.CameraMode.TRACKING_COMPASS)

    -   ### TRACKING\_GPS

        ```
        public static final int TRACKING_GPS
        ```

        Camera tracks the user location, with bearing provided by a normalized `Location.getBearing()`.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.CameraMode.TRACKING_GPS)

    -   ### TRACKING\_GPS\_NORTH

        ```
        public static final int TRACKING_GPS_NORTH
        ```

        Camera tracks the user location, with bearing always set to north (0).

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.modes.CameraMode.TRACKING_GPS_NORTH)
