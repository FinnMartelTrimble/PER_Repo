---
title: "Class MapFragmentUtils"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/MapFragmentUtils.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:46.262Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class MapFragmentUtils

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.utils.MapFragmentUtils

* * *

public class MapFragmentUtils extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

MapFragment utility class.

Used to extract duplicate code between [`MapFragment`](../../maps/MapFragment/index.md) and [`SupportMapFragment`](../../maps/SupportMapFragment/index.md).

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[MapFragmentUtils](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static android.os.Bundle` | `[createFragmentArgs](./index.md#createFragmentArgs\(com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions\))([TrimbleMapsMapOptions](../../maps/TrimbleMapsMapOptions/index.md) options)` |
    Convert TrimbleMapsMapOptions to a bundle of fragment arguments.

     |
    | `static [TrimbleMapsMapOptions](../../maps/TrimbleMapsMapOptions/index.md)` | `[resolveArgs](./index.md#resolveArgs\(android.content.Context,android.os.Bundle\))(android.content.Context context, android.os.Bundle args)` |

    Convert a bundle of fragment arguments to TrimbleMapsMapOptions.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### MapFragmentUtils

        ```
        public MapFragmentUtils()
        ```

-   ## Method Details

    -   ### createFragmentArgs

        ```
        @NonNull public static android.os.Bundle createFragmentArgs(TrimbleMapsMapOptions options)
        ```

        Convert TrimbleMapsMapOptions to a bundle of fragment arguments.

        -   **Parameters:** `options` - The TrimbleMapsMapOptions to convert
        -   **Returns:** a bundle of converted fragment arguments

    -   ### resolveArgs

        ```
        @Nullable public static TrimbleMapsMapOptions resolveArgs(@NonNull android.content.Context context, @Nullable android.os.Bundle args)
        ```

        Convert a bundle of fragment arguments to TrimbleMapsMapOptions.

        -   **Parameters:** `context` - The context of the activity hosting the fragment
        -   **Returns:** converted TrimbleMapsMapOptions
