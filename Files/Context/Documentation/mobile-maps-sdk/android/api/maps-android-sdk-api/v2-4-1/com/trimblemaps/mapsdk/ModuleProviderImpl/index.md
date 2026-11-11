---
title: "Class ModuleProviderImpl"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/ModuleProviderImpl.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:51.223Z"
---
Package [com.trimblemaps.mapsdk](../package-summary/index.md)

# Class ModuleProviderImpl

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.ModuleProviderImpl

-   **All Implemented Interfaces:** `[ModuleProvider](../ModuleProvider/index.md)`

* * *

public class ModuleProviderImpl extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements [ModuleProvider](../ModuleProvider/index.md)

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[ModuleProviderImpl](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[HttpRequest](../http/HttpRequest/index.md)` | `[createHttpRequest](./index.md#createHttpRequest\(\))()` |
    Create a new concrete implementation of HttpRequest.

     |
    | `[LibraryLoaderProvider](../LibraryLoaderProvider/index.md)` | `[createLibraryLoaderProvider](./index.md#createLibraryLoaderProvider\(\))()` |

    Get the concrete implementation of LibraryLoaderProvider

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### ModuleProviderImpl

        ```
        public ModuleProviderImpl()
        ```

-   ## Method Details

    -   ### createHttpRequest

        ```
        @NonNull public HttpRequest createHttpRequest()
        ```

        Description copied from interface: `[ModuleProvider](../ModuleProvider/index.md#createHttpRequest\(\))`

        Create a new concrete implementation of HttpRequest.

        -   **Specified by:** `[createHttpRequest](../ModuleProvider/index.md#createHttpRequest\(\))` in interface `[ModuleProvider](../ModuleProvider/index.md)`
        -   **Returns:** a new instance of an HttpRequest

    -   ### createLibraryLoaderProvider

        ```
        @NonNull public LibraryLoaderProvider createLibraryLoaderProvider()
        ```

        Description copied from interface: `[ModuleProvider](../ModuleProvider/index.md#createLibraryLoaderProvider\(\))`

        Get the concrete implementation of LibraryLoaderProvider

        -   **Specified by:** `[createLibraryLoaderProvider](../ModuleProvider/index.md#createLibraryLoaderProvider\(\))` in interface `[ModuleProvider](../ModuleProvider/index.md)`
        -   **Returns:** a new instance of LibraryLoaderProvider
