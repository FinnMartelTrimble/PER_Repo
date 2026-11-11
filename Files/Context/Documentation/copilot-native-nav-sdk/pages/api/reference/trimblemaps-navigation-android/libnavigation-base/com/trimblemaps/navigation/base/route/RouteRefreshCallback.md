---
title: "RouteRefreshCallback"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/route/RouteRefreshCallback.html"
fetched_at: "2026-11-03T23:56:06.628Z"
---

Package [com.trimblemaps.navigation.base.route](./package-summary.md)

## Interface RouteRefreshCallback

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RouteRefreshCallback

    ```

    Callback for refresh route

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRefresh](./RouteRefreshCallback.md#onRefresh\(java.lang.Integer,java.lang.Integer,com.trimblemaps.api.directions.v1.models.LegAnnotation,com.trimblemaps.api.directions.v1.models.DirectionsResponse\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) geometryIndex, LegAnnotation updatedAnnotations, DirectionsResponse fasterRoutes)` | Called when the DirectionsRoute has been refreshed |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onError](./RouteRefreshCallback.md#onError\(com.trimblemaps.navigation.base.route.RouteRefreshError\))([RouteRefreshError](./RouteRefreshError.md) error)` | Called when an error has occurred while fetching the route |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onRefresh

            ```
             abstract Unit onRefresh(Integer legIndex, Integer geometryIndex, LegAnnotation updatedAnnotations, DirectionsResponse fasterRoutes)
            ```

            Called when the DirectionsRoute has been refreshed

            **Parameters:**

            `legIndex` - index of the current leg at the time the request was initiated

            `geometryIndex` - index of the current geometry point in the leg at the time the request was initiated

            `updatedAnnotations` - updated annotations (congestion, duration, etc.

            `fasterRoutes` - suggested faster routes

        -   #### onError

            ```
             abstract Unit onError(RouteRefreshError error)
            ```

            Called when an error has occurred while fetching the route

            **Parameters:**

            `error` - RouteRefreshError
