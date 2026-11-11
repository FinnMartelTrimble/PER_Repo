---
title: "Class Polygon"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/Polygon.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:02.550Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class Polygon

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.annotations.Annotation](../Annotation/index.md)

[com.trimblemaps.mapsdk.annotations.BasePointCollection](../BasePointCollection/index.md)

com.trimblemaps.mapsdk.annotations.Polygon

-   **All Implemented Interfaces:** `[Comparable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html "class or interface in java.lang")<[Annotation](../Annotation/index.md)>`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public final class Polygon extends [BasePointCollection](../BasePointCollection/index.md)

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Polygon is a geometry annotation that's a closed loop of coordinates.

-   ## Field Summary

    ### Fields inherited from class com.trimblemaps.mapsdk.annotations.[Annotation](../Annotation/index.md)

    `[mapView](../Annotation/index.md#mapView), [trimbleMapsMap](../Annotation/index.md#trimbleMapsMap)`

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `int` | `[getFillColor](./index.md#getFillColor\(\))()` |
    Deprecated.

    Get the color of the fill region of the polygon.

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>>` | `[getHoles](./index.md#getHoles\(\))()` |

    Deprecated.

    Returns a copy of the holes.

     |
    | `int` | `[getStrokeColor](./index.md#getStrokeColor\(\))()` |

    Deprecated.

    Get the color of the stroke of the polygon.

     |
    | `void` | `[setFillColor](./index.md#setFillColor\(int\))(int color)` |

    Deprecated.

    Sets the color of the fill region of the polygon.

     |
    | `void` | `[setHoles](./index.md#setHoles\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<? extends [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>> holes)` |

    Deprecated.

    Sets the holes of this polygon.

     |
    | `void` | `[setStrokeColor](./index.md#setStrokeColor\(int\))(int color)` |

    Deprecated.

    Sets the color of the stroke of the polygon.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.annotations.[BasePointCollection](../BasePointCollection/index.md)

    `[addPoint](../BasePointCollection/index.md#addPoint\(com.trimblemaps.mapsdk.geometry.LatLng\)), [getAlpha](../BasePointCollection/index.md#getAlpha\(\)), [getPoints](../BasePointCollection/index.md#getPoints\(\)), [setAlpha](../BasePointCollection/index.md#setAlpha\(float\)), [setPoints](../BasePointCollection/index.md#setPoints\(java.util.List\))`

    ### Methods inherited from class com.trimblemaps.mapsdk.annotations.[Annotation](../Annotation/index.md)

    `[compareTo](../Annotation/index.md#compareTo\(com.trimblemaps.mapsdk.annotations.Annotation\)), [equals](../Annotation/index.md#equals\(java.lang.Object\)), [getId](../Annotation/index.md#getId\(\)), [getMapView](../Annotation/index.md#getMapView\(\)), [getTrimbleMapsMap](../Annotation/index.md#getTrimbleMapsMap\(\)), [hashCode](../Annotation/index.md#hashCode\(\)), [remove](../Annotation/index.md#remove\(\)), [setId](../Annotation/index.md#setId\(long\)), [setMapView](../Annotation/index.md#setMapView\(com.trimblemaps.mapsdk.maps.MapView\)), [setTrimbleMapsMap](../Annotation/index.md#setTrimbleMapsMap\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getFillColor

        ```
        public int getFillColor()
        ```

        Deprecated.

        Get the color of the fill region of the polygon.

        -   **Returns:** The color of the fill.

    -   ### getStrokeColor

        ```
        public int getStrokeColor()
        ```

        Deprecated.

        Get the color of the stroke of the polygon.

        -   **Returns:** The color of the stroke.

    -   ### getHoles

        ```
        @NonNull public List<List<com.trimblemaps.mapsdk.geometry.LatLng>> getHoles()
        ```

        Deprecated.

        Returns a copy of the holes.

        -   **Returns:** A [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of `LatLng` points making up the holes.

    -   ### setFillColor

        ```
        public void setFillColor(int color)
        ```

        Deprecated.

        Sets the color of the fill region of the polygon.

        -   **Parameters:** `color` - The color in ARGB format.

    -   ### setStrokeColor

        ```
        public void setStrokeColor(int color)
        ```

        Deprecated.

        Sets the color of the stroke of the polygon.

        -   **Parameters:** `color` - The color in ARGB format.

    -   ### setHoles

        ```
        public void setHoles(@NonNull List<? extends List<com.trimblemaps.mapsdk.geometry.LatLng>> holes)
        ```

        Deprecated.

        Sets the holes of this polygon. This method will take a copy of the holes, so further mutations to holes will have no effect on this polygon.

        -   **Parameters:** `holes` - A [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of `LatLng` points making up the holes.
