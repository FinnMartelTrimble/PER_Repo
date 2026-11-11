---
title: "RouteAlertsObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/RouteAlertsObserver.html"
fetched_at: "2026-11-03T23:54:34.894Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface RouteAlertsObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RouteAlertsObserver

    ```

    Observer that gets notified when route changes and new route alerts are available.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNewRouteAlerts](./RouteAlertsObserver.md#onNewRouteAlerts\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<RouteAlert> routeAlerts)` | Invoked when the route has changed and new route alerts are available, or when the route is cleared. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNewRouteAlerts

            ```
             abstract Unit onNewRouteAlerts(List<RouteAlert> routeAlerts)
            ```

            Invoked when the route has changed and new route alerts are available, or when the route is cleared.

            **Parameters:**

            `routeAlerts` - route alerts for the current route, or empty list if the route is cleared.
