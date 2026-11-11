---
title: "NavigationCameraUpdate 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/NavigationCameraUpdate.html"
fetched_at: "2026-11-03T23:58:31.720Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Class NavigationCameraUpdate

-   **All Implemented Interfaces:**

    * * *

    ```
    public class NavigationCameraUpdate

    ```

    Used with [update](./NavigationCamera.md#update\(com.trimblemaps.navigation.ui.camera.NavigationCameraUpdate\)).

    This class wraps a Maps SDK CameraUpdate. It adds an option for [CameraUpdateMode](./CameraUpdateMode.md) that determine how the camera update behaves with tracking modes.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationCameraUpdate](#NavigationCameraUpdate\(com.trimblemaps.mapsdk.camera.CameraUpdate\))(CameraUpdate cameraUpdate)` | Creates and instance of this class, taking a CameraUpdate that has already been built. |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `void` | `[setMode](./NavigationCameraUpdate.md#setMode\(com.trimblemaps.navigation.ui.camera.CameraUpdateMode\))([CameraUpdateMode](./CameraUpdateMode.md) mode)` | Updates the [CameraUpdateMode](./CameraUpdateMode.md) that will determine this updates behavior based on the current tracking mode in [NavigationCamera](./NavigationCamera.md). |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationCameraUpdate

            ```
            NavigationCameraUpdate(CameraUpdate cameraUpdate)
            ```

            Creates and instance of this class, taking a CameraUpdate that has already been built.

            **Parameters:**

            `cameraUpdate` - with map camera parameters

    -   ### Method Detail

        -   #### setMode

            ```
             void setMode(CameraUpdateMode mode)
            ```

            Updates the [CameraUpdateMode](./CameraUpdateMode.md) that will determine this updates behavior based on the current tracking mode in [NavigationCamera](./NavigationCamera.md).

            **Parameters:**

            `mode` - either default or override
