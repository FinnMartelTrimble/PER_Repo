---
title: "Class LibraryLoader"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/LibraryLoader.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:48.548Z"
---
Package [com.trimblemaps.mapsdk](../package-summary/index.md)

# Class LibraryLoader

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.LibraryLoader

* * *

public abstract class LibraryLoader extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Loads the mapbox-gl shared library

By default uses System.loadLibrary use [`setLibraryLoader(LibraryLoader)`](./index.md#setLibraryLoader\(com.trimblemaps.mapsdk.LibraryLoader\)) to provide an alternative library loading hook.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[LibraryLoader](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static void` | `[load](./index.md#load\(\))()` |
    Loads "libtrimblemaps.so" native shared library.

     |
    | `abstract void` | `[load](./index.md#load\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name)` |   |
    | `static void` | `[setLibraryLoader](./index.md#setLibraryLoader\(com.trimblemaps.mapsdk.LibraryLoader\))([LibraryLoader](./index.md) libraryLoader)` |

    Set the library loader that loads the shared library.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### LibraryLoader

        ```
        public LibraryLoader()
        ```

-   ## Method Details

    -   ### setLibraryLoader

        ```
        public static void setLibraryLoader(LibraryLoader libraryLoader)
        ```

        Set the library loader that loads the shared library.

        -   **Parameters:** `libraryLoader` - the library loader

    -   ### load

        ```
        public static void load()
        ```

        Loads "libtrimblemaps.so" native shared library.

        Catches UnsatisfiedLinkErrors and prints a warning to logcat.

    -   ### load

        ```
        public abstract void load(String name)
        ```
