---
title: "Interface HttpResponder"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/http/HttpResponder.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:19.615Z"
---
Package [com.trimblemaps.mapsdk.http](../package-summary/index.md)

# Interface HttpResponder

-   **All Known Implementing Classes:** `[NativeHttpRequest](../NativeHttpRequest/index.md)`

* * *

public interface HttpResponder

Interface definition for a callback to be invoked when either a response was returned for a requested resource or when an error occurred when requesting the resource.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[handleFailure](./index.md#handleFailure\(int,java.lang.String\))(int type, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") errorMessage)` |
    Invoked when a resource failed to be retrieved.

     |
    | `void` | `[onResponse](./index.md#onResponse\(int,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,byte%5B%5D\))(int responseCode, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") eTag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lastModified, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") cacheControl, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") expires, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") retryAfter, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") xRateLimitReset, byte[] body)` |

    Invoked when a resource has finished.

     |

-   ## Method Details

    -   ### onResponse

        ```
        void onResponse(int responseCode, String eTag, String lastModified, String cacheControl, String expires, String retryAfter, String xRateLimitReset, byte[] body)
        ```

        Invoked when a resource has finished.

        -   **Parameters:** `responseCode` - http response code

    -   ### handleFailure

        ```
        void handleFailure(int type, String errorMessage)
        ```

        Invoked when a resource failed to be retrieved.

        -   **Parameters:** `type` - the error type, either one of [`HttpRequest.CONNECTION_ERROR`](../HttpRequest/index.md#CONNECTION_ERROR), [`HttpRequest.TEMPORARY_ERROR`](../HttpRequest/index.md#TEMPORARY_ERROR) or [`HttpRequest.PERMANENT_ERROR`](../HttpRequest/index.md#PERMANENT_ERROR)
