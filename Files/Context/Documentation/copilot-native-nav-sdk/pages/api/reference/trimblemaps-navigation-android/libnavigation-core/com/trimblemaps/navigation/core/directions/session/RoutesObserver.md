---
title: "RoutesObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/directions/session/RoutesObserver.html"
fetched_at: "2026-11-03T23:53:51.079Z"
---

Package [com.trimblemaps.navigation.core.directions.session](./package-summary.md)

## Interface RoutesObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RoutesObserver

    ```

    Interface definition for an observer that get's notified whenever a list of maintained routes changes.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRoutesChanged](./RoutesObserver.md#onRoutesChanged\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute> routes)` | Invoked whenever a list of routes changes. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onRoutesChanged

            ```
             abstract Unit onRoutesChanged(List<DirectionsRoute> routes)
            ```

            Invoked whenever a list of routes changes.

            The route at index 0, if exist, will be treated as the primary route for 'Active Guidance'.

            A list of routes can be modified internally and externally at any time with methods like [TrimbleMapsNavigation.requestRoutes](../../TrimbleMapsNavigation.md#requestRoutes\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\)), TrimbleMapsNavigation.setRoutes, or during automatic reroutes, faster route and route refresh operations.

            **Parameters:**

            `routes` - list of currently maintained routes
