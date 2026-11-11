---
title: "Class PolylineOptions"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/PolylineOptions.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:05.098Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class PolylineOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.annotations.PolylineOptions

-   **All Implemented Interfaces:** `android.os.Parcelable`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public final class PolylineOptions extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Builder for composing [`Polyline`](../Polyline/index.md) objects.

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from interface android.os.Parcelable

    `android.os.Parcelable.ClassLoaderCreator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>, android.os.Parcelable.Creator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>`

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final android.os.Parcelable.Creator<[PolylineOptions](./index.md)>` | `[CREATOR](./index.md#CREATOR)` |
    Deprecated.

      |

    ### Fields inherited from interface android.os.Parcelable

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[PolylineOptions](./index.md#%3Cinit%3E\(\))()` |
    Deprecated.

    Defines options for a polyline.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[PolylineOptions](./index.md)` | `[add](./index.md#add\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng point)` |
    Deprecated.

    Adds a vertex to the end of the polyline being built.

     |
    | `[PolylineOptions](./index.md)` | `[add](./index.md#add\(com.trimblemaps.mapsdk.geometry.LatLng...\))(com.trimblemaps.mapsdk.geometry.LatLng... points)` |

    Deprecated.

    Adds vertices to the end of the polyline being built.

     |
    | `[PolylineOptions](./index.md)` | `[addAll](./index.md#addAll\(java.lang.Iterable\))([Iterable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Iterable.html "class or interface in java.lang")<com.trimblemaps.mapsdk.geometry.LatLng> points)` |

    Deprecated.

    Adds vertices to the end of the polyline being built.

     |
    | `[PolylineOptions](./index.md)` | `[alpha](./index.md#alpha\(float\))(float alpha)` |

    Deprecated.

    Set the alpha value of the polyline.

     |
    | `[PolylineOptions](./index.md)` | `[color](./index.md#color\(int\))(int color)` |

    Deprecated.

    Sets the color of the polyline as a 32-bit ARGB color.

     |
    | `int` | `[describeContents](./index.md#describeContents\(\))()` |

    Deprecated.

    Describe the kinds of special objects contained in this Parcelable's marshalled representation.

     |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |

    Deprecated.

    Compares this [`PolylineOptions`](./index.md) object with another [`PolylineOptions`](./index.md) and determines if their color, alpha, width, and vertices match.

     |
    | `float` | `[getAlpha](./index.md#getAlpha\(\))()` |

    Deprecated.

    Gets the alpha set for this [`PolylineOptions`](./index.md) object.

     |
    | `int` | `[getColor](./index.md#getColor\(\))()` |

    Deprecated.

    Gets the color set for this [`PolylineOptions`](./index.md) object.

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>` | `[getPoints](./index.md#getPoints\(\))()` |

    Deprecated.

    Gets the points set for this [`PolylineOptions`](./index.md) object.

     |
    | `[Polyline](../Polyline/index.md)` | `[getPolyline](./index.md#getPolyline\(\))()` |

    Deprecated.

    Do not use this method.

     |
    | `float` | `[getWidth](./index.md#getWidth\(\))()` |

    Deprecated.

    Gets the width set for this [`PolylineOptions`](./index.md) object.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |

    Deprecated.

    Gives an integer which can be used as the bucket number for storing elements of the set/map.

     |
    | `[PolylineOptions](./index.md)` | `[width](./index.md#width\(float\))(float width)` |

    Deprecated.

    Sets the width of the polyline in screen pixels.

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
        public static final android.os.Parcelable.Creator<PolylineOptions> CREATOR
        ```

        Deprecated.

-   ## Constructor Details

    -   ### PolylineOptions

        ```
        public PolylineOptions()
        ```

        Deprecated.

        Defines options for a polyline.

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
        @NonNull public PolylineOptions add(com.trimblemaps.mapsdk.geometry.LatLng point)
        ```

        Deprecated.

        Adds a vertex to the end of the polyline being built.

        -   **Parameters:** `point` - `LatLng` point to be added to polyline geometry.
        -   **Returns:** This [`PolylineOptions`](./index.md) object with the given point on the end.

    -   ### add

        ```
        @NonNull public PolylineOptions add(com.trimblemaps.mapsdk.geometry.LatLng... points)
        ```

        Deprecated.

        Adds vertices to the end of the polyline being built.

        -   **Parameters:** `points` - `LatLng` points defining the polyline geometry.
        -   **Returns:** This [`PolylineOptions`](./index.md) object with the given point on the end.

    -   ### addAll

        ```
        @NonNull public PolylineOptions addAll(Iterable<com.trimblemaps.mapsdk.geometry.LatLng> points)
        ```

        Deprecated.

        Adds vertices to the end of the polyline being built.

        -   **Parameters:** `points` - [`Iterable`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Iterable.html "class or interface in java.lang") list made up of `LatLng` points defining the polyline geometry
        -   **Returns:** This [`PolylineOptions`](./index.md) object with the given points on the end.

    -   ### alpha

        ```
        @NonNull public PolylineOptions alpha(float alpha)
        ```

        Deprecated.

        Set the alpha value of the polyline.

        -   **Parameters:** `alpha` - float value between 0 (not visible) and 1.
        -   **Returns:** This [`PolylineOptions`](./index.md) object with the given polyline alpha value.

    -   ### getAlpha

        ```
        public float getAlpha()
        ```

        Deprecated.

        Gets the alpha set for this [`PolylineOptions`](./index.md) object.

        -   **Returns:** float value between 0 and 1 defining the alpha.

    -   ### color

        ```
        @NonNull public PolylineOptions color(int color)
        ```

        Deprecated.

        Sets the color of the polyline as a 32-bit ARGB color. The default color is black.

        -   **Parameters:** `color` - 32-bit ARGB color.
        -   **Returns:** This [`PolylineOptions`](./index.md) object with a new color set.

    -   ### getColor

        ```
        public int getColor()
        ```

        Deprecated.

        Gets the color set for this [`PolylineOptions`](./index.md) object.

        -   **Returns:** The color of the polyline in ARGB format.

    -   ### getPolyline

        ```
        public Polyline getPolyline()
        ```

        Deprecated.

        Do not use this method. Used internally by the SDK.

        -   **Returns:** PolyLine The polyline build by this class.

    -   ### getWidth

        ```
        public float getWidth()
        ```

        Deprecated.

        Gets the width set for this [`PolylineOptions`](./index.md) object.

        -   **Returns:** The width of the polyline in screen pixels.

    -   ### width

        ```
        @NonNull public PolylineOptions width(float width)
        ```

        Deprecated.

        Sets the width of the polyline in screen pixels. The default is 10.

        -   **Parameters:** `width` - float value defining width of polyline using unit pixels.
        -   **Returns:** This [`PolylineOptions`](./index.md) object with a new width set.

    -   ### getPoints

        ```
        public List<com.trimblemaps.mapsdk.geometry.LatLng> getPoints()
        ```

        Deprecated.

        Gets the points set for this [`PolylineOptions`](./index.md) object.

        -   **Returns:** a [`List`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util") of `LatLng`s specifying the vertices of the polyline.

    -   ### equals

        ```
        public boolean equals(@Nullable Object o)
        ```

        Deprecated.

        Compares this [`PolylineOptions`](./index.md) object with another [`PolylineOptions`](./index.md) and determines if their color, alpha, width, and vertices match.

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Parameters:** `o` - Another [`PolylineOptions`](./index.md) to compare with this object.
        -   **Returns:** True if color, alpha, width, and vertices match this [`PolylineOptions`](./index.md) object. Else, false.

    -   ### hashCode

        ```
        public int hashCode()
        ```

        Deprecated.

        Gives an integer which can be used as the bucket number for storing elements of the set/map. This bucket number is the address of the element inside the set/map. There's no guarantee that this hash value will be consistent between different Java implementations, or even between different execution runs of the same program.

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Returns:** integer value you can use for storing element.
