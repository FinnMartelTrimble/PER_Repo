---
title: "Class Position"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/light/Position.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:32.277Z"
---
Package [com.trimblemaps.mapsdk.style.light](../package-summary/index.md)

# Class Position

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.light.Position

* * *

public class Position extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Position of the light source relative to lit (extruded) geometries.

The position is constructed out of a radial coordinate, an azimuthal angle and a polar angle. where the radial coordinate indicates the distance from the center of the base of an object to its light, the azimuthal angle indicates the position of the light relative to 0° (0° when [`Property.ANCHOR`](../../layers/Property.ANCHOR/index.md) is set to viewport corresponds to the top of the viewport, or 0° when [`Property.ANCHOR`](../../layers/Property.ANCHOR/index.md) is set to map corresponds to due north, and degrees proceed clockwise), and polar indicates the height of the light (from 0°, directly above, to 180°, directly below).

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Position](./index.md#%3Cinit%3E\(float,float,float\))(float radialCoordinate, float azimuthalAngle, float polarAngle)` |
    Creates a Position from a radial coordinate, an azimuthal angle and a polar angle.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |   |
    | `static [Position](./index.md)` | `[fromPosition](./index.md#fromPosition\(float,float,float\))(float radialCoordinate, float azimuthalAngle, float polarAngle)` |
    Returns a Position from a radial coordinate, an azimuthal angle and a polar angle

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[toString](./index.md#toString\(\))()` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Position

        ```
        public Position(float radialCoordinate, float azimuthalAngle, float polarAngle)
        ```

        Creates a Position from a radial coordinate, an azimuthal angle and a polar angle.

        -   **Parameters:** `radialCoordinate` - the distance from the center of the base of an object to its light

-   ## Method Details

    -   ### fromPosition

        ```
        public static Position fromPosition(float radialCoordinate, float azimuthalAngle, float polarAngle)
        ```

        Returns a Position from a radial coordinate, an azimuthal angle and a polar angle

        -   **Parameters:** `radialCoordinate` - the radial coordinate
        -   **Returns:** the created Position object

    -   ### equals

        ```
        public boolean equals(@Nullable Object o)
        ```

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### hashCode

        ```
        public int hashCode()
        ```

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### toString

        ```
        @NonNull public String toString()
        ```

        -   **Overrides:** `[toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
