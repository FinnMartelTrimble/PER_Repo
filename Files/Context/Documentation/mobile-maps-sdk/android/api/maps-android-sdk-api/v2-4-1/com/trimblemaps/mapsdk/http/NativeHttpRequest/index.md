---
title: "Class NativeHttpRequest"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/http/NativeHttpRequest.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:20.455Z"
---
Package [com.trimblemaps.mapsdk.http](../package-summary/index.md)

# Class NativeHttpRequest

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.http.NativeHttpRequest

-   **All Implemented Interfaces:** `[HttpResponder](../HttpResponder/index.md)`

* * *

public class NativeHttpRequest extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements [HttpResponder](../HttpResponder/index.md)

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[cancel](./index.md#cancel\(\))()` |   |
    | `void` | `[handleFailure](./index.md#handleFailure\(int,java.lang.String\))(int type, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") errorMessage)` |
    Invoked when a resource failed to be retrieved.

     |
    | `void` | `[onResponse](./index.md#onResponse\(int,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,byte%5B%5D\))(int responseCode, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") etag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lastModified, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") cacheControl, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") expires, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") retryAfter, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") xRateLimitReset, byte[] body)` |

    Invoked when a resource has finished.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### cancel

        ```
        public void cancel()
        ```

    -   ### onResponse

        ```
        public void onResponse(int responseCode, String etag, String lastModified, String cacheControl, String expires, String retryAfter, String xRateLimitReset, byte[] body)
        ```

        Description copied from interface: `[HttpResponder](../HttpResponder/index.md#onResponse\(int,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,byte%5B%5D\))`

        Invoked when a resource has finished.

        -   **Specified by:** `[onResponse](../HttpResponder/index.md#onResponse\(int,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,byte%5B%5D\))` in interface `[HttpResponder](../HttpResponder/index.md)`
        -   **Parameters:** `responseCode` - http response code

    -   ### handleFailure

        ```
        public void handleFailure(int type, String errorMessage)
        ```

        Description copied from interface: `[HttpResponder](../HttpResponder/index.md#handleFailure\(int,java.lang.String\))`

        Invoked when a resource failed to be retrieved.

        -   **Specified by:** `[handleFailure](../HttpResponder/index.md#handleFailure\(int,java.lang.String\))` in interface `[HttpResponder](../HttpResponder/index.md)`
        -   **Parameters:** `type` - the error type, either one of [`HttpRequest.CONNECTION_ERROR`](../HttpRequest/index.md#CONNECTION_ERROR), [`HttpRequest.TEMPORARY_ERROR`](../HttpRequest/index.md#TEMPORARY_ERROR) or [`HttpRequest.PERMANENT_ERROR`](../HttpRequest/index.md#PERMANENT_ERROR)
