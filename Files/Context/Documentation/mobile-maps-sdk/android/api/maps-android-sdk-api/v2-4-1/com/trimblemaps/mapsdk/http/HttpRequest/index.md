---
title: "Interface HttpRequest"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/http/HttpRequest.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:18.451Z"
---
Package [com.trimblemaps.mapsdk.http](../package-summary/index.md)

# Interface HttpRequest

-   **All Known Implementing Classes:** `[HttpRequestImpl](../../module/http/HttpRequestImpl/index.md)`

* * *

public interface HttpRequest

Interface definition for performing http requests.

This allows to provide alternative implementations for the http interaction of this library.

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final int` | `[CONNECTION_ERROR](./index.md#CONNECTION_ERROR)` |   |
    | `static final int` | `[PERMANENT_ERROR](./index.md#PERMANENT_ERROR)` |   |
    | `static final int` | `[TEMPORARY_ERROR](./index.md#TEMPORARY_ERROR)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[cancelRequest](./index.md#cancelRequest\(\))()` |
    Cancels the request.

     |
    | `void` | `[executeRequest](./index.md#executeRequest\(com.trimblemaps.mapsdk.http.HttpResponder,long,java.lang.String,java.lang.String,java.lang.String,boolean\))([HttpResponder](../HttpResponder/index.md) httpRequest, long nativePtr, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") resourceUrl, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") etag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") modified, boolean offlineUsage)` |

    Executes the request.

     |

-   ## Field Details

    -   ### CONNECTION\_ERROR

        ```
        static final int CONNECTION_ERROR
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.http.HttpRequest.CONNECTION_ERROR)

    -   ### TEMPORARY\_ERROR

        ```
        static final int TEMPORARY_ERROR
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.http.HttpRequest.TEMPORARY_ERROR)

    -   ### PERMANENT\_ERROR

        ```
        static final int PERMANENT_ERROR
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.http.HttpRequest.PERMANENT_ERROR)

-   ## Method Details

    -   ### executeRequest

        ```
        void executeRequest(HttpResponder httpRequest, long nativePtr, String resourceUrl, String etag, String modified, boolean offlineUsage)
        ```

        Executes the request.

        -   **Parameters:** `httpRequest` - callback to be invoked when we receive a response

    -   ### cancelRequest

        ```
        void cancelRequest()
        ```

        Cancels the request.
