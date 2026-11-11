---
title: "ReplayProgressObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/route/ReplayProgressObserver.html"
fetched_at: "2026-11-03T23:54:08.936Z"
---

Package [com.trimblemaps.navigation.core.replay.route](./package-summary.md)

## Class ReplayProgressObserver

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.core.trip.session.RouteProgressObserver`

    * * *

    ```
    public final class ReplayProgressObserver
     implements RouteProgressObserver

    ```

    Register this to [TrimbleMapsNavigation.registerRouteProgressObserver](../../TrimbleMapsNavigation.md#registerRouteProgressObserver\(com.trimblemaps.navigation.core.trip.session.RouteProgressObserver\)). This class will feed locations to your [TrimbleMapsReplayer](../TrimbleMapsReplayer.md) and simulate your active route for you.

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
        | `[ReplayProgressObserver](#ReplayProgressObserver\(com.trimblemaps.navigation.core.replay.TrimbleMapsReplayer\))([TrimbleMapsReplayer](../TrimbleMapsReplayer.md) trimbleMapsReplayer)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [ReplayProgressObserver](./ReplayProgressObserver.md)` | `[updateOptions](./ReplayProgressObserver.md#updateOptions\(com.trimblemaps.navigation.core.replay.route.ReplayRouteOptions\))([ReplayRouteOptions](./ReplayRouteOptions.md) options)` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRouteProgressChanged](./ReplayProgressObserver.md#onRouteProgressChanged\(com.trimblemaps.navigation.base.trip.model.RouteProgress\))(RouteProgress routeProgress)` | Called by [TrimbleMapsNavigation](../../TrimbleMapsNavigation.md) when this class has been registered. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayProgressObserver

            ```
            ReplayProgressObserver(TrimbleMapsReplayer trimbleMapsReplayer)
            ```

    -   ### Method Detail

        -   #### updateOptions

            ```
             final ReplayProgressObserver updateOptions(ReplayRouteOptions options)
            ```

            **Parameters:**

            `options` - allow you to control the driver and car behavior.

        -   #### onRouteProgressChanged

            ```
             Unit onRouteProgressChanged(RouteProgress routeProgress)
            ```

            Called by [TrimbleMapsNavigation](../../TrimbleMapsNavigation.md) when this class has been registered. If you are handling your own RouteProgress, you can call this method directly.

            **Parameters:**

            `routeProgress` - from the navigation session
