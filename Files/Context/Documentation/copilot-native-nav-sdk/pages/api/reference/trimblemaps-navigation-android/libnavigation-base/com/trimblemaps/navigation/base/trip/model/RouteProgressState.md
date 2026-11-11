---
title: "RouteProgressState"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/RouteProgressState.html"
fetched_at: "2026-11-03T23:56:14.069Z"
---

Package [com.trimblemaps.navigation.base.trip.model](./package-summary.md)

## Enum RouteProgressState

-   **All Implemented Interfaces:**

    `java.io.Serializable` , `kotlin.Comparable`

    * * *

    ```
    public enum RouteProgressState
    extends Enum<RouteProgressState>

    ```

    Contains the various progress states that can occur while navigating.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[name](../notification/NotificationAction.md#name)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[ordinal](../notification/NotificationAction.md#ordinal)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/TODO)[ROUTE_INVALID](./RouteProgressState.md#ROUTE_INVALID)` | The com.trimblemaps.api.directions.v1.models.DirectionsRoute provided via com.trimblemaps.navigation.core.TrimbleMapsNavigation.setRoutes when in `Active Guidance` is not valid. |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/TODO)[ROUTE_INITIALIZED](./RouteProgressState.md#ROUTE_INITIALIZED)` | The DirectionsRoute is valid and com.trimblemaps.navigation.core.TrimbleMapsNavigation is waiting for sufficient [android.location.Location](https://developer.android.com/reference/kotlin/android/location/Location.html) updates from the com.trimblemaps.android.core.location.LocationEngine. |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/TODO)[ROUTE_COMPLETE](./RouteProgressState.md#ROUTE_COMPLETE)` | The user has arrived at the destination of the given com.trimblemaps.api.directions.v1.models.RouteLeg. |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/TODO)[LOCATION_TRACKING](./RouteProgressState.md#LOCATION_TRACKING)` | com.trimblemaps.navigation.core.TrimbleMapsNavigation is now confidently tracking the location updates and processing them against the route. |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/TODO)[LOCATION_STALE](./RouteProgressState.md#LOCATION_STALE)` | A lack of [android.location.Location](https://developer.android.com/reference/kotlin/android/location/Location.html) updates has caused a lack of confidence in the progress updates being sent. |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/TODO)[OFF_ROUTE](./RouteProgressState.md#OFF_ROUTE)` | State when we detect an off-route. |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/TODO)[OFF_ROUTE_OFF_GRID](./RouteProgressState.md#OFF_ROUTE_OFF_GRID)` | State when we detect an off-route and outside of grid, with no network connection |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/TODO)[ROUTE_UNCERTAIN](./RouteProgressState.md#ROUTE_UNCERTAIN)` | State when we start following a route.After a certain number of tracking points, we gain confidence and switch to tracking state. We do map-matching rather than route line snapping during this state. |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RouteProgressState](./RouteProgressState.md)` | `[valueOf](./RouteProgressState.md#valueOf\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) value)` | Returns the enum constant of this type with the specified name. |
        | `final [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<[RouteProgressState](./RouteProgressState.md)>` | `[values](./RouteProgressState.md#values\(\))()` | Returns an array containing the constants of this enum type, in the order they're declared. |

        -   ### Methods inherited from class kotlin.Enum

            `getName, getOrdinal`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### valueOf

            ```
             final RouteProgressState valueOf(String value)
            ```

            Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

        -   #### values

            ```
             final Array<RouteProgressState> values()
            ```

            Returns an array containing the constants of this enum type, in the order they're declared.

            This method may be used to iterate over the constants.
