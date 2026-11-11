---
title: "Class HttpRequestUtil"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/module/http/HttpRequestUtil.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:43.191Z"
---
Package [com.trimblemaps.mapsdk.module.http](../package-summary/index.md)

# Class HttpRequestUtil

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.module.http.HttpRequestUtil

* * *

public class HttpRequestUtil extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Utility class for setting OkHttpRequest configurations

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[HttpRequestUtil](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static void` | `[setLogEnabled](./index.md#setLogEnabled\(boolean\))(boolean enabled)` |
    Set the log state of OkHttpRequest.

     |
    | `static void` | `[setOkHttpClient](./index.md#setOkHttpClient\(okhttp3.OkHttpClient\))(okhttp3.OkHttpClient client)` |

    Set the OkHttpClient used for requesting map resources.

     |
    | `static void` | `[setPrintRequestUrlOnFailure](./index.md#setPrintRequestUrlOnFailure\(boolean\))(boolean enabled)` |

    Enable printing of the request url when an error occurred.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### HttpRequestUtil

        ```
        public HttpRequestUtil()
        ```

-   ## Method Details

    -   ### setLogEnabled

        ```
        public static void setLogEnabled(boolean enabled)
        ```

        Set the log state of OkHttpRequest. Default value is true.

        This configuration will outlast the lifecycle of the Map.

        -   **Parameters:** `enabled` - True will enable logging, false will disable

    -   ### setPrintRequestUrlOnFailure

        ```
        public static void setPrintRequestUrlOnFailure(boolean enabled)
        ```

        Enable printing of the request url when an error occurred. Default value is false.

        Requires [`setLogEnabled(boolean)`](./index.md#setLogEnabled\(boolean\)) to be activated.

        This configuration will outlast the lifecycle of the Map.

        -   **Parameters:** `enabled` - True will print urls, false will disable

    -   ### setOkHttpClient

        ```
        public static void setOkHttpClient(@Nullable okhttp3.OkHttpClient client)
        ```

        Set the OkHttpClient used for requesting map resources.

        This configuration survives across mapView instances. Reset the OkHttpClient to the default by passing null as parameter.

        -   **Parameters:** `client` - the OkHttpClient
