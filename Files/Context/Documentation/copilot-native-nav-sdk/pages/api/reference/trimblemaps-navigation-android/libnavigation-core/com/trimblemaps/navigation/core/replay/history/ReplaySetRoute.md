---
title: "ReplaySetRoute 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplaySetRoute.html"
fetched_at: "2026-11-03T23:54:04.439Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Class ReplaySetRoute

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.core.replay.history.ReplayEventBase`

    * * *

    ```
    public final class ReplaySetRoute
     implements ReplayEventBase

    ```

    Route data for replaying when a route is set.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[eventTimestamp](./ReplaySetRoute.md#eventTimestamp)` |  |
        | `private final DirectionsRoute` | `[route](./ReplaySetRoute.md#route)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ReplaySetRoute](#ReplaySetRoute\(java.lang.Double,com.trimblemaps.api.directions.v1.models.DirectionsRoute\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) eventTimestamp, DirectionsRoute route)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getEventTimestamp](./ReplaySetRoute.md#getEventTimestamp\(\))()` |  |
        | `final DirectionsRoute` | `[getRoute](./ReplaySetRoute.md#getRoute\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplaySetRoute

            ```
            ReplaySetRoute(Double eventTimestamp, DirectionsRoute route)
            ```

            **Parameters:**

            `eventTimestamp` - timestamp of event in seconds

            `route` - DirectionsRoute the route that was set, null when it has been cleared

    -   ### Method Detail

        -   #### getEventTimestamp

            ```
             Double getEventTimestamp()
            ```

        -   #### getRoute

            ```
             final DirectionsRoute getRoute()
            ```
