---
title: "Class Compare"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/Compare.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:42.055Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class Compare

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.utils.Compare

* * *

public class Compare extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Comparisons from std sdk, which aren't available in API level 15 and below

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Compare](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static int` | `[compare](./index.md#compare\(boolean,boolean\))(boolean x, boolean y)` |   |
    | `static int` | `[compare](./index.md#compare\(int,int\))(int x, int y)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Compare

        ```
        public Compare()
        ```

-   ## Method Details

    -   ### compare

        ```
        public static int compare(int x, int y)
        ```

        -   **Parameters:** `x` - left side
        -   **Returns:** std compare value
        -   **See Also:**
            -   [`Integer.compare(int, int)`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html#compare\(int,int\) "class or interface in java.lang")

    -   ### compare

        ```
        public static int compare(boolean x, boolean y)
        ```

        -   **Parameters:** `x` - left side
        -   **Returns:** std compare value
        -   **See Also:**
            -   [`Boolean.compare(boolean, boolean)`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html#compare\(boolean,boolean\) "class or interface in java.lang")
