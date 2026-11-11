---
title: "RoutesRequestCallback 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/directions/session/RoutesRequestCallback.html"
fetched_at: "2026-11-03T23:53:51.475Z"
---

Package [com.trimblemaps.navigation.core.directions.session](./package-summary.md)

## Interface RoutesRequestCallback

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RoutesRequestCallback

    ```

    Interface definition for a callback associated with a routes request.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRoutesReady](./RoutesRequestCallback.md#onRoutesReady\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute> routes)` | Invoked whenever a new set of routes is available. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRoutesRequestFailure](./RoutesRequestCallback.md#onRoutesRequestFailure\(java.lang.Throwable,com.trimblemaps.api.directions.v1.models.RouteOptions\))([Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html) throwable, RouteOptions routeOptions)` | Called whenever this Router request fails. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRoutesRequestCanceled](./RoutesRequestCallback.md#onRoutesRequestCanceled\(com.trimblemaps.api.directions.v1.models.RouteOptions\))(RouteOptions routeOptions)` | Called whenever this Router request is canceled. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onRoutesReady

            ```
             abstract Unit onRoutesReady(List<DirectionsRoute> routes)
            ```

            Invoked whenever a new set of routes is available.

            The provided list is the list of routes created by this request and assigned to be managed by the SDK. The route at index 0, if exist, is treated as the primary route for 'Active Guidance'.

            The list provided by this callback is not guaranteed to still be the one managed by the SDK at the moment of invocation. Use [RoutesObserver](./RoutesObserver.md) and [TrimbleMapsNavigation.registerRoutesObserver](../../TrimbleMapsNavigation.md#registerRoutesObserver\(com.trimblemaps.navigation.core.directions.session.RoutesObserver\)) to observe whenever the routes list reference managed by the SDK changes, regardless of a source.

            Use TrimbleMapsNavigation.setRoutes to supply a transformed list of routes, or a list from an external source, to be managed by the SDK.

            **Parameters:**

            `routes` - list of routes returned by a Router

        -   #### onRoutesRequestFailure

            ```
             abstract Unit onRoutesRequestFailure(Throwable throwable, RouteOptions routeOptions)
            ```

            Called whenever this Router request fails.

            **Parameters:**

            `throwable` - the exception

            `routeOptions` - the original request options

        -   #### onRoutesRequestCanceled

            ```
             abstract Unit onRoutesRequestCanceled(RouteOptions routeOptions)
            ```

            Called whenever this Router request is canceled.

            **Parameters:**

            `routeOptions` - the original request options
