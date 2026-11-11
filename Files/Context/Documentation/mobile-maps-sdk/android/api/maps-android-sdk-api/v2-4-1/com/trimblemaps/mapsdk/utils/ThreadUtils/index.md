---
title: "Class ThreadUtils"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/ThreadUtils.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:47.463Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class ThreadUtils

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.utils.ThreadUtils

* * *

public class ThreadUtils extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Utility class to verify if execution is running on the main thread.

Verification only runs for debug builds.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[ThreadUtils](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static void` | `[checkThread](./index.md#checkThread\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") origin)` |
    Validates if execution is running on the main thread.

     |
    | `static [ThreadUtils](./index.md)` | `[init](./index.md#init\(android.content.Context\))(android.content.Context context)` |

    Initialises the thread utils, verifies debug state of the consuming app.

     |
    | `static int` | `[waitForEmpty](./index.md#waitForEmpty\(java.lang.Object,java.util.ArrayList,long\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") lock, [ArrayList](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayList.html "class or interface in java.util")<[Runnable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runnable.html "class or interface in java.lang")> eventQueue, long timeoutMillis)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### ThreadUtils

        ```
        public ThreadUtils()
        ```

-   ## Method Details

    -   ### init

        ```
        public static ThreadUtils init(@NonNull android.content.Context context)
        ```

        Initialises the thread utils, verifies debug state of the consuming app.

        -   **Parameters:** `context` - Context hosting the TrimbleMaps Maps SDK for Android
        -   **Returns:** this

    -   ### checkThread

        ```
        public static void checkThread(@NonNull String origin)
        ```

        Validates if execution is running on the main thread.

        -   **Parameters:** `origin` - the origin of the execution

    -   ### waitForEmpty

        ```
        public static int waitForEmpty(Object lock, ArrayList<Runnable> eventQueue, long timeoutMillis)
        ```
