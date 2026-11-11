---
title: "Class MarkerOptions"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/MarkerOptions.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:02.178Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class MarkerOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.annotations.BaseMarkerOptions](../BaseMarkerOptions/index.md)<[Marker](../Marker/index.md),[MarkerOptions](./index.md)\>

com.trimblemaps.mapsdk.annotations.MarkerOptions

-   **All Implemented Interfaces:** `android.os.Parcelable`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public final class MarkerOptions extends [BaseMarkerOptions](../BaseMarkerOptions/index.md)<[Marker](../Marker/index.md),[MarkerOptions](./index.md)\> implements android.os.Parcelable

Deprecated.

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from interface android.os.Parcelable

    `android.os.Parcelable.ClassLoaderCreator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>, android.os.Parcelable.Creator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>`

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final android.os.Parcelable.Creator<[MarkerOptions](./index.md)>` | `[CREATOR](./index.md#CREATOR)` |
    Deprecated.

      |

    ### Fields inherited from class com.trimblemaps.mapsdk.annotations.[BaseMarkerOptions](../BaseMarkerOptions/index.md)

    `[icon](../BaseMarkerOptions/index.md#icon), [position](../BaseMarkerOptions/index.md#position), [snippet](../BaseMarkerOptions/index.md#snippet), [title](../BaseMarkerOptions/index.md#title)`

    ### Fields inherited from interface android.os.Parcelable

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    |   | `[MarkerOptions](./index.md#%3Cinit%3E\(\))()` |
    Deprecated.

    Defines options for a Marker.

     |
    | `protected` | `[MarkerOptions](./index.md#%3Cinit%3E\(android.os.Parcel\))(android.os.Parcel in)` |

    Deprecated.

      |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `int` | `[describeContents](./index.md#describeContents\(\))()` |
    Deprecated.

    Describe the kinds of special objects contained in this Parcelable's marshalled representation.

     |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |

    Deprecated.

    Compares this [`MarkerOptions`](./index.md) object with another [`MarkerOptions`](./index.md) and determines if their properties match.

     |
    | `[Icon](../Icon/index.md)` | `[getIcon](./index.md#getIcon\(\))()` |

    Deprecated.

    Gets the custom icon set for this [`MarkerOptions`](./index.md) object.

     |
    | `[Marker](../Marker/index.md)` | `[getMarker](./index.md#getMarker\(\))()` |

    Deprecated.

    Do not use this method.

     |
    | `com.trimblemaps.mapsdk.geometry.LatLng` | `[getPosition](./index.md#getPosition\(\))()` |

    Deprecated.

    Returns the position set for this [`MarkerOptions`](./index.md) object.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSnippet](./index.md#getSnippet\(\))()` |

    Deprecated.

    Gets the snippet set for this [`MarkerOptions`](./index.md) object.

     |
    | `[MarkerOptions](./index.md)` | `[getThis](./index.md#getThis\(\))()` |

    Deprecated.

    Get the instance of the object for which this method was called.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getTitle](./index.md#getTitle\(\))()` |

    Deprecated.

    Gets the title set for this [`MarkerOptions`](./index.md) object.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |

    Deprecated.

    Gives an integer which can be used as the bucket number for storing elements of the set/map.

     |
    | `void` | `[writeToParcel](./index.md#writeToParcel\(android.os.Parcel,int\))(android.os.Parcel out, int flags)` |

    Deprecated.

    Flatten this object in to a Parcel.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.annotations.[BaseMarkerOptions](../BaseMarkerOptions/index.md)

    `[icon](../BaseMarkerOptions/index.md#icon\(com.trimblemaps.mapsdk.annotations.Icon\)), [position](../BaseMarkerOptions/index.md#position\(com.trimblemaps.mapsdk.geometry.LatLng\)), [setIcon](../BaseMarkerOptions/index.md#setIcon\(com.trimblemaps.mapsdk.annotations.Icon\)), [setPosition](../BaseMarkerOptions/index.md#setPosition\(com.trimblemaps.mapsdk.geometry.LatLng\)), [setSnippet](../BaseMarkerOptions/index.md#setSnippet\(java.lang.String\)), [setTitle](../BaseMarkerOptions/index.md#setTitle\(java.lang.String\)), [snippet](../BaseMarkerOptions/index.md#snippet\(java.lang.String\)), [title](../BaseMarkerOptions/index.md#title\(java.lang.String\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### CREATOR

        ```
        public static final android.os.Parcelable.Creator<MarkerOptions> CREATOR
        ```

        Deprecated.

-   ## Constructor Details

    -   ### MarkerOptions

        ```
        public MarkerOptions()
        ```

        Deprecated.

        Defines options for a Marker.

    -   ### MarkerOptions

        ```
        protected MarkerOptions(android.os.Parcel in)
        ```

        Deprecated.

-   ## Method Details

    -   ### getThis

        ```
        @NonNull public MarkerOptions getThis()
        ```

        Deprecated.

        Description copied from class: `[BaseMarkerOptions](../BaseMarkerOptions/index.md#getThis\(\))`

        Get the instance of the object for which this method was called.

        -   **Specified by:** `[getThis](../BaseMarkerOptions/index.md#getThis\(\))` in class `[BaseMarkerOptions](../BaseMarkerOptions/index.md)<[Marker](../Marker/index.md),[MarkerOptions](./index.md)>`
        -   **Returns:** the object for which the this method was called.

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

    -   ### getMarker

        ```
        public Marker getMarker()
        ```

        Deprecated.

        Do not use this method. Used internally by the SDK.

        -   **Specified by:** `[getMarker](../BaseMarkerOptions/index.md#getMarker\(\))` in class `[BaseMarkerOptions](../BaseMarkerOptions/index.md)<[Marker](../Marker/index.md),[MarkerOptions](./index.md)>`
        -   **Returns:** Marker The build marker

    -   ### getPosition

        ```
        public com.trimblemaps.mapsdk.geometry.LatLng getPosition()
        ```

        Deprecated.

        Returns the position set for this [`MarkerOptions`](./index.md) object.

        -   **Returns:** A `LatLng` object specifying the marker's current position.

    -   ### getSnippet

        ```
        public String getSnippet()
        ```

        Deprecated.

        Gets the snippet set for this [`MarkerOptions`](./index.md) object.

        -   **Returns:** A string containing the marker's snippet.

    -   ### getTitle

        ```
        public String getTitle()
        ```

        Deprecated.

        Gets the title set for this [`MarkerOptions`](./index.md) object.

        -   **Returns:** A string containing the marker's title.

    -   ### getIcon

        ```
        public Icon getIcon()
        ```

        Deprecated.

        Gets the custom icon set for this [`MarkerOptions`](./index.md) object.

        -   **Returns:** A [`Icon`](../Icon/index.md) object that the marker is using. If the icon wasn't set, default icon will return.

    -   ### equals

        ```
        public boolean equals(@Nullable Object o)
        ```

        Deprecated.

        Compares this [`MarkerOptions`](./index.md) object with another [`MarkerOptions`](./index.md) and determines if their properties match.

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Parameters:** `o` - Another [`MarkerOptions`](./index.md) to compare with this object.
        -   **Returns:** True if marker properties match this [`MarkerOptions`](./index.md) object. Else, false.

    -   ### hashCode

        ```
        public int hashCode()
        ```

        Deprecated.

        Gives an integer which can be used as the bucket number for storing elements of the set/map. This bucket number is the address of the element inside the set/map. There's no guarantee that this hash value will be consistent between different Java implementations, or even between different execution runs of the same program.

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Returns:** integer value you can use for storing element.
