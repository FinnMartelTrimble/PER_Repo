---
title: "Interface FileSource.ResourceTransformCallback"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/storage/FileSource.ResourceTransformCallback.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:55.121Z"
---
Package [com.trimblemaps.mapsdk.storage](../package-summary/index.md)

# Interface FileSource.ResourceTransformCallback

-   **Enclosing class:** [FileSource](../FileSource/index.md)

* * *

public static interface FileSource.ResourceTransformCallback

This callback allows implementors to transform URLs before they are requested from the internet. This can be used add or remove custom parameters, or reroute certain requests to other servers or endpoints.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[onURL](./index.md#onURL\(int,java.lang.String\))(int kind, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") url)` |
    Called whenever a URL needs to be transformed.

     |

-   ## Method Details

    -   ### onURL

        ```
        String onURL(int kind, String url)
        ```

        Called whenever a URL needs to be transformed.

        -   **Parameters:** `kind` - the kind of URL to be transformed.
        -   **Returns:** a URL that will now be downloaded.
