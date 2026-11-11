---
title: "Class BaseMarkerOptions<U extends Marker,T extends BaseMarkerOptions<U,T>>"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/BaseMarkerOptions.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:43:57.459Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class BaseMarkerOptions<U extends [Marker](../Marker/index.md),T extends BaseMarkerOptions<U,T>>

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.annotations.BaseMarkerOptions<U,T>

-   **Type Parameters:** `U` - Type of the marker to be composed

-   **All Implemented Interfaces:** `android.os.Parcelable`

-   **Direct Known Subclasses:** `[MarkerOptions](../MarkerOptions/index.md)`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public abstract class BaseMarkerOptions<U extends [Marker](../Marker/index.md),T extends BaseMarkerOptions<U,T>> extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Abstract builder class for composing custom Marker objects.

Extending this class requires implementing Parceable interface.

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from interface android.os.Parcelable

    `android.os.Parcelable.ClassLoaderCreator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>, android.os.Parcelable.Creator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>`

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `protected [Icon](../Icon/index.md)` | `[icon](./index.md#icon)` |
    Deprecated.

      |
    | `protected com.trimblemaps.mapsdk.geometry.LatLng` | `[position](./index.md#position)` |

    Deprecated.

      |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[snippet](./index.md#snippet)` |

    Deprecated.

      |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[title](./index.md#title)` |

    Deprecated.

      |

    ### Fields inherited from interface android.os.Parcelable

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[BaseMarkerOptions](./index.md#%3Cinit%3E\(\))()` |
    Deprecated.

      |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `abstract [U](./index.md)` | `[getMarker](./index.md#getMarker\(\))()` |
    Deprecated.

    Get the Marker.

     |
    | `abstract [T](./index.md)` | `[getThis](./index.md#getThis\(\))()` |

    Deprecated.

    Get the instance of the object for which this method was called.

     |
    | `[T](./index.md)` | `[icon](./index.md#icon\(com.trimblemaps.mapsdk.annotations.Icon\))([Icon](../Icon/index.md) icon)` |

    Deprecated.

    Set the icon of the Marker.

     |
    | `[T](./index.md)` | `[position](./index.md#position\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng position)` |

    Deprecated.

    Set the geographical location of the Marker.

     |
    | `[T](./index.md)` | `[setIcon](./index.md#setIcon\(com.trimblemaps.mapsdk.annotations.Icon\))([Icon](../Icon/index.md) icon)` |

    Deprecated.

    Set the icon of the Marker.

     |
    | `[T](./index.md)` | `[setPosition](./index.md#setPosition\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng position)` |

    Deprecated.

    Set the geographical location of the Marker.

     |
    | `[T](./index.md)` | `[setSnippet](./index.md#setSnippet\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") snippet)` |

    Deprecated.

    Set the snippet of the Marker.

     |
    | `[T](./index.md)` | `[setTitle](./index.md#setTitle\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") title)` |

    Deprecated.

    Set the title of the Marker.

     |
    | `[T](./index.md)` | `[snippet](./index.md#snippet\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") snippet)` |

    Deprecated.

    Set the snippet of the Marker.

     |
    | `[T](./index.md)` | `[title](./index.md#title\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") title)` |

    Deprecated.

    Set the title of the Marker.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

    ### Methods inherited from interface android.os.Parcelable

    `describeContents, writeToParcel`

-   ## Field Details

    -   ### position

        ```
        protected com.trimblemaps.mapsdk.geometry.LatLng position
        ```

        Deprecated.

    -   ### snippet

        ```
        protected String snippet
        ```

        Deprecated.

    -   ### title

        ```
        protected String title
        ```

        Deprecated.

    -   ### icon

        ```
        protected Icon icon
        ```

        Deprecated.

-   ## Constructor Details

    -   ### BaseMarkerOptions

        ```
        public BaseMarkerOptions()
        ```

        Deprecated.

-   ## Method Details

    -   ### position

        ```
        public T position(com.trimblemaps.mapsdk.geometry.LatLng position)
        ```

        Deprecated.

        Set the geographical location of the Marker.

        -   **Parameters:** `position` - the location to position the [`Marker`](../Marker/index.md).
        -   **Returns:** the object for which the method was called.

    -   ### snippet

        ```
        public T snippet(String snippet)
        ```

        Deprecated.

        Set the snippet of the Marker.

        -   **Parameters:** `snippet` - the snippet of the [`Marker`](../Marker/index.md).
        -   **Returns:** the object for which the method was called.

    -   ### title

        ```
        public T title(String title)
        ```

        Deprecated.

        Set the title of the Marker.

        -   **Parameters:** `title` - the title of the [`Marker`](../Marker/index.md).
        -   **Returns:** the object for which the method was called.

    -   ### icon

        ```
        public T icon(Icon icon)
        ```

        Deprecated.

        Set the icon of the Marker.

        -   **Parameters:** `icon` - the icon of the [`Marker`](../Marker/index.md).
        -   **Returns:** the object for which the method was called.

    -   ### setIcon

        ```
        public T setIcon(Icon icon)
        ```

        Deprecated.

        Set the icon of the Marker.

        -   **Parameters:** `icon` - the icon of the [`Marker`](../Marker/index.md).
        -   **Returns:** the object for which the method was called.

    -   ### setPosition

        ```
        public T setPosition(com.trimblemaps.mapsdk.geometry.LatLng position)
        ```

        Deprecated.

        Set the geographical location of the Marker.

        -   **Parameters:** `position` - the location to position the [`Marker`](../Marker/index.md).
        -   **Returns:** the object for which the method was called.

    -   ### setSnippet

        ```
        public T setSnippet(String snippet)
        ```

        Deprecated.

        Set the snippet of the Marker.

        -   **Parameters:** `snippet` - the snippet of the [`Marker`](../Marker/index.md).
        -   **Returns:** the object for which the method was called.

    -   ### setTitle

        ```
        public T setTitle(String title)
        ```

        Deprecated.

        Set the title of the Marker.

        -   **Parameters:** `title` - the title of the [`Marker`](../Marker/index.md).
        -   **Returns:** the object for which the method was called.

    -   ### getThis

        ```
        public abstract T getThis()
        ```

        Deprecated.

        Get the instance of the object for which this method was called.

        -   **Returns:** the object for which the this method was called.

    -   ### getMarker

        ```
        public abstract U getMarker()
        ```

        Deprecated.

        Get the Marker.

        -   **Returns:** the Marker created from this builder.
