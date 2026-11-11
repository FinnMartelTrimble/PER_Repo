---
title: "Class MapStrictMode"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/MapStrictMode.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:49.635Z"
---
Package [com.trimblemaps.mapsdk](../package-summary/index.md)

# Class MapStrictMode

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.MapStrictMode

* * *

public class MapStrictMode extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Using this class you can enable a strict mode that will throw the [`MapStrictModeException`](../MapStrictModeException/index.md) whenever the map would fail silently otherwise.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[MapStrictMode](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static void` | `[setStrictModeEnabled](./index.md#setStrictModeEnabled\(boolean\))(boolean strictModeEnabled)` |
    Set the strict mode that will throw the [`MapStrictModeException`](../MapStrictModeException/index.md) whenever the map would fail silently otherwise.

     |
    | `static void` | `[strictModeViolation](./index.md#strictModeViolation\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") message)` |

    Internal use.

     |
    | `static void` | `[strictModeViolation](./index.md#strictModeViolation\(java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") message, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable)` |

    Internal use.

     |
    | `static void` | `[strictModeViolation](./index.md#strictModeViolation\(java.lang.Throwable\))([Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable)` |

    Internal use.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### MapStrictMode

        ```
        public MapStrictMode()
        ```

-   ## Method Details

    -   ### setStrictModeEnabled

        ```
        public static void setStrictModeEnabled(boolean strictModeEnabled)
        ```

        Set the strict mode that will throw the [`MapStrictModeException`](../MapStrictModeException/index.md) whenever the map would fail silently otherwise.

        -   **Parameters:** `strictModeEnabled` - true to enable the strict mode, false otherwise

    -   ### strictModeViolation

        ```
        public static void strictModeViolation(String message)
        ```

        Internal use. Called whenever the strict mode violation occurs.

    -   ### strictModeViolation

        ```
        public static void strictModeViolation(String message, Throwable throwable)
        ```

        Internal use. Called whenever the strict mode violation occurs.

    -   ### strictModeViolation

        ```
        public static void strictModeViolation(Throwable throwable)
        ```

        Internal use. Called whenever the strict mode violation occurs.
