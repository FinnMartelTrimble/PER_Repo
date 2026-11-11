---
title: "Interface OnCameraTrackingChangedListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/OnCameraTrackingChangedListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:30.312Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface OnCameraTrackingChangedListener

* * *

public interface OnCameraTrackingChangedListener

Listener that gets invoked when camera tracking state changes.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCameraTrackingChanged](./index.md#onCameraTrackingChanged\(int\))(int currentMode)` |
    Invoked on every [`CameraMode`](../modes/CameraMode/index.md) change.

     |
    | `void` | `[onCameraTrackingDismissed](./index.md#onCameraTrackingDismissed\(\))()` |

    Invoked whenever camera tracking is broken.

     |

-   ## Method Details

    -   ### onCameraTrackingDismissed

        ```
        void onCameraTrackingDismissed()
        ```

        Invoked whenever camera tracking is broken. This callback gets invoked just after [`onCameraTrackingChanged(int)`](./index.md#onCameraTrackingChanged\(int\)), if needed.

    -   ### onCameraTrackingChanged

        ```
        void onCameraTrackingChanged(int currentMode)
        ```

        Invoked on every [`CameraMode`](../modes/CameraMode/index.md) change.

        -   **Parameters:** `currentMode` - current active [`CameraMode`](../modes/CameraMode/index.md).
