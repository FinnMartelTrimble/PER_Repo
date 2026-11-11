---
title: "Class LocationUpdate"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/LocationUpdate.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:29.068Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class LocationUpdate

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.LocationUpdate

* * *

public class LocationUpdate extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

A class that contains the location update configuration.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static class`  | `[LocationUpdate.Builder](../LocationUpdate.Builder/index.md)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |   |
    | `[Long](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Long.html "class or interface in java.lang")` | `[getAnimationDuration](./index.md#getAnimationDuration\(\))()` |   |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<android.location.Location>` | `[getIntermediatePoints](./index.md#getIntermediatePoints\(\))()` |   |
    | `android.location.Location` | `[getLocation](./index.md#getLocation\(\))()` |   |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[toString](./index.md#toString\(\))()` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getLocation

        ```
        @NonNull public android.location.Location getLocation()
        ```

        -   **Returns:** target location of the transition

    -   ### getIntermediatePoints

        ```
        @NonNull public List<android.location.Location> getIntermediatePoints()
        ```

        -   **Returns:** list of locations that are on the path to the target location for animation interpolation

    -   ### getAnimationDuration

        ```
        @Nullable public Long getAnimationDuration()
        ```

        -   **Returns:** If set, all of the transitions to this update (puck's and possibly camera's if tracking mode is engaged) will have the provided duration. If null, the duration will be calculated internally.

            **[`LocationComponentOptions.Builder.trackingAnimationDurationMultiplier(float)`](../LocationComponentOptions.Builder/index.md#trackingAnimationDurationMultiplier\(float\)) is ignored if this value is provided.**

    -   ### toString

        ```
        public String toString()
        ```

        -   **Overrides:** `[toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### equals

        ```
        public boolean equals(Object o)
        ```

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### hashCode

        ```
        public int hashCode()
        ```

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
