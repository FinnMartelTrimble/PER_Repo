---
title: "ArrivalObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/arrival/ArrivalObserver.html"
fetched_at: "2026-11-03T23:53:35.537Z"
---

Package [com.trimblemaps.navigation.core.arrival](./package-summary.md)

## Interface ArrivalObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface ArrivalObserver

    ```

    This gives many observers the ability to monitor the progress of arrival. To control the behavior of arrival, see [ArrivalController](./ArrivalController.md)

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNextRouteLegStart](./ArrivalObserver.md#onNextRouteLegStart\(com.trimblemaps.navigation.base.trip.model.RouteLegProgress\))(RouteLegProgress routeLegProgress)` | Once [TrimbleMapsNavigation.navigateNextRouteLeg](../TrimbleMapsNavigation.md#navigateNextRouteLeg\(\)) has been called and returns true, this observer will be notified of the next route leg start. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onFinalDestinationArrival](./ArrivalObserver.md#onFinalDestinationArrival\(com.trimblemaps.navigation.base.trip.model.RouteProgress\))(RouteProgress routeProgress)` | This will be called once the RouteProgress.currentState has reached RouteProgressState.ROUTE\_COMPLETE. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onIntermediateArrival](./ArrivalObserver.md#onIntermediateArrival\(com.trimblemaps.navigation.base.trip.model.RouteLegProgress\))(RouteLegProgress routeLegProgress)` | This will be called once the RouteProgress.currentState has reached RouteProgressState.ROUTE\_COMPLETE. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNextRouteLegStart

            ```
             abstract Unit onNextRouteLegStart(RouteLegProgress routeLegProgress)
            ```

            Once [TrimbleMapsNavigation.navigateNextRouteLeg](../TrimbleMapsNavigation.md#navigateNextRouteLeg\(\)) has been called and returns true, this observer will be notified of the next route leg start.

        -   #### onFinalDestinationArrival

            ```
             abstract Unit onFinalDestinationArrival(RouteProgress routeProgress)
            ```

            This will be called once the RouteProgress.currentState has reached RouteProgressState.ROUTE\_COMPLETE. This means the device has reached the final destination on the route.

        -   #### onIntermediateArrival

            ```
             abstract Unit onIntermediateArrival(RouteLegProgress routeLegProgress)
            ```

            This will be called once the RouteProgress.currentState has reached RouteProgressState.ROUTE\_COMPLETE. This means the device has reached the intermediate stop on the route.
