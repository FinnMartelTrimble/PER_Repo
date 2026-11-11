---
title: "Interface ModuleProvider"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/ModuleProvider.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:50.746Z"
---
Package [com.trimblemaps.mapsdk](../package-summary/index.md)

# Interface ModuleProvider

-   **All Known Implementing Classes:** `[ModuleProviderImpl](../ModuleProviderImpl/index.md)`

* * *

public interface ModuleProvider

Injects concrete instances of configurable abstractions

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[HttpRequest](../http/HttpRequest/index.md)` | `[createHttpRequest](./index.md#createHttpRequest\(\))()` |
    Create a new concrete implementation of HttpRequest.

     |
    | `[LibraryLoaderProvider](../LibraryLoaderProvider/index.md)` | `[createLibraryLoaderProvider](./index.md#createLibraryLoaderProvider\(\))()` |

    Get the concrete implementation of LibraryLoaderProvider

     |

-   ## Method Details

    -   ### createHttpRequest

        ```
        @NonNull HttpRequest createHttpRequest()
        ```

        Create a new concrete implementation of HttpRequest.

        -   **Returns:** a new instance of an HttpRequest

    -   ### createLibraryLoaderProvider

        ```
        @NonNull LibraryLoaderProvider createLibraryLoaderProvider()
        ```

        Get the concrete implementation of LibraryLoaderProvider

        -   **Returns:** a new instance of LibraryLoaderProvider
