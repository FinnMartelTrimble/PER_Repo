---
title: "FasterRouteObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/fasterroute/FasterRouteObserver.html"
fetched_at: "2026-11-03T23:53:39.340Z"
---

Package [com.trimblemaps.navigation.core.fasterroute](./package-summary.md)

## Interface FasterRouteObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface FasterRouteObserver

    ```

    Interface definition for an observer that is notified whenever the Navigation SDK checks for a faster route to the destination.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRouteRefresh](./FasterRouteObserver.md#onRouteRefresh\(java.lang.Long,java.lang.Long,com.trimblemaps.api.directions.v1.models.DirectionsResponse\))([Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) currentRouteRemainingDuration, [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) currentRouteRemainingDurationTypical, DirectionsResponse alternatives)` | Invoked whenever a faster route was inspected. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onRouteRefresh

            ```
             abstract Unit onRouteRefresh(Long currentRouteRemainingDuration, Long currentRouteRemainingDurationTypical, DirectionsResponse alternatives)
            ```

            Invoked whenever a faster route was inspected.

            **Parameters:**

            `currentRouteRemainingDuration` - the current route's remaining duration in seconds

            `currentRouteRemainingDurationTypical` - the current route's typical remaining duration in seconds

            `alternatives` - faster routes found
