---
title: "Class Icon"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/Icon.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:00.078Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class Icon

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.annotations.Icon

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public class Icon extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Icon is the visual representation of a Marker on a MapView.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") object)` |
    Deprecated.

    Compares this icon object with another icon and determines if they match.

     |
    | `android.graphics.Bitmap` | `[getBitmap](./index.md#getBitmap\(\))()` |

    Deprecated.

    Get the bitmap being used for this icon.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getId](./index.md#getId\(\))()` |

    Deprecated.

    String identifier for this icon.

     |
    | `float` | `[getScale](./index.md#getScale\(\))()` |

    Deprecated.

    Get the icon bitmap scale.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |

    Deprecated.

    Gives an integer which can be used as the bucket number for storing elements of the set/map.

     |
    | `byte[]` | `[toBytes](./index.md#toBytes\(\))()` |

    Deprecated.

    Get the icon bitmap bytes.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getId

        ```
        public String getId()
        ```

        Deprecated.

        String identifier for this icon.

        -   **Returns:** String identifier for this icon.

    -   ### getBitmap

        ```
        public android.graphics.Bitmap getBitmap()
        ```

        Deprecated.

        Get the bitmap being used for this icon.

        -   **Returns:** The bitmap being used for the icon.

    -   ### getScale

        ```
        public float getScale()
        ```

        Deprecated.

        Get the icon bitmap scale.

        Requires the bitmap to be set before calling this method.

        -   **Returns:** the scale of the bitmap

    -   ### toBytes

        ```
        @NonNull public byte[] toBytes()
        ```

        Deprecated.

        Get the icon bitmap bytes.

        Requires the bitmap to be set before calling this method.

        -   **Returns:** the bytes of the bitmap

    -   ### equals

        ```
        public boolean equals(@Nullable Object object)
        ```

        Deprecated.

        Compares this icon object with another icon and determines if they match.

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Parameters:** `object` - Another iconi to compare with this object.
        -   **Returns:** True if the icon being passed in matches this icon object. Else, false.

    -   ### hashCode

        ```
        public int hashCode()
        ```

        Deprecated.

        Gives an integer which can be used as the bucket number for storing elements of the set/map. This bucket number is the address of the element inside the set/map. There's no guarantee that this hash value will be consistent between different Java implementations, or even between different execution runs of the same program.

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Returns:** integer value you can use for storing element.
