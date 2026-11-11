---
title: "Class LibraryLoaderProviderImpl"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/module/loader/LibraryLoaderProviderImpl.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:44.423Z"
---
Package [com.trimblemaps.mapsdk.module.loader](../package-summary/index.md)

# Class LibraryLoaderProviderImpl

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.module.loader.LibraryLoaderProviderImpl

-   **All Implemented Interfaces:** `[LibraryLoaderProvider](../../../LibraryLoaderProvider/index.md)`

* * *

public class LibraryLoaderProviderImpl extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements [LibraryLoaderProvider](../../../LibraryLoaderProvider/index.md)

Concrete implementation of a native library loader.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[LibraryLoaderProviderImpl](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[LibraryLoader](../../../LibraryLoader/index.md)` | `[getDefaultLibraryLoader](./index.md#getDefaultLibraryLoader\(\))()` |
    Creates and returns a the default Library Loader.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### LibraryLoaderProviderImpl

        ```
        public LibraryLoaderProviderImpl()
        ```

-   ## Method Details

    -   ### getDefaultLibraryLoader

        ```
        public LibraryLoader getDefaultLibraryLoader()
        ```

        Creates and returns a the default Library Loader.

        -   **Specified by:** `[getDefaultLibraryLoader](../../../LibraryLoaderProvider/index.md#getDefaultLibraryLoader\(\))` in interface `[LibraryLoaderProvider](../../../LibraryLoaderProvider/index.md)`
        -   **Returns:** the default library loader
