---
title: "Interface FileUtils.OnCheckFileReadPermissionListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/FileUtils.OnCheckFileReadPermissionListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:44.498Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Interface FileUtils.OnCheckFileReadPermissionListener

-   **Enclosing class:** [FileUtils](../FileUtils/index.md)

* * *

public static interface FileUtils.OnCheckFileReadPermissionListener

Interface definition for a callback invoked when checking file's read permissions.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onError](./index.md#onError\(\))()` |
    Invoked when app's process doesn't have a permission to read a file or an error occurs.

     |
    | `void` | `[onReadPermissionGranted](./index.md#onReadPermissionGranted\(\))()` |

    Invoked when app's process has a permission to read a file.

     |

-   ## Method Details

    -   ### onReadPermissionGranted

        ```
        void onReadPermissionGranted()
        ```

        Invoked when app's process has a permission to read a file.

    -   ### onError

        ```
        void onError()
        ```

        Invoked when app's process doesn't have a permission to read a file or an error occurs.
