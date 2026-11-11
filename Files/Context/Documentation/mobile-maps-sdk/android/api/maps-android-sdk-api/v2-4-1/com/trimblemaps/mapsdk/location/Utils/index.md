---
title: "Class Utils"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/Utils.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:35.345Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class Utils

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.Utils

* * *

public final class Utils extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static float` | `[normalize](./index.md#normalize\(float\))(float angle)` |
    Normalizes an angle to be in the \[0, 360\] range.

     |
    | `static float` | `[shortestRotation](./index.md#shortestRotation\(float,float\))(float heading, float previousHeading)` |

    Util for finding the shortest path from the current rotated degree to the new degree.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### shortestRotation

        ```
        public static float shortestRotation(float heading, float previousHeading)
        ```

        Util for finding the shortest path from the current rotated degree to the new degree.

        -   **Parameters:** `heading` - the new position of the rotation
        -   **Returns:** the shortest degree of rotation possible

    -   ### normalize

        ```
        public static float normalize(float angle)
        ```

        Normalizes an angle to be in the \[0, 360\] range.

        -   **Parameters:** `angle` - the provided angle
        -   **Returns:** the normalized angle
