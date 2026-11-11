---
title: "Interface MapRendererScheduler"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/renderer/MapRendererScheduler.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:38.770Z"
---
Package [com.trimblemaps.mapsdk.maps.renderer](../package-summary/index.md)

# Interface MapRendererScheduler

-   **All Known Implementing Classes:** `[GLSurfaceMapRenderer](../glsurfaceview/GLSurfaceMapRenderer/index.md)`, `[GLSurfaceViewMapRenderer](../glsurfaceview/GLSurfaceViewMapRenderer/index.md)`, `[MapRenderer](../MapRenderer/index.md)`, `[TextureViewMapRenderer](../textureview/TextureViewMapRenderer/index.md)`

* * *

public interface MapRendererScheduler

Can be used to schedule work on the map renderer thread or request a render.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[queueEvent](./index.md#queueEvent\(java.lang.Runnable\))([Runnable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runnable.html "class or interface in java.lang") runnable)` |   |
    | `void` | `[requestRender](./index.md#requestRender\(\))()` |   |
    | `void` | `[waitForEmpty](./index.md#waitForEmpty\(\))()` |   |
    | `long` | `[waitForEmpty](./index.md#waitForEmpty\(long\))(long timeoutMillis)` |   |

-   ## Method Details

    -   ### requestRender

        ```
        void requestRender()
        ```

    -   ### queueEvent

        ```
        void queueEvent(Runnable runnable)
        ```

    -   ### waitForEmpty

        ```
        void waitForEmpty()
        ```

    -   ### waitForEmpty

        ```
        long waitForEmpty(long timeoutMillis)
        ```
