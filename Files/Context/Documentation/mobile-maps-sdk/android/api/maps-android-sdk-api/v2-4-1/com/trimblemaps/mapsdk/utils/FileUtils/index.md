---
title: "Class FileUtils"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/FileUtils.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:42.448Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class FileUtils

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.utils.FileUtils

* * *

public class FileUtils extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static class`  | `[FileUtils.CheckFileReadPermissionTask](../FileUtils.CheckFileReadPermissionTask/index.md)` |
    Task checking whether app's process can read a file.

     |
    | `static class`  | `[FileUtils.CheckFileWritePermissionTask](../FileUtils.CheckFileWritePermissionTask/index.md)` |

    Task checking whether app's process can write to a file.

     |
    | `static interface`  | `[FileUtils.OnCheckFileReadPermissionListener](../FileUtils.OnCheckFileReadPermissionListener/index.md)` |

    Interface definition for a callback invoked when checking file's read permissions.

     |
    | `static interface`  | `[FileUtils.OnCheckFileWritePermissionListener](../FileUtils.OnCheckFileWritePermissionListener/index.md)` |

    Interface definition for a callback invoked when checking file's write permissions.

     |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[FileUtils](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static void` | `[deleteFile](./index.md#deleteFile\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") path)` |
    Deletes a file asynchronously in a separate thread.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### FileUtils

        ```
        public FileUtils()
        ```

-   ## Method Details

    -   ### deleteFile

        ```
        public static void deleteFile(@NonNull String path)
        ```

        Deletes a file asynchronously in a separate thread.

        -   **Parameters:** `path` - the path of the file that should be deleted
