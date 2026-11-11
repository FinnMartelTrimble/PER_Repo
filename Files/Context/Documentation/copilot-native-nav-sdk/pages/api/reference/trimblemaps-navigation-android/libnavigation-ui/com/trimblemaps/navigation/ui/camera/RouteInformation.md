---
title: "RouteInformation 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/RouteInformation.html"
fetched_at: "2026-11-03T23:58:35.579Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Class RouteInformation

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteInformation

    ```

    This class holds all information related to a route and a user's progress along the route. It also provides useful information (screen configuration and target distance) which can be used to make additional configuration changes to the map's camera.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final DirectionsRoute` | `[route](./RouteInformation.md#route)` |  |
        | `private final [Location](https://developer.android.com/reference/kotlin/android/location/Location.html)` | `[location](./RouteInformation.md#location)` |  |
        | `private final RouteProgress` | `[routeProgress](./RouteInformation.md#routeProgress)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteInformation](#RouteInformation\(com.trimblemaps.api.directions.v1.models.DirectionsRoute,android.location.Location,com.trimblemaps.navigation.base.trip.model.RouteProgress\))(DirectionsRoute route, [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location, RouteProgress routeProgress)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final DirectionsRoute` | `[getRoute](./RouteInformation.md#getRoute\(\))()` | The current route the user is navigating along. |
        | `final [Location](https://developer.android.com/reference/kotlin/android/location/Location.html)` | `[getLocation](./RouteInformation.md#getLocation\(\))()` | The user's current location along the route. |
        | `final RouteProgress` | `[getRouteProgress](./RouteInformation.md#getRouteProgress\(\))()` | The user's current progress along the route. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteInformation

            ```
            RouteInformation(DirectionsRoute route, Location location, RouteProgress routeProgress)
            ```

    -   ### Method Detail

        -   #### getRoute

            ```
             final DirectionsRoute getRoute()
            ```

            The current route the user is navigating along. This value will update when reroutes occur and it will be null if the [RouteInformation](./RouteInformation.md) is generated from an update to route progress or from an orientation change.

        -   #### getLocation

            ```
             final Location getLocation()
            ```

            The user's current location along the route. This value will update when orientation changes occur as well as when progress along a route changes.

        -   #### getRouteProgress

            ```
             final RouteProgress getRouteProgress()
            ```

            The user's current progress along the route.
