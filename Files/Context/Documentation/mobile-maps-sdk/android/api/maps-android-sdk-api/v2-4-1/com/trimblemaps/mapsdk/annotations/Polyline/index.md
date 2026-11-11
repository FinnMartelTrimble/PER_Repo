---
title: "Class Polyline"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/Polyline.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:03.858Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class Polyline

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.annotations.Annotation](../Annotation/index.md)

[com.trimblemaps.mapsdk.annotations.BasePointCollection](../BasePointCollection/index.md)

com.trimblemaps.mapsdk.annotations.Polyline

-   **All Implemented Interfaces:** `[Comparable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html "class or interface in java.lang")<[Annotation](../Annotation/index.md)>`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public final class Polyline extends [BasePointCollection](../BasePointCollection/index.md)

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Polyline is a geometry feature with an unclosed list of coordinates drawn as a line

-   ## Field Summary

    ### Fields inherited from class com.trimblemaps.mapsdk.annotations.[Annotation](../Annotation/index.md)

    `[mapView](../Annotation/index.md#mapView), [trimbleMapsMap](../Annotation/index.md#trimbleMapsMap)`

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `int` | `[getColor](./index.md#getColor\(\))()` |
    Deprecated.

    Gets the color of this polyline.

     |
    | `float` | `[getWidth](./index.md#getWidth\(\))()` |

    Deprecated.

    Gets the width of this polyline.

     |
    | `void` | `[setColor](./index.md#setColor\(int\))(int color)` |

    Deprecated.

    Sets the color of the polyline.

     |
    | `void` | `[setWidth](./index.md#setWidth\(float\))(float width)` |

    Deprecated.

    Sets the width of the polyline.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.annotations.[BasePointCollection](../BasePointCollection/index.md)

    `[addPoint](../BasePointCollection/index.md#addPoint\(com.trimblemaps.mapsdk.geometry.LatLng\)), [getAlpha](../BasePointCollection/index.md#getAlpha\(\)), [getPoints](../BasePointCollection/index.md#getPoints\(\)), [setAlpha](../BasePointCollection/index.md#setAlpha\(float\)), [setPoints](../BasePointCollection/index.md#setPoints\(java.util.List\))`

    ### Methods inherited from class com.trimblemaps.mapsdk.annotations.[Annotation](../Annotation/index.md)

    `[compareTo](../Annotation/index.md#compareTo\(com.trimblemaps.mapsdk.annotations.Annotation\)), [equals](../Annotation/index.md#equals\(java.lang.Object\)), [getId](../Annotation/index.md#getId\(\)), [getMapView](../Annotation/index.md#getMapView\(\)), [getTrimbleMapsMap](../Annotation/index.md#getTrimbleMapsMap\(\)), [hashCode](../Annotation/index.md#hashCode\(\)), [remove](../Annotation/index.md#remove\(\)), [setId](../Annotation/index.md#setId\(long\)), [setMapView](../Annotation/index.md#setMapView\(com.trimblemaps.mapsdk.maps.MapView\)), [setTrimbleMapsMap](../Annotation/index.md#setTrimbleMapsMap\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getColor

        ```
        public int getColor()
        ```

        Deprecated.

        Gets the color of this polyline.

        -   **Returns:** The color in ARGB format.

    -   ### getWidth

        ```
        public float getWidth()
        ```

        Deprecated.

        Gets the width of this polyline.

        -   **Returns:** The width in screen pixels.

    -   ### setColor

        ```
        public void setColor(int color)
        ```

        Deprecated.

        Sets the color of the polyline.

        -   **Parameters:** `color` - - the color in ARGB format

    -   ### setWidth

        ```
        public void setWidth(float width)
        ```

        Deprecated.

        Sets the width of the polyline.

        -   **Parameters:** `width` - in pixels
