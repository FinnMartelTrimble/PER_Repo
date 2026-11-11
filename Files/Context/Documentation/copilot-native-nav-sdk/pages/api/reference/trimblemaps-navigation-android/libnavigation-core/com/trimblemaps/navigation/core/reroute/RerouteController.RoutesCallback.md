---
title: "RoutesCallback 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/RerouteController.RoutesCallback.html"
fetched_at: "2026-11-03T23:54:52.936Z"
---

Package [com.trimblemaps.navigation.core.reroute](./package-summary.md)

## Interface RerouteController.RoutesCallback

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RerouteController.RoutesCallback

    ```

    Route Callback is useful to set new route(s) on reroute event. Doing the same as TrimbleMapsNavigation.setRoutes.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNewRoutes](./RerouteController.RoutesCallback.md#onNewRoutes\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute> routes)` | Called whenever new route(s) has been fetched. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNewRoutes

            ```
             abstract Unit onNewRoutes(List<DirectionsRoute> routes)
            ```

            Called whenever new route(s) has been fetched.
