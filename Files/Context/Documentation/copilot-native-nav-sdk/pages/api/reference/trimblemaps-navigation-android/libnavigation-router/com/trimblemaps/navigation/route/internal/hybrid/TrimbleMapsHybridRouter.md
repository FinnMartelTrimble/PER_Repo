---
title: "TrimbleMapsHybridRouter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-router/com/trimblemaps/navigation/route/internal/hybrid/TrimbleMapsHybridRouter.html"
fetched_at: "2026-11-03T23:57:15.844Z"
---

Package [com.trimblemaps.navigation.route.internal.hybrid](./package-summary.md)

## Class TrimbleMapsHybridRouter

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.base.route.Router`

    * * *

    ```
    public final class TrimbleMapsHybridRouter
     implements Router

    ```

    TrimbleMapsHybridRouter combines onboard and offboard Routers. Fetch route based on internet-connection state.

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
        | `[TrimbleMapsHybridRouter](#TrimbleMapsHybridRouter\(android.content.Context,com.trimblemaps.navigation.navigator.internal.TrimbleMapsNativeNavigator,com.trimblemaps.base.common.logger.Logger\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, TrimbleMapsNativeNavigator navigatorNative, Logger logger)` |  |
        | `[TrimbleMapsHybridRouter](#TrimbleMapsHybridRouter\(com.trimblemaps.navigation.base.route.Router,com.trimblemaps.navigation.base.route.Router\))(Router onboardRouter, Router offboardRouter)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNetworkStatusChanged](./TrimbleMapsHybridRouter.md#onNetworkStatusChanged\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isNetworkAvailable)` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[getRoute](./TrimbleMapsHybridRouter.md#getRoute\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.base.route.Router.Callback\))(RouteOptions routeOptions, Router.Callback callback)` | Fetch route based on RouteOptions |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[getRouteRefresh](./TrimbleMapsHybridRouter.md#getRouteRefresh\(com.trimblemaps.api.directions.v1.models.DirectionsRoute,java.lang.Integer,java.lang.Integer,java.lang.Boolean,com.trimblemaps.navigation.base.route.RouteRefreshCallback\))(DirectionsRoute route, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) geometryIndex, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) requestFasterRoute, RouteRefreshCallback callback)` | Refresh the traffic annotations for a given DirectionsRoute |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cancel](./TrimbleMapsHybridRouter.md#cancel\(\))()` | Interrupts a route-fetching request if one is in progress. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[shutdown](./TrimbleMapsHybridRouter.md#shutdown\(\))()` | Release used resources. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsHybridRouter

            ```
            TrimbleMapsHybridRouter(Context context, TrimbleMapsNativeNavigator navigatorNative, Logger logger)
            ```

        -   #### TrimbleMapsHybridRouter

            ```
            TrimbleMapsHybridRouter(Router onboardRouter, Router offboardRouter)
            ```

            **Parameters:**

            `onboardRouter` - Router

            `offboardRouter` - Router

    -   ### Method Detail

        -   #### onNetworkStatusChanged

            ```
             Unit onNetworkStatusChanged(Boolean isNetworkAvailable)
            ```

        -   #### getRoute

            ```
             Unit getRoute(RouteOptions routeOptions, Router.Callback callback)
            ```

            Fetch route based on RouteOptions

            **Parameters:**

            `routeOptions` - RouteOptions

            `callback` - Callback that gets notified with the results of the request

        -   #### getRouteRefresh

            ```
             Unit getRouteRefresh(DirectionsRoute route, Integer legIndex, Integer geometryIndex, Boolean requestFasterRoute, RouteRefreshCallback callback)
            ```

            Refresh the traffic annotations for a given DirectionsRoute

            **Parameters:**

            `route` - DirectionsRoute the direction route to refresh

            `legIndex` - Int the index of the current leg in the route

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
