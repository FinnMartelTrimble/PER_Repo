---
title: "Class DefaultStyle"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/util/DefaultStyle.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:37.211Z"
---
Package [com.trimblemaps.mapsdk.util](../package-summary/index.md)

# Class DefaultStyle

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.util.DefaultStyle

-   **All Implemented Interfaces:** `android.os.Parcelable`

* * *

public class DefaultStyle extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

Default style definition

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from interface android.os.Parcelable

    `android.os.Parcelable.ClassLoaderCreator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>, android.os.Parcelable.Creator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>`

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final android.os.Parcelable.Creator<[DefaultStyle](./index.md)>` | `[CREATOR](./index.md#CREATOR)` |
    Inner class responsible for recreating Parcels into objects.

     |

    ### Fields inherited from interface android.os.Parcelable

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    | `protected` | `[DefaultStyle](./index.md#%3Cinit%3E\(android.os.Parcel\))(android.os.Parcel in)` |
    Constructs a new default style tuple given a parcel.

     |
    |   | `[DefaultStyle](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String,int\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") url, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, int version)` |

    Construct a new Default style definition

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `int` | `[describeContents](./index.md#describeContents\(\))()` |
    Describe the kinds of special objects contained in this Parcelable instance's marshaled representation.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getName](./index.md#getName\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getUrl](./index.md#getUrl\(\))()` |   |
    | `int` | `[getVersion](./index.md#getVersion\(\))()` |   |
    | `void` | `[setName](./index.md#setName\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name)` |   |
    | `void` | `[setUrl](./index.md#setUrl\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") url)` |   |
    | `void` | `[setVersion](./index.md#setVersion\(int\))(int version)` |   |
    | `void` | `[writeToParcel](./index.md#writeToParcel\(android.os.Parcel,int\))(android.os.Parcel out, int flags)` |

    Flatten this object in to a Parcel.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### CREATOR

        ```
        public static final android.os.Parcelable.Creator<DefaultStyle> CREATOR
        ```

        Inner class responsible for recreating Parcels into objects.

-   ## Constructor Details

    -   ### DefaultStyle

        ```
        public DefaultStyle(String url, String name, int version)
        ```

        Construct a new Default style definition

        -   **Parameters:** `url` - canonical style url

    -   ### DefaultStyle

        ```
        protected DefaultStyle(android.os.Parcel in)
        ```

        Constructs a new default style tuple given a parcel.

        -   **Parameters:** `in` - the parcel containing the tile server options values

-   ## Method Details

    -   ### setUrl

        ```
        public void setUrl(String url)
        ```

    -   ### getUrl

        ```
        public String getUrl()
        ```

    -   ### setName

        ```
        public void setName(String name)
        ```

    -   ### getName

        ```
        public String getName()
        ```

    -   ### setVersion

        ```
        public void setVersion(int version)
        ```

    -   ### getVersion

        ```
        public int getVersion()
        ```

    -   ### describeContents

        ```
        public int describeContents()
        ```

        Describe the kinds of special objects contained in this Parcelable instance's marshaled representation.

        -   **Specified by:** `describeContents` in interface `android.os.Parcelable`
        -   **Returns:** a bitmask indicating the set of special object types marshaled by this Parcelable object instance.

    -   ### writeToParcel

        ```
        public void writeToParcel(@NonNull android.os.Parcel out, int flags)
        ```

        Flatten this object in to a Parcel.

        -   **Specified by:** `writeToParcel` in interface `android.os.Parcelable`
        -   **Parameters:** `out` - The Parcel in which the object should be written.
