---
title: "OnTrackingModeChangedListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/OnTrackingModeChangedListener.html"
fetched_at: "2026-11-03T23:58:32.286Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Interface OnTrackingModeChangedListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface OnTrackingModeChangedListener

    ```

    Use this listener to observe changes in the [NavigationCamera](./NavigationCamera.md) tracking mode.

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

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract void` | `[onTrackingModeChanged](./OnTrackingModeChangedListener.md#onTrackingModeChanged\(int\))(int trackingMode)` | Invoked when [NavigationCamera](./NavigationCamera.md) tracking mode changes. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onTrackingModeChanged

            ```
             abstract void onTrackingModeChanged(int trackingMode)
            ```

            Invoked when [NavigationCamera](./NavigationCamera.md) tracking mode changes.

            **Parameters:**

            `trackingMode` - the current tracking mode
