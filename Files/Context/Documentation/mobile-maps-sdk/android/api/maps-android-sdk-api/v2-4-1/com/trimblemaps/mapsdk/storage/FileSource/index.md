---
title: "Class FileSource"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/storage/FileSource.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:53.486Z"
---
Package [com.trimblemaps.mapsdk.storage](../package-summary/index.md)

# Class FileSource

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.storage.FileSource

* * *

public class FileSource extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Holds a central reference to the core's DefaultFileSource for as long as there are active mapviews / offline managers

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static interface`  | `[FileSource.OnlineDataRequestedWhileOfflineCallback](../FileSource.OnlineDataRequestedWhileOfflineCallback/index.md)` |   |
    | `static interface`  | `[FileSource.ResourcesCachePathChangeCallback](../FileSource.ResourcesCachePathChangeCallback/index.md)` |
    This callback receives an asynchronous response containing the new path of the resources cache database.

     |
    | `static interface`  | `[FileSource.ResourceTransformCallback](../FileSource.ResourceTransformCallback/index.md)` |

    This callback allows implementors to transform URLs before they are requested from the internet.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[activate](./index.md#activate\(\))()` |   |
    | `void` | `[deactivate](./index.md#deactivate\(\))()` |   |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getApiBaseUrl](./index.md#getApiBaseUrl\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getApiKey](./index.md#getApiKey\(\))()` |   |
    | `static [FileSource](./index.md)` | `[getInstance](./index.md#getInstance\(android.content.Context\))(android.content.Context context)` |
    Get the single instance of FileSource.

     |
    | `static [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getInternalCachePath](./index.md#getInternalCachePath\(android.content.Context\))(android.content.Context context)` |

    Get internal cache path for a context.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getRegion](./index.md#getRegion\(\))()` |   |
    | `static [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getResourcesCachePath](./index.md#getResourcesCachePath\(android.content.Context\))(android.content.Context context)` |

    Get files directory path for a context.

     |
    | `static void` | `[initializeFileDirsPaths](./index.md#initializeFileDirsPaths\(android.content.Context\))(android.content.Context context)` |

    Initializes file directories paths.

     |
    | `boolean` | `[isActivated](./index.md#isActivated\(\))()` |   |
    | `static boolean` | `[isExternalStorageReadable](./index.md#isExternalStorageReadable\(\))()` |

    Checks if external storage is available to at least read.

     |
    | `void` | `[setApiBaseUrl](./index.md#setApiBaseUrl\(int\))(int environment)` |   |
    | `void` | `[setApiBaseUrl](./index.md#setApiBaseUrl\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") baseUrl)` |   |
    | `void` | `[setApiKey](./index.md#setApiKey\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") apiKey)` |   |
    | `void` | `[setRegion](./index.md#setRegion\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") region)` |   |
    | `static void` | `[setResourcesCachePath](./index.md#setResourcesCachePath\(android.content.Context,java.lang.String,com.trimblemaps.mapsdk.storage.FileSource.ResourcesCachePathChangeCallback\))(android.content.Context context, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") path, [FileSource.ResourcesCachePathChangeCallback](../FileSource.ResourcesCachePathChangeCallback/index.md) callback)` |

    Deprecated.

    Use [`setResourcesCachePath(String, ResourcesCachePathChangeCallback)`](./index.md#setResourcesCachePath\(java.lang.String,com.trimblemaps.mapsdk.storage.FileSource.ResourcesCachePathChangeCallback\))

     |
    | `static void` | `[setResourcesCachePath](./index.md#setResourcesCachePath\(java.lang.String,com.trimblemaps.mapsdk.storage.FileSource.ResourcesCachePathChangeCallback\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") path, [FileSource.ResourcesCachePathChangeCallback](../FileSource.ResourcesCachePathChangeCallback/index.md) callback)` |

    Changes the path of the resources cache database.

     |
    | `void` | `[setResourceTransform](./index.md#setResourceTransform\(com.trimblemaps.mapsdk.storage.FileSource.ResourceTransformCallback\))([FileSource.ResourceTransformCallback](../FileSource.ResourceTransformCallback/index.md) callback)` |

    Sets a callback for transforming URLs requested from the internet

     |
    | `void` | `[setTileServerOptions](./index.md#setTileServerOptions\(com.trimblemaps.mapsdk.util.TileServerOptions\))([TileServerOptions](../../util/TileServerOptions/index.md) tileServerOptions)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getInstance

        ```
        @UiThread public static FileSource getInstance(@NonNull android.content.Context context)
        ```

        Get the single instance of FileSource.

        -   **Parameters:** `context` - the context to derive the cache path from
        -   **Returns:** the single instance of FileSource

    -   ### isExternalStorageReadable

        ```
        public static boolean isExternalStorageReadable()
        ```

        Checks if external storage is available to at least read. In order for this to work, make sure you include <uses-permission android:name="android.permission.READ\_EXTERNAL\_STORAGE" /> (or WRITE\_EXTERNAL\_STORAGE) for API level < 18 in your app Manifest.

        Code from https://developer.android.com/guide/topics/data/data-storage.html#filesExternal

        -   **Returns:** true if external storage is readable

    -   ### initializeFileDirsPaths

        ```
        @UiThread public static void initializeFileDirsPaths(android.content.Context context)
        ```

        Initializes file directories paths.

        -   **Parameters:** `context` - the context to derive paths from

    -   ### getResourcesCachePath

        ```
        @NonNull public static String getResourcesCachePath(@NonNull android.content.Context context)
        ```

        Get files directory path for a context.

        -   **Parameters:** `context` - the context to derive the files directory path from
        -   **Returns:** the files directory path

    -   ### getInternalCachePath

        ```
        public static String getInternalCachePath(@NonNull android.content.Context context)
        ```

        Get internal cache path for a context.

        -   **Parameters:** `context` - the context to derive the internal cache path from
        -   **Returns:** the internal cache path

    -   ### setResourcesCachePath

        ```
        @Deprecated public static void setResourcesCachePath(@NonNull android.content.Context context, @NonNull String path, @NonNull FileSource.ResourcesCachePathChangeCallback callback)
        ```

        Deprecated.

        Use [`setResourcesCachePath(String, ResourcesCachePathChangeCallback)`](./index.md#setResourcesCachePath\(java.lang.String,com.trimblemaps.mapsdk.storage.FileSource.ResourcesCachePathChangeCallback\))

        Changes the path of the resources cache database.

        The callback reference is **strongly kept** throughout the process, so it needs to be wrapped in a weak reference or released on the client side if necessary.

        -   **Parameters:** `context` - the context of the path

    -   ### setResourcesCachePath

        ```
        public static void setResourcesCachePath(@NonNull String path, @NonNull FileSource.ResourcesCachePathChangeCallback callback)
        ```

        Changes the path of the resources cache database.

        The callback reference is **strongly kept** throughout the process, so it needs to be wrapped in a weak reference or released on the client side if necessary.

        -   **Parameters:** `path` - the new database path

    -   ### setApiBaseUrl

        ```
        public void setApiBaseUrl(int environment)
        ```

    -   ### setTileServerOptions

        ```
        public void setTileServerOptions(TileServerOptions tileServerOptions)
        ```

    -   ### isActivated

        ```
        public boolean isActivated()
        ```

    -   ### activate

        ```
        public void activate()
        ```

    -   ### deactivate

        ```
        public void deactivate()
        ```

    -   ### setApiKey

        ```
        public void setApiKey(String apiKey)
        ```

    -   ### getApiKey

        ```
        @NonNull public String getApiKey()
        ```

    -   ### setApiBaseUrl

        ```
        public void setApiBaseUrl(String baseUrl)
        ```

    -   ### getApiBaseUrl

        ```
        @NonNull public String getApiBaseUrl()
        ```

    -   ### setRegion

        ```
        public void setRegion(String region)
        ```

    -   ### getRegion

        ```
        @NonNull public String getRegion()
        ```

    -   ### setResourceTransform

        ```
        public void setResourceTransform(FileSource.ResourceTransformCallback callback)
        ```

        Sets a callback for transforming URLs requested from the internet

        The callback will be executed on the main thread once for every requested URL.

        -   **Parameters:** `callback` - the callback to be invoked or null to reset

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
