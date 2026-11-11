---
title: "NavigationListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/listeners/NavigationListener.html"
fetched_at: "2026-11-03T23:59:03.209Z"
---

Package [com.trimblemaps.navigation.ui.listeners](./package-summary.md)

## Interface NavigationListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface NavigationListener

    ```

    A listener that can be implemented and added to [NavigationViewOptions](../NavigationViewOptions.md) to hook into navigation related events occurring in [NavigationView](../NavigationView.md).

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
        | `abstract void` | `[onCancelNavigation](./NavigationListener.md#onCancelNavigation\(\))()` | Will be triggered when the user clicks on the cancel "X" icon while navigating. |
        | `abstract void` | `[onNavigationFinished](./NavigationListener.md#onNavigationFinished\(\))()` | Will be triggered when TrimbleMapsNavigation has finished and the service is completely shut down. |
        | `abstract void` | `[onNavigationRunning](./NavigationListener.md#onNavigationRunning\(\))()` | Will be triggered when TrimbleMapsNavigation has been initialized and the user is navigating the given route. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onCancelNavigation

            ```
             abstract void onCancelNavigation()
            ```

            Will be triggered when the user clicks on the cancel "X" icon while navigating.

        -   #### onNavigationFinished

            ```
             abstract void onNavigationFinished()
            ```

            Will be triggered when TrimbleMapsNavigation has finished and the service is completely shut down.

        -   #### onNavigationRunning

            ```
             abstract void onNavigationRunning()
            ```

            Will be triggered when TrimbleMapsNavigation has been initialized and the user is navigating the given route.
