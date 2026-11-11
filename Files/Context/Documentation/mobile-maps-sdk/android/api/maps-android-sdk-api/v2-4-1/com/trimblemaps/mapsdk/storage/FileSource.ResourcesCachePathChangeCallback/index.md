---
title: "Interface FileSource.ResourcesCachePathChangeCallback"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/storage/FileSource.ResourcesCachePathChangeCallback.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:54.575Z"
---
Package [com.trimblemaps.mapsdk.storage](../package-summary/index.md)

# Interface FileSource.ResourcesCachePathChangeCallback

-   **Enclosing class:** [FileSource](../FileSource/index.md)

* * *

public static interface FileSource.ResourcesCachePathChangeCallback

This callback receives an asynchronous response containing the new path of the resources cache database.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onError](./index.md#onError\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") message)` |
    Receives an error message if setting the path was not successful

     |
    | `void` | `[onSuccess](./index.md#onSuccess\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") path)` |

    Receives the new database path

     |

-   ## Method Details

    -   ### onSuccess

        ```
        void onSuccess(@NonNull String path)
        ```

        Receives the new database path

        -   **Parameters:** `path` - the path of the current resources cache database

    -   ### onError

        ```
        void onError(@NonNull String message)
        ```

        Receives an error message if setting the path was not successful

        -   **Parameters:** `message` - the error message
