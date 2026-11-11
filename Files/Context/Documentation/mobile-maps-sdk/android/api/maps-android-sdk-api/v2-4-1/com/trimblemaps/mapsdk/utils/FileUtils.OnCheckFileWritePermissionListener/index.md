---
title: "Interface FileUtils.OnCheckFileWritePermissionListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/FileUtils.OnCheckFileWritePermissionListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:44.822Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Interface FileUtils.OnCheckFileWritePermissionListener

-   **Enclosing class:** [FileUtils](../FileUtils/index.md)

* * *

public static interface FileUtils.OnCheckFileWritePermissionListener

Interface definition for a callback invoked when checking file's write permissions.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onError](./index.md#onError\(\))()` |
    Invoked when app's process doesn't have a permission to write to a file or an error occurs.

     |
    | `void` | `[onWritePermissionGranted](./index.md#onWritePermissionGranted\(\))()` |

    Invoked when app's process has a permission to write to a file.

     |

-   ## Method Details

    -   ### onWritePermissionGranted

        ```
        void onWritePermissionGranted()
        ```

        Invoked when app's process has a permission to write to a file.

    -   ### onError

        ```
        void onError()
        ```

        Invoked when app's process doesn't have a permission to write to a file or an error occurs.
