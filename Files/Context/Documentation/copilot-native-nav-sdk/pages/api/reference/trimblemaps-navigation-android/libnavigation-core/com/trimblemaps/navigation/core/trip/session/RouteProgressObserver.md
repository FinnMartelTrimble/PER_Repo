---
title: "RouteProgressObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/RouteProgressObserver.html"
fetched_at: "2026-11-03T23:54:36.613Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface RouteProgressObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RouteProgressObserver

    ```

    Callback that provides state, progress, and other information regarding the current turn-by-turn routing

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRouteProgressChanged](./RouteProgressObserver.md#onRouteProgressChanged\(com.trimblemaps.navigation.base.trip.model.RouteProgress\))(RouteProgress routeProgress)` | Invoked every time the RouteProgress is updated |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onRouteProgressChanged

            ```
             abstract Unit onRouteProgressChanged(RouteProgress routeProgress)
            ```

            Invoked every time the RouteProgress is updated

            **Parameters:**

            `routeProgress` - RouteProgress
