---
title: "Router"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/route/Router.html"
fetched_at: "2026-11-03T23:56:08.684Z"
---

Package [com.trimblemaps.navigation.base.route](./package-summary.md)

## Interface Router

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface Router

    ```

    Router provides API to fetch route and cancel route-fetching request.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public interface` | `[Router.Callback](./Router.Callback.md)` | Callback for Router fetching |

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[getRoute](./Router.md#getRoute\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.base.route.Router.Callback\))(RouteOptions routeOptions, [Router.Callback](./Router.Callback.md) callback)` | Fetch route based on RouteOptions |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cancel](./Router.md#cancel\(\))()` | Interrupts a route-fetching request if one is in progress. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[getRouteRefresh](./Router.md#getRouteRefresh\(com.trimblemaps.api.directions.v1.models.DirectionsRoute,java.lang.Integer,java.lang.Integer,java.lang.Boolean,com.trimblemaps.navigation.base.route.RouteRefreshCallback\))(DirectionsRoute route, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) geometryIndex, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) requestFasterRoute, [RouteRefreshCallback](./RouteRefreshCallback.md) callback)` | Refresh the traffic annotations for a given DirectionsRoute |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNetworkStatusChanged](./Router.md#onNetworkStatusChanged\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isNetworkAvailable)` | Called when the network connection status changes. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[shutdown](./Router.md#shutdown\(\))()` | Release used resources. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getRoute

            ```
             abstract Unit getRoute(RouteOptions routeOptions, Router.Callback callback)
            ```

            Fetch route based on RouteOptions

            **Parameters:**

            `routeOptions` - RouteOptions

            `callback` - Callback that gets notified with the results of the request

        -   #### cancel

            ```
             abstract Unit cancel()
            ```

            Interrupts a route-fetching request if one is in progress.

        -   #### getRouteRefresh

            ```
             abstract Unit getRouteRefresh(DirectionsRoute route, Integer legIndex, Integer geometryIndex, Boolean requestFasterRoute, RouteRefreshCallback callback)
            ```

            Refresh the traffic annotations for a given DirectionsRoute

            **Parameters:**

            `route` - DirectionsRoute the direction route to refresh

            `legIndex` - Int the index of the current leg in the route

            `geometryIndex` - the index of the current point in geometry

            `requestFasterRoute` - *true* to request a faster route, *false* otherwise

            `callback` - Callback that gets notified with the results of the request

        -   #### onNetworkStatusChanged

            ```
             Unit onNetworkStatusChanged(Boolean isNetworkAvailable)
            ```

            Called when the network connection status changes. Can be used to determine which Route to use

        -   #### shutdown

            ```
             abstract Unit shutdown()
            ```

            Release used resources.
