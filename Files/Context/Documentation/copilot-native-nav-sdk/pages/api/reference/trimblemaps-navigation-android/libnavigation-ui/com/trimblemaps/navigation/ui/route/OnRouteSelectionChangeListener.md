---
title: "OnRouteSelectionChangeListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/OnRouteSelectionChangeListener.html"
fetched_at: "2026-11-03T23:59:07.310Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Interface OnRouteSelectionChangeListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface OnRouteSelectionChangeListener

    ```

    Listener for determining which current route the user has selected as their primary route for navigation.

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
        | `abstract void` | `[onNewPrimaryRouteSelected](./OnRouteSelectionChangeListener.md#onNewPrimaryRouteSelected\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(DirectionsRoute directionsRoute)` | Callback when the user selects a different route. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNewPrimaryRouteSelected

            ```
             abstract void onNewPrimaryRouteSelected(DirectionsRoute directionsRoute)
            ```

            Callback when the user selects a different route.

            **Parameters:**

            `directionsRoute` - the route which the user has currently selected
