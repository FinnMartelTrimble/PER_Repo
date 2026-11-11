---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/RouteProgress.Builder.html"
fetched_at: "2026-11-03T23:56:46.754Z"
---

Package [com.trimblemaps.navigation.base.trip.model](./package-summary.md)

## Class RouteProgress.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteProgress.Builder

    ```

    Builder for [RouteProgress](./RouteProgress.md)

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
        | `[RouteProgress.Builder](#RouteProgress.Builder\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(DirectionsRoute route)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[routeGeometryWithBuffer](./RouteProgress.Builder.md#routeGeometryWithBuffer\(com.trimblemaps.geojson.Geometry\))(Geometry routeGeometryWithBuffer)` | Current DirectionsRoute geometry with a buffer that encompasses visible tile surface are while navigating. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[bannerInstructions](./RouteProgress.Builder.md#bannerInstructions\(com.trimblemaps.api.directions.v1.models.BannerInstructions\))(BannerInstructions bannerInstructions)` | Current banner instruction. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[voiceInstructions](./RouteProgress.Builder.md#voiceInstructions\(com.trimblemaps.api.directions.v1.models.VoiceInstructions\))(VoiceInstructions voiceInstructions)` | Current voice instruction. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[currentState](./RouteProgress.Builder.md#currentState\(com.trimblemaps.navigation.base.trip.model.RouteProgressState\))([RouteProgressState](./RouteProgressState.md) currentState)` | The current state of progress along the route. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[currentLegProgress](./RouteProgress.Builder.md#currentLegProgress\(com.trimblemaps.navigation.base.trip.model.RouteLegProgress\))([RouteLegProgress](./RouteLegProgress.md) legProgress)` | [RouteLegProgress](./RouteLegProgress.md) object with information about the particular leg the user is currently on. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[upcomingStepPoints](./RouteProgress.Builder.md#upcomingStepPoints\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point> upcomingStepPoints)` | The list of points that represent the upcoming step geometry. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[inTunnel](./RouteProgress.Builder.md#inTunnel\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) inTunnel)` | *true* if in a tunnel, *false* otherwise |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[distanceRemaining](./RouteProgress.Builder.md#distanceRemaining\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) distanceRemaining)` | The distance remaining in meters until the user reaches the end of the route. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[distanceTraveled](./RouteProgress.Builder.md#distanceTraveled\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) distanceTraveled)` | Total distance traveled in meters along the route. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[durationRemaining](./RouteProgress.Builder.md#durationRemaining\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) durationRemaining)` | The duration remaining in seconds until the user reaches the end of the route |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[fractionTraveled](./RouteProgress.Builder.md#fractionTraveled\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) fractionTraveled)` | The fraction traveled along the current route. |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[remainingWaypoints](./RouteProgress.Builder.md#remainingWaypoints\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) remainingWaypoints)` | Number of waypoints remaining on the current route |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[upcomingRouteAlerts](./RouteProgress.Builder.md#upcomingRouteAlerts\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[UpcomingRouteAlert](./alert/UpcomingRouteAlert.md)> upcomingRouteAlerts)` | List of upcoming route alerts with distances from current location to each of them. |
        | `final [RouteProgress](./RouteProgress.md)` | `[build](./RouteProgress.Builder.md#build\(\))()` | Build new instance of [RouteProgress](./RouteProgress.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteProgress.Builder

            ```
            RouteProgress.Builder(DirectionsRoute route)
            ```

            **Parameters:**

            `route` - DirectionsRoute currently is used for the navigation session

    -   ### Method Detail

        -   #### routeGeometryWithBuffer

            ```
             final RouteProgress.Builder routeGeometryWithBuffer(Geometry routeGeometryWithBuffer)
            ```

            Current DirectionsRoute geometry with a buffer that encompasses visible tile surface are while navigating.

            This Geometry is ideal for offline downloads of map or routing tile data.

        -   #### bannerInstructions

            ```
             final RouteProgress.Builder bannerInstructions(BannerInstructions bannerInstructions)
            ```

            Current banner instruction.

        -   #### voiceInstructions

            ```
             final RouteProgress.Builder voiceInstructions(VoiceInstructions voiceInstructions)
            ```

            Current voice instruction.

        -   #### currentState

            ```
             final RouteProgress.Builder currentState(RouteProgressState currentState)
            ```

            The current state of progress along the route. Provides route and location tracking information.

        -   #### currentLegProgress

            ```
             final RouteProgress.Builder currentLegProgress(RouteLegProgress legProgress)
            ```

            [RouteLegProgress](./RouteLegProgress.md) object with information about the particular leg the user is currently on.

        -   #### upcomingStepPoints

            ```
             final RouteProgress.Builder upcomingStepPoints(List<Point> upcomingStepPoints)
            ```

            The list of points that represent the upcoming step geometry.

        -   #### inTunnel

            ```
             final RouteProgress.Builder inTunnel(Boolean inTunnel)
            ```

            *true* if in a tunnel, *false* otherwise

        -   #### distanceRemaining

            ```
             final RouteProgress.Builder distanceRemaining(Float distanceRemaining)
            ```

            The distance remaining in meters until the user reaches the end of the route.

        -   #### distanceTraveled

            ```
             final RouteProgress.Builder distanceTraveled(Float distanceTraveled)
            ```

            Total distance traveled in meters along the route.

        -   #### durationRemaining

            ```
             final RouteProgress.Builder durationRemaining(Double durationRemaining)
            ```

            The duration remaining in seconds until the user reaches the end of the route

        -   #### fractionTraveled

            ```
             final RouteProgress.Builder fractionTraveled(Float fractionTraveled)
            ```

            The fraction traveled along the current route. This is a float value between 0 and 1 and isn't guaranteed to reach 1 before the user reaches the end of the route.

        -   #### remainingWaypoints

            ```
             final RouteProgress.Builder remainingWaypoints(Integer remainingWaypoints)
            ```

            Number of waypoints remaining on the current route

        -   #### upcomingRouteAlerts

            ```
             final RouteProgress.Builder upcomingRouteAlerts(List<UpcomingRouteAlert> upcomingRouteAlerts)
            ```

            List of upcoming route alerts with distances from current location to each of them.

        -   #### build

            ```
             final RouteProgress build()
            ```

            Build new instance of [RouteProgress](./RouteProgress.md)
