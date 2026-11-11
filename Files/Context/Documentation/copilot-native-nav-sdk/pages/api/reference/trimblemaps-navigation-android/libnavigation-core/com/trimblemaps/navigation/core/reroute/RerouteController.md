---
title: "RerouteController 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/RerouteController.html"
fetched_at: "2026-11-03T23:54:12.339Z"
---

Package [com.trimblemaps.navigation.core.reroute](./package-summary.md)

## Interface RerouteController

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RerouteController

    ```

    Reroute controller allows changing the reroute logic externally. Use TrimbleMapsNavigation.rerouteController to replace it.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public interface` | `[RerouteController.RoutesCallback](./RerouteController.RoutesCallback.md)` | Route Callback is useful to set new route(s) on reroute event. Doing the same as TrimbleMapsNavigation.setRoutes. |
        | `public interface` | `[RerouteController.RerouteStateObserver](./RerouteController.RerouteStateObserver.md)` | [RerouteState](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/com/trimblemaps/navigation/core/reroute/RerouteState.html) observer |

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[reroute](./RerouteController.md#reroute\(com.trimblemaps.navigation.core.reroute.RerouteController.RoutesCallback\))([RerouteController.RoutesCallback](./RerouteController.RoutesCallback.md) routesCallback)` | Invoked whenever re-route is needed. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[interrupt](./RerouteController.md#interrupt\(\))()` | Invoked when re-route is not needed anymore (for instance when driver returns to previous route). |
        | `abstract [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[registerRerouteStateObserver](./RerouteController.md#registerRerouteStateObserver\(com.trimblemaps.navigation.core.reroute.RerouteController.RerouteStateObserver\))([RerouteController.RerouteStateObserver](./RerouteController.RerouteStateObserver.md) rerouteStateObserver)` | Add a RerouteStateObserver to collection and immediately invoke [rerouteStateObserver](./RerouteController.md#registerRerouteStateObserver\(com.trimblemaps.navigation.core.reroute.RerouteController.RerouteStateObserver\)) with current re-route state. |
        | `abstract [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[unregisterRerouteStateObserver](./RerouteController.md#unregisterRerouteStateObserver\(com.trimblemaps.navigation.core.reroute.RerouteController.RerouteStateObserver\))([RerouteController.RerouteStateObserver](./RerouteController.RerouteStateObserver.md) rerouteStateObserver)` | Remove [rerouteStateObserver](./RerouteController.md#unregisterRerouteStateObserver\(com.trimblemaps.navigation.core.reroute.RerouteController.RerouteStateObserver\)) from collection of observers. |
        | `abstract [RerouteState](./RerouteState.md)` | `[getState](./RerouteController.md#getState\(\))()` | Reroute state |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### reroute

            ```
             abstract Unit reroute(RerouteController.RoutesCallback routesCallback)
            ```

            Invoked whenever re-route is needed. For instance when a driver is off-route. Called just after an off-route event.

        -   #### interrupt

            ```
             abstract Unit interrupt()
            ```

            Invoked when re-route is not needed anymore (for instance when driver returns to previous route). Might be ignored depending on [RerouteState](./RerouteState.md) e.g. if a route has been fetched it does not make sense to interrupt re-routing

        -   #### registerRerouteStateObserver

            ```
             abstract Boolean registerRerouteStateObserver(RerouteController.RerouteStateObserver rerouteStateObserver)
            ```

            Add a RerouteStateObserver to collection and immediately invoke [rerouteStateObserver](./RerouteController.md#registerRerouteStateObserver\(com.trimblemaps.navigation.core.reroute.RerouteController.RerouteStateObserver\)) with current re-route state.

        -   #### unregisterRerouteStateObserver

            ```
             abstract Boolean unregisterRerouteStateObserver(RerouteController.RerouteStateObserver rerouteStateObserver)
            ```

            Remove [rerouteStateObserver](./RerouteController.md#unregisterRerouteStateObserver\(com.trimblemaps.navigation.core.reroute.RerouteController.RerouteStateObserver\)) from collection of observers.

        -   #### getState

            ```
             abstract RerouteState getState()
            ```

            Reroute state
