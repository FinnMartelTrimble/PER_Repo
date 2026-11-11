---
title: "Interface OnLocationCameraTransitionListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/OnLocationCameraTransitionListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:31.385Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface OnLocationCameraTransitionListener

* * *

public interface OnLocationCameraTransitionListener

Callback for [`CameraMode`](../modes/CameraMode/index.md) transition state.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onLocationCameraTransitionCanceled](./index.md#onLocationCameraTransitionCanceled\(int\))(int cameraMode)` |
    Invoked when the camera mode transition animation has been canceled.

     |
    | `void` | `[onLocationCameraTransitionFinished](./index.md#onLocationCameraTransitionFinished\(int\))(int cameraMode)` |

    Invoked when the camera mode transition animation has been finished.

     |

-   ## Method Details

    -   ### onLocationCameraTransitionFinished

        ```
        void onLocationCameraTransitionFinished(int cameraMode)
        ```

        Invoked when the camera mode transition animation has been finished.

        -   **Parameters:** `cameraMode` - camera mode change that initiated the transition

    -   ### onLocationCameraTransitionCanceled

        ```
        void onLocationCameraTransitionCanceled(int cameraMode)
        ```

        Invoked when the camera mode transition animation has been canceled.

        The camera mode is set regardless of the cancellation of the transition animation.

        -   **Parameters:** `cameraMode` - camera mode change that initiated the transition
