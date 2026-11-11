---
title: "TrimbleMapsOffboardRouter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-router/com/trimblemaps/navigation/route/internal/offboard/TrimbleMapsOffboardRouter.html"
fetched_at: "2026-11-03T23:57:17.461Z"
---

Package [com.trimblemaps.navigation.route.internal.offboard](./package-summary.md)

## Class TrimbleMapsOffboardRouter

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.base.route.Router`

    * * *

    ```
    public final class TrimbleMapsOffboardRouter
     implements Router

    ```

    TrimbleMapsOffboardRouter provides online route-fetching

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
        | `[TrimbleMapsOffboardRouter](#TrimbleMapsOffboardRouter\(android.content.Context,com.trimblemaps.navigation.navigator.internal.TrimbleMapsNativeNavigator,com.trimblemaps.base.common.logger.Logger\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, TrimbleMapsNativeNavigator navigatorNative, Logger logger)` |  |
        | `[TrimbleMapsOffboardRouter](#TrimbleMapsOffboardRouter\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[getRoute](./TrimbleMapsOffboardRouter.md#getRoute\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.base.route.Router.Callback\))(RouteOptions routeOptions, Router.Callback callback)` | Fetch route based on RouteOptions |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cancel](./TrimbleMapsOffboardRouter.md#cancel\(\))()` | Interrupts a route-fetching request if one is in progress. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[shutdown](./TrimbleMapsOffboardRouter.md#shutdown\(\))()` | Release used resources. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[getRouteRefresh](./TrimbleMapsOffboardRouter.md#getRouteRefresh\(com.trimblemaps.api.directions.v1.models.DirectionsRoute,java.lang.Integer,java.lang.Integer,java.lang.Boolean,com.trimblemaps.navigation.base.route.RouteRefreshCallback\))(DirectionsRoute route, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) geometryIndex, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) requestFasterRoute, RouteRefreshCallback callback)` | Refresh the traffic annotations for a given DirectionsRoute |

        -   ### Methods inherited from class com.trimblemaps.navigation.base.route.Router

            `onNetworkStatusChanged`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsOffboardRouter

            ```
            TrimbleMapsOffboardRouter(Context context, TrimbleMapsNativeNavigator navigatorNative, Logger logger)
            ```

        -   #### TrimbleMapsOffboardRouter

            ```
            TrimbleMapsOffboardRouter(Context context)
            ```

            **Parameters:**

            `context` - application [Context](https://developer.android.com/reference/kotlin/android/content/Context.html)

    -   ### Method Detail

        -   #### getRoute

            ```
             Unit getRoute(RouteOptions routeOptions, Router.Callback callback)
            ```

            Fetch route based on RouteOptions

            **Parameters:**

            `routeOptions` - RouteOptions

            `callback` - Callback that gets notified with the results of the request

        -   #### cancel

            ```
             Unit cancel()
            ```

            Interrupts a route-fetching request if one is in progress.

        -   #### shutdown

            ```
             Unit shutdown()
            ```

            Release used resources.

        -   #### getRouteRefresh

            ```
             Unit getRouteRefresh(DirectionsRoute route, Integer legIndex, Integer geometryIndex, Boolean requestFasterRoute, RouteRefreshCallback callback)
            ```

            Refresh the traffic annotations for a given DirectionsRoute

            **Parameters:**

            `route` - DirectionsRoute the direction route to refresh

            `legIndex` - Int the index of the current leg in the route

            `requestFasterRoute` - *true* to request a faster route, *false* otherwise

            `callback` - Callback that gets notified with the results of the request
