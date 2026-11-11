---
title: "IdentifiableRoute 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/IdentifiableRoute.html"
fetched_at: "2026-11-03T23:59:08.781Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Class IdentifiableRoute

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class IdentifiableRoute

    ```

    A wrapper class for DirectionsRoute that includes an identity property that can be used to override the color of the route line.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final DirectionsRoute` | `[route](./IdentifiableRoute.md#route)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[routeIdentifier](./IdentifiableRoute.md#routeIdentifier)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[IdentifiableRoute](#IdentifiableRoute\(com.trimblemaps.api.directions.v1.models.DirectionsRoute,java.lang.String\))(DirectionsRoute route, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) routeIdentifier)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final DirectionsRoute` | `[getRoute](./IdentifiableRoute.md#getRoute\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getRouteIdentifier](./IdentifiableRoute.md#getRouteIdentifier\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### IdentifiableRoute

            ```
            IdentifiableRoute(DirectionsRoute route, String routeIdentifier)
            ```

            **Parameters:**

            `route` - a DirectionsRoute to associate with an identifier

            `routeIdentifier` - the identifier for the route

    -   ### Method Detail

        -   #### getRoute

            ```
             final DirectionsRoute getRoute()
            ```

        -   #### getRouteIdentifier

            ```
             final String getRouteIdentifier()
            ```
