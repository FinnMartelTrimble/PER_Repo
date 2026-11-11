---
title: "Class HttpRequestImpl"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/module/http/HttpRequestImpl.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:42.694Z"
---
Package [com.trimblemaps.mapsdk.module.http](../package-summary/index.md)

# Class HttpRequestImpl

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.module.http.HttpRequestImpl

-   **All Implemented Interfaces:** `[HttpRequest](../../../http/HttpRequest/index.md)`

* * *

public class HttpRequestImpl extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements [HttpRequest](../../../http/HttpRequest/index.md)

-   ## Field Summary

    ### Fields inherited from interface com.trimblemaps.mapsdk.http.[HttpRequest](../../../http/HttpRequest/index.md)

    `[CONNECTION_ERROR](../../../http/HttpRequest/index.md#CONNECTION_ERROR), [PERMANENT_ERROR](../../../http/HttpRequest/index.md#PERMANENT_ERROR), [TEMPORARY_ERROR](../../../http/HttpRequest/index.md#TEMPORARY_ERROR)`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[HttpRequestImpl](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[cancelRequest](./index.md#cancelRequest\(\))()` |
    Cancels the request.

     |
    | `static void` | `[enableLog](./index.md#enableLog\(boolean\))(boolean enabled)` |   |
    | `static void` | `[enablePrintRequestUrlOnFailure](./index.md#enablePrintRequestUrlOnFailure\(boolean\))(boolean enabled)` |   |
    | `void` | `[executeRequest](./index.md#executeRequest\(com.trimblemaps.mapsdk.http.HttpResponder,long,java.lang.String,java.lang.String,java.lang.String,boolean\))([HttpResponder](../../../http/HttpResponder/index.md) httpRequest, long nativePtr, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") resourceUrl, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") etag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") modified, boolean offlineUsage)` |

    Executes the request.

     |
    | `static void` | `[setOkHttpClient](./index.md#setOkHttpClient\(okhttp3.OkHttpClient\))(okhttp3.OkHttpClient okHttpClient)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### HttpRequestImpl

        ```
        public HttpRequestImpl()
        ```

-   ## Method Details

    -   ### executeRequest

        ```
        public void executeRequest(HttpResponder httpRequest, long nativePtr, @NonNull String resourceUrl, @NonNull String etag, @NonNull String modified, boolean offlineUsage)
        ```

        Description copied from interface: `[HttpRequest](../../../http/HttpRequest/index.md#executeRequest\(com.trimblemaps.mapsdk.http.HttpResponder,long,java.lang.String,java.lang.String,java.lang.String,boolean\))`

        Executes the request.

        -   **Specified by:** `[executeRequest](../../../http/HttpRequest/index.md#executeRequest\(com.trimblemaps.mapsdk.http.HttpResponder,long,java.lang.String,java.lang.String,java.lang.String,boolean\))` in interface `[HttpRequest](../../../http/HttpRequest/index.md)`
        -   **Parameters:** `httpRequest` - callback to be invoked when we receive a response

    -   ### cancelRequest

        ```
        public void cancelRequest()
        ```

        Description copied from interface: `[HttpRequest](../../../http/HttpRequest/index.md#cancelRequest\(\))`

        Cancels the request.

        -   **Specified by:** `[cancelRequest](../../../http/HttpRequest/index.md#cancelRequest\(\))` in interface `[HttpRequest](../../../http/HttpRequest/index.md)`

    -   ### enablePrintRequestUrlOnFailure

        ```
        public static void enablePrintRequestUrlOnFailure(boolean enabled)
        ```

    -   ### enableLog

        ```
        public static void enableLog(boolean enabled)
        ```

    -   ### setOkHttpClient

        ```
        public static void setOkHttpClient(@Nullable okhttp3.OkHttpClient okHttpClient)
        ```
