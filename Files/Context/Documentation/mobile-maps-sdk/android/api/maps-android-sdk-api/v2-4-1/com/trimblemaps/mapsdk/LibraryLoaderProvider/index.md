---
title: "Interface LibraryLoaderProvider"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/LibraryLoaderProvider.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:49.043Z"
---
Package [com.trimblemaps.mapsdk](../package-summary/index.md)

# Interface LibraryLoaderProvider

-   **All Known Implementing Classes:** `[LibraryLoaderProviderImpl](../module/loader/LibraryLoaderProviderImpl/index.md)`

* * *

public interface LibraryLoaderProvider

Injects the default library loader.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[LibraryLoader](../LibraryLoader/index.md)` | `[getDefaultLibraryLoader](./index.md#getDefaultLibraryLoader\(\))()` |
    Creates and returns a the default Library Loader.

     |

-   ## Method Details

    -   ### getDefaultLibraryLoader

        ```
        LibraryLoader getDefaultLibraryLoader()
        ```

        Creates and returns a the default Library Loader.

        -   **Returns:** the default library loader
