---
title: "Class PolygonOptions"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/PolygonOptions.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:03.435Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class PolygonOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.annotations.PolygonOptions

-   **All Implemented Interfaces:** `android.os.Parcelable`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public final class PolygonOptions extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Builder for composing [`Polygon`](../Polygon/index.md) objects.

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from interface android.os.Parcelable

    `android.os.Parcelable.ClassLoaderCreator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>, android.os.Parcelable.Creator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>`

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final android.os.Parcelable.Creator<[PolygonOptions](./index.md)>` | `[CREATOR](./index.md#CREATOR)` |
    Deprecated.

      |

    ### Fields inherited from interface android.os.Parcelable

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[PolygonOptions](./index.md#%3Cinit%3E\(\))()` |
    Deprecated.

    Defines options for a polygon.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[PolygonOptions](./index.md)` | `[add](./index.md#add\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng point)` |
    Deprecated.

    Adds a vertex to the outline of the polygon being built.

     |
    | `[PolygonOptions](./index.md)` | `[add](./index.md#add\(com.trimblemaps.mapsdk.geometry.LatLng...\))(com.trimblemaps.mapsdk.geometry.LatLng... points)` |

    Deprecated.

    Adds vertices to the outline of the polygon being built.

     |
    | `[PolygonOptions](./index.md)` | `[addAll](./index.md#addAll\(java.lang.Iterable\))([Iterable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Iterable.html "class or interface in java.lang")<com.trimblemaps.mapsdk.geometry.LatLng> points)` |

    Deprecated.

    Adds vertices to the outline of the polygon being built.

     |
    | `[PolygonOptions](./index.md)` | `[addAllHoles](./index.md#addAllHoles\(java.lang.Iterable\))([Iterable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Iterable.html "class or interface in java.lang")<[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>> holes)` |

    Deprecated.

    Adds holes to the outline of the polygon being built.

     |
    | `[PolygonOptions](./index.md)` | `[addHole](./index.md#addHole\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> hole)` |

    Deprecated.

    Adds a hole to the outline of the polygon being built.

     |
    | `[PolygonOptions](./index.md)` | `[addHole](./index.md#addHole\(java.util.List...\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>... holes)` |

    Deprecated.

    Adds holes to the outline of the polygon being built.

     |
    | `[PolygonOptions](./index.md)` | `[alpha](./index.md#alpha\(float\))(float alpha)` |

    Deprecated.

    Set the alpha value of the polyline.

     |
    | `int` | `[describeContents](./index.md#describeContents\(\))()` |

    Deprecated.

    Describe the kinds of special objects contained in this Parcelable's marshalled representation.

     |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |

    Deprecated.

    Compares this [`PolygonOptions`](./index.md) object with another [`PolygonOptions`](./index.md) and determines if their color, alpha, stroke color, and vertices match.

     |
    | `[PolygonOptions](./index.md)` | `[fillColor](./index.md#fillColor\(int\))(int color)` |

    Deprecated.

    Specifies the polygon's fill color, as 32-bit ARGB.

     |
    | `float` | `[getAlpha](./index.md#getAlpha\(\))()` |

    Deprecated.

    Gets the alpha set for this [`PolygonOptions`](./index.md) object.

     |
    | `int` | `[getFillColor](./index.md#getFillColor\(\))()` |

    Deprecated.

    Gets the fill color set for this [`PolygonOptions`](./index.md) object.

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>>` | `[getHoles](./index.md#getHoles\(\))()` |

    Deprecated.

    Gets the holes set for this [`PolygonOptions`](./index.md) object.

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>` | `[getPoints](./index.md#getPoints\(\))()` |

    Deprecated.

    Gets the points set for this [`PolygonOptions`](./index.md) object.

     |
    | `[Polygon](../Polygon/index.md)` | `[getPolygon](./index.md#getPolygon\(\))()` |

    Deprecated.

    Do not use this method.

     |
    | `int` | `[getStrokeColor](./index.md#getStrokeColor\(\))()` |

    Deprecated.

    Gets the stroke color set for this [`PolygonOptions`](./index.md) object.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |

    Deprecated.

    Gives an integer which can be used as the bucket number for storing elements of the set/map.

     |
    | `[PolygonOptions](./index.md)` | `[strokeColor](./index.md#strokeColor\(int\))(int color)` |

    Deprecated.

    Specifies the polygon's stroke color, as 32-bit ARGB.

     |
    | `void` | `[writeToParcel](./index.md#writeToParcel\(android.os.Parcel,int\))(android.os.Parcel out, int flags)` |

    Deprecated.

    Flatten this object in to a Parcel.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### CREATOR

        ```
        public static final android.os.Parcelable.Creator<PolygonOptions> CREATOR
        ```

        Deprecated.

-   ## Constructor Details

    -   ### PolygonOptions

        ```
        public PolygonOptions()
        ```

        Deprecated.

        Defines options for a polygon.

-   ## Method Details

    -   ### describeContents

        ```
        public int describeContents()
        ```

        Deprecated.

        Describe the kinds of special objects contained in this Parcelable's marshalled representation.

        -   **Specified by:** `describeContents` in interface `android.os.Parcelable`
        -   **Returns:** integer 0.

    -   ### writeToParcel

        ```
        public void writeToParcel(android.os.Parcel out, int flags)
        ```

        Deprecated.

        Flatten this object in to a Parcel.

        -   **Specified by:** `writeToParcel` in interface `android.os.Parcelable`
        -   **Parameters:** `out` - The Parcel in which the object should be written.

    -   ### add

        ```
        @NonNull public PolygonOptions add(com.trimblemaps.mapsdk.geometry.LatLng point)
        ```

        Deprecated.

        Adds a vertex to the outline of the polygon being built.

        -   **Parameters:** `point` - `LatLng` point to be added to polygon geometry.
        -   **Returns:** This [`PolygonOptions`](./index.md) object with the given point added to the outline.

    -   ### add

        ```
        @NonNull public PolygonOptions add(com.trimblemaps.mapsdk.geometry.LatLng... points)
        ```

        Deprecated.

        Adds vertices to the outline of the polygon being built.

        -   **Parameters:** `points` - `LatLng` points to be added to polygon geometry.
        -   **Returns:** This [`PolygonOptions`](./index.md) object with the given points added to the outline.

    -   ### addAll

        ```
        @NonNull public PolygonOptions addAll(Iterable<com.trimblemaps.mapsdk.geometry.LatLng> points)
        ```

        Deprecated.

        Adds vertices to the outline of the polygon being built.

        -   **Parameters:** `points` - [`Iterable`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Iterable.html "class or interface in java.lang") list made up of `LatLng` points defining the polygon geometry
        -   **Returns:** This [`PolygonOptions`](./index.md) object with the given points added to the outline.

    -   ### addHole

        ```
        @NonNull public PolygonOptions addHole(List<com.trimblemaps.mapsdk.geometry.LatLng> hole)
        ```

        Deprecated.

        Adds a hole to the outline of the polygon being built.

        -   **Parameters:** `hole` - [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") list made up of `LatLng` points defining the hole
        -   **Returns:** This [`PolygonOptions`](./index.md) object with the given hole added to the outline.

    -   ### addHole

        ```
        @NonNull public PolygonOptions addHole(List<com.trimblemaps.mapsdk.geometry.LatLng>... holes)
        ```

        Deprecated.

        Adds holes to the outline of the polygon being built.

        -   **Parameters:** `holes` - [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") list made up of `LatLng` holes to be added to polygon geometry
        -   **Returns:** This [`PolygonOptions`](./index.md) object with the given holes added to the outline.

    -   ### addAllHoles

        ```
        @NonNull public PolygonOptions addAllHoles(Iterable<List<com.trimblemaps.mapsdk.geometry.LatLng>> holes)
        ```

        Deprecated.

        Adds holes to the outline of the polygon being built.

        -   **Parameters:** `holes` - [`Iterable`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Iterable.html "class or interface in java.lang") list made up of [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") list of `LatLng` holes defining the hole geometry
        -   **Returns:** This [`PolygonOptions`](./index.md) object with the given holes added to the outline.

    -   ### alpha

        ```
        @NonNull public PolygonOptions alpha(float alpha)
        ```

        Deprecated.

        Set the alpha value of the polyline.

        -   **Parameters:** `alpha` - float value between 0 (not visible) and 1.
        -   **Returns:** This [`PolygonOptions`](./index.md) object with the given polygon alpha value.

    -   ### getAlpha

        ```
        public float getAlpha()
        ```

        Deprecated.

        Gets the alpha set for this [`PolygonOptions`](./index.md) object.

        -   **Returns:** float value between 0 and 1 defining the alpha.

    -   ### fillColor

        ```
        @NonNull public PolygonOptions fillColor(int color)
        ```

        Deprecated.

        Specifies the polygon's fill color, as 32-bit ARGB. The default color is black.

        -   **Parameters:** `color` - 32-bit ARGB color.
        -   **Returns:** This [`PolylineOptions`](../PolylineOptions/index.md) object with a new color set.

    -   ### getFillColor

        ```
        public int getFillColor()
        ```

        Deprecated.

        Gets the fill color set for this [`PolygonOptions`](./index.md) object.

        -   **Returns:** The fill color of the polygon in ARGB format.

    -   ### getPolygon

        ```
        public Polygon getPolygon()
        ```

        Deprecated.

        Do not use this method. Used internally by the SDK.

        -   **Returns:** Polygon the Polygon to return

    -   ### strokeColor

        ```
        @NonNull public PolygonOptions strokeColor(int color)
        ```

        Deprecated.

        Specifies the polygon's stroke color, as 32-bit ARGB. The default color is black.

        -   **Parameters:** `color` - 32-bit ARGB color.
        -   **Returns:** This [`PolygonOptions`](./index.md) object with a new stroke color set.

    -   ### getStrokeColor

        ```
        public int getStrokeColor()
        ```

        Deprecated.

        Gets the stroke color set for this [`PolygonOptions`](./index.md) object.

        -   **Returns:** The stroke color of the polygon in ARGB format.

    -   ### getPoints

        ```
        @NonNull public List<com.trimblemaps.mapsdk.geometry.LatLng> getPoints()
        ```

        Deprecated.

        Gets the points set for this [`PolygonOptions`](./index.md) object.

        -   **Returns:** The list made up of `LatLng` points defining the polygon.

    -   ### getHoles

        ```
        @NonNull public List<List<com.trimblemaps.mapsdk.geometry.LatLng>> getHoles()
        ```

        Deprecated.

        Gets the holes set for this [`PolygonOptions`](./index.md) object.

        -   **Returns:** The list made up of [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of `LatLng` points defining the holes.

    -   ### equals

        ```
        public boolean equals(@Nullable Object o)
        ```

        Deprecated.

        Compares this [`PolygonOptions`](./index.md) object with another [`PolygonOptions`](./index.md) and determines if their color, alpha, stroke color, and vertices match.

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Parameters:** `o` - Another [`PolygonOptions`](./index.md) to compare with this object.
        -   **Returns:** True if color, alpha, stroke color, vertices and holes match this [`PolygonOptions`](./index.md) [`PolygonOptions`](./index.md) object. Else, false.

    -   ### hashCode

        ```
        public int hashCode()
        ```

        Deprecated.

        Gives an integer which can be used as the bucket number for storing elements of the set/map. This bucket number is the address of the element inside the set/map. There's no guarantee that this hash value will be consistent between different Java implementations, or even between different execution runs of the same program.

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Returns:** integer value you can use for storing element.
