---
title: "RouteProgress"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/RouteProgress.html"
fetched_at: "2026-11-03T23:56:12.760Z"
---

Package [com.trimblemaps.navigation.base.trip.model](./package-summary.md)

## Class RouteProgress

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteProgress

    ```

    This class contains all progress information at any given time during a navigation session. This progress includes information for the current route, leg, and step that the user is traveling along. With every new valid location update, a new route progress will be generated using the latest information.

    The latest route progress object can be obtained through the com.trimblemaps.navigation.core.trip.session.RouteProgressObserver. Note that the route progress object's immutable.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[RouteProgress.Builder](./RouteProgress.Builder.md)` | Builder for [RouteProgress](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/com/trimblemaps/navigation/base/trip/model/RouteProgress.html) |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final DirectionsRoute` | `[route](./RouteProgress.md#route)` |  |
        | `private final Geometry` | `[routeGeometryWithBuffer](./RouteProgress.md#routeGeometryWithBuffer)` |  |
        | `private final BannerInstructions` | `[bannerInstructions](./RouteProgress.md#bannerInstructions)` |  |
        | `private final VoiceInstructions` | `[voiceInstructions](./RouteProgress.md#voiceInstructions)` |  |
        | `private final [RouteProgressState](./RouteProgressState.md)` | `[currentState](./RouteProgress.md#currentState)` |  |
        | `private final [RouteLegProgress](./RouteLegProgress.md)` | `[currentLegProgress](./RouteProgress.md#currentLegProgress)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point>` | `[upcomingStepPoints](./RouteProgress.md#upcomingStepPoints)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[inTunnel](./RouteProgress.md#inTunnel)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[distanceRemaining](./RouteProgress.md#distanceRemaining)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[distanceTraveled](./RouteProgress.md#distanceTraveled)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[durationRemaining](./RouteProgress.md#durationRemaining)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[fractionTraveled](./RouteProgress.md#fractionTraveled)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[remainingWaypoints](./RouteProgress.md#remainingWaypoints)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[UpcomingRouteAlert](./alert/UpcomingRouteAlert.md)>` | `[upcomingRouteAlerts](./RouteProgress.md#upcomingRouteAlerts)` |  |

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
        | `final DirectionsRoute` | `[getRoute](./RouteProgress.md#getRoute\(\))()` |  |
        | `final Geometry` | `[getRouteGeometryWithBuffer](./RouteProgress.md#getRouteGeometryWithBuffer\(\))()` |  |
        | `final BannerInstructions` | `[getBannerInstructions](./RouteProgress.md#getBannerInstructions\(\))()` |  |
        | `final VoiceInstructions` | `[getVoiceInstructions](./RouteProgress.md#getVoiceInstructions\(\))()` |  |
        | `final [RouteProgressState](./RouteProgressState.md)` | `[getCurrentState](./RouteProgress.md#getCurrentState\(\))()` |  |
        | `final [RouteLegProgress](./RouteLegProgress.md)` | `[getCurrentLegProgress](./RouteProgress.md#getCurrentLegProgress\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point>` | `[getUpcomingStepPoints](./RouteProgress.md#getUpcomingStepPoints\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getInTunnel](./RouteProgress.md#getInTunnel\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getDistanceRemaining](./RouteProgress.md#getDistanceRemaining\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getDistanceTraveled](./RouteProgress.md#getDistanceTraveled\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getDurationRemaining](./RouteProgress.md#getDurationRemaining\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getFractionTraveled](./RouteProgress.md#getFractionTraveled\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getRemainingWaypoints](./RouteProgress.md#getRemainingWaypoints\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[UpcomingRouteAlert](./alert/UpcomingRouteAlert.md)>` | `[getUpcomingRouteAlerts](./RouteProgress.md#getUpcomingRouteAlerts\(\))()` |  |
        | `final [RouteProgress.Builder](./RouteProgress.Builder.md)` | `[toBuilder](./RouteProgress.md#toBuilder\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./RouteProgress.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./RouteProgress.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteProgress.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getRoute

            ```
             final DirectionsRoute getRoute()
            ```

        -   #### getRouteGeometryWithBuffer

            ```
             final Geometry getRouteGeometryWithBuffer()
            ```

        -   #### getBannerInstructions

            ```
             final BannerInstructions getBannerInstructions()
            ```

        -   #### getVoiceInstructions

            ```
             final VoiceInstructions getVoiceInstructions()
            ```

        -   #### getCurrentState

            ```
             final RouteProgressState getCurrentState()
            ```

        -   #### getCurrentLegProgress

            ```
             final RouteLegProgress getCurrentLegProgress()
            ```

        -   #### getUpcomingStepPoints

            ```
             final List<Point> getUpcomingStepPoints()
            ```

        -   #### getInTunnel

            ```
             final Boolean getInTunnel()
            ```

        -   #### getDistanceRemaining

            ```
             final Float getDistanceRemaining()
            ```

        -   #### getDistanceTraveled

            ```
             final Float getDistanceTraveled()
            ```

        -   #### getDurationRemaining

            ```
             final Double getDurationRemaining()
            ```

        -   #### getFractionTraveled

            ```
             final Float getFractionTraveled()
            ```

        -   #### getRemainingWaypoints

            ```
             final Integer getRemainingWaypoints()
            ```

        -   #### getUpcomingRouteAlerts

            ```
             final List<UpcomingRouteAlert> getUpcomingRouteAlerts()
            ```

        -   #### toBuilder

            ```
             final RouteProgress.Builder toBuilder()
            ```

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Indicates whether some other object is "equal to" this one.

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Returns a hash code value for the object.

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.
