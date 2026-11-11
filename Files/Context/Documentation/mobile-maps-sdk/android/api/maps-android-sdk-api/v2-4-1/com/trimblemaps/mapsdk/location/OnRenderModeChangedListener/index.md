---
title: "Interface OnRenderModeChangedListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/OnRenderModeChangedListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:33.515Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface OnRenderModeChangedListener

* * *

public interface OnRenderModeChangedListener

Listener that gets invoked when layer render mode changes.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onRenderModeChanged](./index.md#onRenderModeChanged\(int\))(int currentMode)` |
    Invoked on every [`RenderMode`](../modes/RenderMode/index.md) change.

     |

-   ## Method Details

    -   ### onRenderModeChanged

        ```
        void onRenderModeChanged(int currentMode)
        ```

        Invoked on every [`RenderMode`](../modes/RenderMode/index.md) change.

        -   **Parameters:** `currentMode` - current active [`RenderMode`](../modes/RenderMode/index.md).
