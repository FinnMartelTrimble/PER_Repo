---
title: "RerouteState 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/RerouteState.html"
fetched_at: "2026-11-03T23:54:12.778Z"
---

Package [com.trimblemaps.navigation.core.reroute](./package-summary.md)

## Class RerouteState

-   **All Implemented Interfaces:**

    * * *

    ```
    public class RerouteState

    ```

    Reroute state

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public class` | `[RerouteState.Idle](./RerouteState.Idle.md)` | [RerouteController](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/com/trimblemaps/navigation/core/reroute/RerouteController.html) is idle. |
        | `public class` | `[RerouteState.Interrupted](./RerouteState.Interrupted.md)` | Reroute has been interrupted.Might be invoked by: - [RerouteController.interrupt](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/com/trimblemaps/navigation/core/reroute/RerouteController.html#interrupt\(\)); - TrimbleMapsNavigation.setRoutes; - [TrimbleMapsNavigation.requestRoutes](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/com/trimblemaps/navigation/core/TrimbleMapsNavigation.html#requestRoutes\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\)); - from the SDK internally if another route request has been requested (only when using the default implementation TrimbleMapsRerouteController). |
        | `public final class` | `[RerouteState.Failed](./RerouteState.Failed.md)` | Re-route request has failed.You can [TrimbleMapsNavigation.requestRoutes](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/com/trimblemaps/navigation/core/TrimbleMapsNavigation.html#requestRoutes\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\)) with TrimbleMapsRouteOptionsUpdater to retry the request. |
        | `public class` | `[RerouteState.FetchingRoute](./RerouteState.FetchingRoute.md)` | Route fetching is in progress. |
        | `public class` | `[RerouteState.RouteFetched](./RerouteState.RouteFetched.md)` | Route has been fetched. |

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

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail
