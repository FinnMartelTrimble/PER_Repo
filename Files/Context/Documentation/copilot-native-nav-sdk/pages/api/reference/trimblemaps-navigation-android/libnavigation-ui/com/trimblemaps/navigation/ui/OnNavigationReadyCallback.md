---
title: "OnNavigationReadyCallback 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/OnNavigationReadyCallback.html"
fetched_at: "2026-11-03T23:58:26.324Z"
---

Package [com.trimblemaps.navigation.ui](./package-summary.md)

## Interface OnNavigationReadyCallback

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface OnNavigationReadyCallback

    ```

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
        | `abstract void` | `[onNavigationReady](./OnNavigationReadyCallback.md#onNavigationReady\(boolean\))(boolean isRunning)` | Fired after the navigation is ready. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNavigationReady

            ```
             abstract void onNavigationReady(boolean isRunning)
            ```

            Fired after the navigation is ready.

            **Parameters:**

            `isRunning` - true after [NavigationView](./NavigationView.md) has been initialized once and began navigation, else false.
