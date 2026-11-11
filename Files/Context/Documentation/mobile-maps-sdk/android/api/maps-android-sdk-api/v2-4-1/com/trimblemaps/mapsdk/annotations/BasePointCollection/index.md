---
title: "Class BasePointCollection"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/BasePointCollection.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:43:58.816Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class BasePointCollection

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.annotations.Annotation](../Annotation/index.md)

com.trimblemaps.mapsdk.annotations.BasePointCollection

-   **All Implemented Interfaces:** `[Comparable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html "class or interface in java.lang")<[Annotation](../Annotation/index.md)>`

-   **Direct Known Subclasses:** `[Polygon](../Polygon/index.md)`, `[Polyline](../Polyline/index.md)`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public abstract class BasePointCollection extends [Annotation](../Annotation/index.md)

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Multipoint is an abstract annotation for combining geographical locations.

-   ## Field Summary

    ### Fields inherited from class com.trimblemaps.mapsdk.annotations.[Annotation](../Annotation/index.md)

    `[mapView](../Annotation/index.md#mapView), [trimbleMapsMap](../Annotation/index.md#trimbleMapsMap)`

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    | `protected` | `[BasePointCollection](./index.md#%3Cinit%3E\(\))()` |
    Deprecated.

      |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[addPoint](./index.md#addPoint\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng point)` |
    Deprecated.

    Add a point to the polyline.

     |
    | `float` | `[getAlpha](./index.md#getAlpha\(\))()` |

    Deprecated.

    Value between 0 and 1 defining the polyline alpha.

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>` | `[getPoints](./index.md#getPoints\(\))()` |

    Deprecated.

    Returns a copy of the points.

     |
    | `void` | `[setAlpha](./index.md#setAlpha\(float\))(float alpha)` |

    Deprecated.

    Set this [`BasePointCollection`](./index.md)s alpha.

     |
    | `void` | `[setPoints](./index.md#setPoints\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> points)` |

    Deprecated.

    Sets the points of this polyline.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.annotations.[Annotation](../Annotation/index.md)

    `[compareTo](../Annotation/index.md#compareTo\(com.trimblemaps.mapsdk.annotations.Annotation\)), [equals](../Annotation/index.md#equals\(java.lang.Object\)), [getId](../Annotation/index.md#getId\(\)), [getMapView](../Annotation/index.md#getMapView\(\)), [getTrimbleMapsMap](../Annotation/index.md#getTrimbleMapsMap\(\)), [hashCode](../Annotation/index.md#hashCode\(\)), [remove](../Annotation/index.md#remove\(\)), [setId](../Annotation/index.md#setId\(long\)), [setMapView](../Annotation/index.md#setMapView\(com.trimblemaps.mapsdk.maps.MapView\)), [setTrimbleMapsMap](../Annotation/index.md#setTrimbleMapsMap\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### BasePointCollection

        ```
        protected BasePointCollection()
        ```

        Deprecated.

-   ## Method Details

    -   ### getPoints

        ```
        @NonNull public List<com.trimblemaps.mapsdk.geometry.LatLng> getPoints()
        ```

        Deprecated.

        Returns a copy of the points.

        -   **Returns:** A [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of points.

    -   ### setPoints

        ```
        public void setPoints(@NonNull List<com.trimblemaps.mapsdk.geometry.LatLng> points)
        ```

        Deprecated.

        Sets the points of this polyline. This method will take a copy of the points, so further mutations to points will have no effect on this polyline.

        -   **Parameters:** `points` - A [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of `LatLng` points making up the polyline.

    -   ### addPoint

        ```
        public void addPoint(com.trimblemaps.mapsdk.geometry.LatLng point)
        ```

        Deprecated.

        Add a point to the polyline.

        -   **Parameters:** `point` - A `LatLng` point to be added.

    -   ### getAlpha

        ```
        public float getAlpha()
        ```

        Deprecated.

        Value between 0 and 1 defining the polyline alpha.

        -   **Returns:** float value between 0 and 1.

    -   ### setAlpha

        ```
        public void setAlpha(float alpha)
        ```

        Deprecated.

        Set this [`BasePointCollection`](./index.md)s alpha.

        -   **Parameters:** `alpha` - float value between 0 and 1.
