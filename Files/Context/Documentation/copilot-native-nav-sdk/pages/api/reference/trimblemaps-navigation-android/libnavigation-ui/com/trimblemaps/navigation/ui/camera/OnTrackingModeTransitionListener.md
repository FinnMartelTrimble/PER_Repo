---
title: "OnTrackingModeTransitionListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/OnTrackingModeTransitionListener.html"
fetched_at: "2026-11-03T23:58:33.303Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Interface OnTrackingModeTransitionListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface OnTrackingModeTransitionListener

    ```

    Listener that gets invoked when the navigation camera finishes a transition to a new tracking mode.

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
        | `abstract void` | `[onTransitionFinished](./OnTrackingModeTransitionListener.md#onTransitionFinished\(int\))(int trackingMode)` | Invoked when the camera has finished a transition to a new tracking mode. |
        | `abstract void` | `[onTransitionCancelled](./OnTrackingModeTransitionListener.md#onTransitionCancelled\(int\))(int trackingMode)` | Invoked when the transition to a new tracking mode has been cancelled. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onTransitionFinished

            ```
             abstract void onTransitionFinished(int trackingMode)
            ```

            Invoked when the camera has finished a transition to a new tracking mode.

        -   #### onTransitionCancelled

            ```
             abstract void onTransitionCancelled(int trackingMode)
            ```

            Invoked when the transition to a new tracking mode has been cancelled.
