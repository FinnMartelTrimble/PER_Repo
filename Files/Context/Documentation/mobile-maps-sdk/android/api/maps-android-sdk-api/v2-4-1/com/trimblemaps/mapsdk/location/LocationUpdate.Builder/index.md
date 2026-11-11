---
title: "Class LocationUpdate.Builder"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/LocationUpdate.Builder.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:30.015Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class LocationUpdate.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.LocationUpdate.Builder

-   **Enclosing class:** [LocationUpdate](../LocationUpdate/index.md)

* * *

public static class LocationUpdate.Builder extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Builder](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[LocationUpdate.Builder](./index.md)` | `[animationDuration](./index.md#animationDuration\(java.lang.Long\))([Long](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Long.html "class or interface in java.lang") animationDuration)` |
    If set, all of the transitions to this update (puck's and possibly camera's if tracking mode is engaged) will have the provided duration.

     |
    | `[LocationUpdate](../LocationUpdate/index.md)` | `[build](./index.md#build\(\))()` |

    Builds a new [`LocationUpdate`](../LocationUpdate/index.md).

     |
    | `[LocationUpdate.Builder](./index.md)` | `[intermediatePoints](./index.md#intermediatePoints\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<android.location.Location> intermediatePoints)` |

    This method can be used to provide the list of locations that are on the path to the target location.

     |
    | `[LocationUpdate.Builder](./index.md)` | `[location](./index.md#location\(android.location.Location\))(android.location.Location location)` |

    Target location.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Builder

        ```
        public Builder()
        ```

-   ## Method Details

    -   ### location

        ```
        public LocationUpdate.Builder location(@Nullable android.location.Location location)
        ```

        Target location.

    -   ### intermediatePoints

        ```
        public LocationUpdate.Builder intermediatePoints(@NonNull List<android.location.Location> intermediatePoints)
        ```

        This method can be used to provide the list of locations that are on the path to the target location. Those intermediate points are used as the animation path. The puck and the camera will be animated between each of the points linearly until reaching the target.

    -   ### animationDuration

        ```
        public LocationUpdate.Builder animationDuration(@Nullable Long animationDuration)
        ```

        If set, all of the transitions to this update (puck's and possibly camera's if tracking mode is engaged) will have the provided duration. If null, the duration will be calculated internally.

        This can also be used to disable transition animation by providing a duration equal to zero.

        **[`LocationComponentOptions.Builder.trackingAnimationDurationMultiplier(float)`](../LocationComponentOptions.Builder/index.md#trackingAnimationDurationMultiplier\(float\)) is ignored if this value is provided.**

    -   ### build

        ```
        public LocationUpdate build()
        ```

        Builds a new [`LocationUpdate`](../LocationUpdate/index.md).
