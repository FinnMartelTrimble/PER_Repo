---
title: "Class Annotation"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/Annotation.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:43:57.181Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class Annotation

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.annotations.Annotation

-   **All Implemented Interfaces:** `[Comparable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html "class or interface in java.lang")<[Annotation](./index.md)>`

-   **Direct Known Subclasses:** `[BasePointCollection](../BasePointCollection/index.md)`, `[Marker](../Marker/index.md)`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public abstract class Annotation extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements [Comparable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html "class or interface in java.lang")<[Annotation](./index.md)\>

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Annotation is an overlay on top of a Map.

Known subclasses are [`Polygon`](../Polygon/index.md), [`Polyline`](../Polyline/index.md) and [`Marker`](../Marker/index.md).

This class manages attachment to a map and identification, but does not require content to be placed at a geographical point.

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `protected [MapView](../../maps/MapView/index.md)` | `[mapView](./index.md#mapView)` |
    Deprecated.

      |
    | `protected [TrimbleMapsMap](../../maps/TrimbleMapsMap/index.md)` | `[trimbleMapsMap](./index.md#trimbleMapsMap)` |

    Deprecated.

      |

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    | `protected` | `[Annotation](./index.md#%3Cinit%3E\(\))()` |
    Deprecated.

      |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `int` | `[compareTo](./index.md#compareTo\(com.trimblemaps.mapsdk.annotations.Annotation\))([Annotation](./index.md) annotation)` |
    Deprecated.

    Compares this Annotation object with another Annotation.

     |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") object)` |

    Deprecated.

    Checks if this Annotation object is equal to another Annotation.

     |
    | `long` | `[getId](./index.md#getId\(\))()` |

    Deprecated.

    Gets the annotation's unique ID.

     |
    | `protected [MapView](../../maps/MapView/index.md)` | `[getMapView](./index.md#getMapView\(\))()` |

    Deprecated.

    Gets the hosting map view.

     |
    | `protected [TrimbleMapsMap](../../maps/TrimbleMapsMap/index.md)` | `[getTrimbleMapsMap](./index.md#getTrimbleMapsMap\(\))()` |

    Deprecated.

    Gets the hosting TrimbleMapsMap.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |

    Deprecated.

    Gives an integer which can be used as the bucket number for storing elements of the set/map.

     |
    | `void` | `[remove](./index.md#remove\(\))()` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |
    | `void` | `[setId](./index.md#setId\(long\))(long id)` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |
    | `void` | `[setMapView](./index.md#setMapView\(com.trimblemaps.mapsdk.maps.MapView\))([MapView](../../maps/MapView/index.md) mapView)` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |
    | `void` | `[setTrimbleMapsMap](./index.md#setTrimbleMapsMap\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))([TrimbleMapsMap](../../maps/TrimbleMapsMap/index.md) trimbleMapsMap)` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### trimbleMapsMap

        ```
        protected TrimbleMapsMap trimbleMapsMap
        ```

        Deprecated.

    -   ### mapView

        ```
        protected MapView mapView
        ```

        Deprecated.

-   ## Constructor Details

    -   ### Annotation

        ```
        protected Annotation()
        ```

        Deprecated.

-   ## Method Details

    -   ### getId

        ```
        public long getId()
        ```

        Deprecated.

        Gets the annotation's unique ID.

        This ID is unique for a MapView instance and is suitable for associating your own extra data with.

        -   **Returns:** the assigned id.

    -   ### remove

        ```
        public void remove()
        ```

        Deprecated.

        Do not use this method, used internally by the SDK.

    -   ### setId

        ```
        public void setId(long id)
        ```

        Deprecated.

        Do not use this method, used internally by the SDK.

        -   **Parameters:** `id` - the assigned id

    -   ### setTrimbleMapsMap

        ```
        public void setTrimbleMapsMap(TrimbleMapsMap trimbleMapsMap)
        ```

        Deprecated.

        Do not use this method, used internally by the SDK.

        -   **Parameters:** `trimbleMapsMap` - the hosting TrimbleMapsMap

    -   ### getTrimbleMapsMap

        ```
        protected TrimbleMapsMap getTrimbleMapsMap()
        ```

        Deprecated.

        Gets the hosting TrimbleMapsMap.

        -   **Returns:** the TrimbleMapsMap

    -   ### setMapView

        ```
        public void setMapView(MapView mapView)
        ```

        Deprecated.

        Do not use this method, used internally by the SDK.

        -   **Parameters:** `mapView` - the hosting map view

    -   ### getMapView

        ```
        protected MapView getMapView()
        ```

        Deprecated.

        Gets the hosting map view.

        -   **Returns:** The MapView

    -   ### compareTo

        ```
        public int compareTo(@NonNull Annotation annotation)
        ```

        Deprecated.

        Compares this Annotation object with another Annotation.

        -   **Specified by:** `[compareTo](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html#compareTo\(T\) "class or interface in java.lang")` in interface `[Comparable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html "class or interface in java.lang")<[Annotation](./index.md)>`
        -   **Parameters:** `annotation` - Another Annotation to compare with this object.
        -   **Returns:** returns 0 if id's match, 1 if id is lower, -1 if id is higher of another Annotation

    -   ### equals

        ```
        public boolean equals(@Nullable Object object)
        ```

        Deprecated.

        Checks if this Annotation object is equal to another Annotation.

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Parameters:** `object` - Another Annotation to check equality with this object.
        -   **Returns:** returns true both id's match else returns false.

    -   ### hashCode

        ```
        public int hashCode()
        ```

        Deprecated.

        Gives an integer which can be used as the bucket number for storing elements of the set/map. This bucket number is the address of the element inside the set/map. There's no guarantee that this hash value will be consistent between different Java implementations, or even between different execution runs of the same program.

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Returns:** integer value you can use for storing element.
