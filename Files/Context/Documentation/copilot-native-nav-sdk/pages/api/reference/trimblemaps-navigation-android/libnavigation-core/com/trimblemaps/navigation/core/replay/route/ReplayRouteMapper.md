---
title: "ReplayRouteMapper 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/route/ReplayRouteMapper.html"
fetched_at: "2026-11-03T23:54:10.611Z"
---

Package [com.trimblemaps.navigation.core.replay.route](./package-summary.md)

## Class ReplayRouteMapper

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ReplayRouteMapper

    ```

    This class converts a DirectionsRoute into events that can be replayed using the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md) to navigate a route.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private [ReplayRouteOptions](./ReplayRouteOptions.md)` | `[options](./ReplayRouteMapper.md#options)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ReplayRouteMapper](#ReplayRouteMapper\(com.trimblemaps.navigation.core.replay.route.ReplayRouteOptions,com.trimblemaps.base.common.logger.Logger\))([ReplayRouteOptions](./ReplayRouteOptions.md) options, Logger logger)` |  |
        | `[ReplayRouteMapper](#ReplayRouteMapper\(com.trimblemaps.navigation.core.replay.route.ReplayRouteOptions\))([ReplayRouteOptions](./ReplayRouteOptions.md) options)` |  |
        | `[ReplayRouteMapper](#ReplayRouteMapper\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [ReplayRouteOptions](./ReplayRouteOptions.md)` | `[getOptions](./ReplayRouteMapper.md#getOptions\(\))()` | Options that allow you to control the driver and car behavior |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setOptions](./ReplayRouteMapper.md#setOptions\(com.trimblemaps.navigation.core.replay.route.ReplayRouteOptions\))([ReplayRouteOptions](./ReplayRouteOptions.md) options)` | Options that allow you to control the driver and car behavior |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](../history/ReplayEventBase.md)>` | `[mapDirectionsRouteGeometry](./ReplayRouteMapper.md#mapDirectionsRouteGeometry\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(DirectionsRoute directionsRoute)` | Take a DirectionsRoute and map it to events that can be replayed by the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md). |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](../history/ReplayEventBase.md)>` | `[mapRouteLegGeometry](./ReplayRouteMapper.md#mapRouteLegGeometry\(com.trimblemaps.api.directions.v1.models.RouteLeg\))(RouteLeg routeLeg)` | Take a single RouteLeg from the DirectionsRoute and map it to a drive using the LegStep.geometry composed together. |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](../history/ReplayEventBase.md)>` | `[mapGeometry](./ReplayRouteMapper.md#mapGeometry\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) geometry)` | Simulate a driver navigating a polyline string. |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](../history/ReplayEventBase.md)>` | `[mapDirectionsRouteLegAnnotation](./ReplayRouteMapper.md#mapDirectionsRouteLegAnnotation\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(DirectionsRoute directionsRoute)` | Take a DirectionsRoute and map it to events that can be replayed by the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md). |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](../history/ReplayEventBase.md)>` | `[mapRouteLegAnnotation](./ReplayRouteMapper.md#mapRouteLegAnnotation\(com.trimblemaps.api.directions.v1.models.RouteLeg\))(RouteLeg routeLeg)` | Given a RouteLeg, use the LegAnnotation to create the speed and locations. |
        | `final static [ReplayEventUpdateLocation](../history/ReplayEventUpdateLocation.md)` | `[mapToUpdateLocation](./ReplayRouteMapper.md#mapToUpdateLocation\(java.lang.Double,com.trimblemaps.geojson.Point\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) eventTimestamp, Point point)` | Map a point into a replay event. |
        | `final static [ReplayEventBase](../history/ReplayEventBase.md)` | `[mapToUpdateLocation](./ReplayRouteMapper.md#mapToUpdateLocation\(java.lang.Double,android.location.Location\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) eventTimestamp, [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location)` | Map an Android location into a replay event. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayRouteMapper

            ```
            ReplayRouteMapper(ReplayRouteOptions options, Logger logger)
            ```

        -   #### ReplayRouteMapper

            ```
            ReplayRouteMapper(ReplayRouteOptions options)
            ```

        -   #### ReplayRouteMapper

            ```
            ReplayRouteMapper()
            ```

    -   ### Method Detail

        -   #### getOptions

            ```
             final ReplayRouteOptions getOptions()
            ```

            Options that allow you to control the driver and car behavior

        -   #### setOptions

            ```
             final Unit setOptions(ReplayRouteOptions options)
            ```

            Options that allow you to control the driver and car behavior

        -   #### mapDirectionsRouteGeometry

            ```
             final List<ReplayEventBase> mapDirectionsRouteGeometry(DirectionsRoute directionsRoute)
            ```

            Take a DirectionsRoute and map it to events that can be replayed by the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md). Uses the Directions API DirectionsRoute.geometry to calculate the speed and position estimates for the replay locations.

            **Parameters:**

            `directionsRoute` - the DirectionsRoute containing information about a route

        -   #### mapRouteLegGeometry

            ```
             final List<ReplayEventBase> mapRouteLegGeometry(RouteLeg routeLeg)
            ```

            Take a single RouteLeg from the DirectionsRoute and map it to a drive using the LegStep.geometry composed together.

            **Parameters:**

            `routeLeg` - the RouteLeg that is converted to replay events

        -   #### mapGeometry

            ```
             final List<ReplayEventBase> mapGeometry(String geometry)
            ```

            Simulate a driver navigating a polyline string.

            **Parameters:**

            `geometry` - is a DirectionsCriteria.GEOMETRY\_POLYLINE6

        -   #### mapDirectionsRouteLegAnnotation

            ```
             final List<ReplayEventBase> mapDirectionsRouteLegAnnotation(DirectionsRoute directionsRoute)
            ```

            Take a DirectionsRoute and map it to events that can be replayed by the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md). Uses the Directions API LegAnnotation to create the speed and position estimates for the replay locations.

            **Parameters:**

            `directionsRoute` - the DirectionsRoute containing information about a route

        -   #### mapRouteLegAnnotation

            ```
             final List<ReplayEventBase> mapRouteLegAnnotation(RouteLeg routeLeg)
            ```

            Given a RouteLeg, use the LegAnnotation to create the speed and locations. To use this, your Directions request must include DirectionsCriteria.ANNOTATION\_SPEED and DirectionsCriteria.ANNOTATION\_DISTANCE

            **Parameters:**

            `routeLeg` - the RouteLeg to be mapped into replay events

        -   #### mapToUpdateLocation

            ```
             final static ReplayEventUpdateLocation mapToUpdateLocation(Double eventTimestamp, Point point)
            ```

            Map a point into a replay event.

            **Parameters:**

            `eventTimestamp` - the eventTimestamp for the replay event

            `point` - Point location to be replayed

        -   #### mapToUpdateLocation

            ```
             final static ReplayEventBase mapToUpdateLocation(Double eventTimestamp, Location location)
            ```

            Map an Android location into a replay event.

            **Parameters:**

            `eventTimestamp` - the eventTimestamp for the replay event

            `location` - Android location to be replayed
