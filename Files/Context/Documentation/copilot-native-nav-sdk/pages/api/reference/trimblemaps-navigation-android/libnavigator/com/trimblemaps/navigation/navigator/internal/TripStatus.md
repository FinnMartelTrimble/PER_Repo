---
title: "TripStatus"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigation/navigator/internal/TripStatus.html"
fetched_at: "2026-11-04T00:01:33.589Z"
---

Package [com.trimblemaps.navigation.navigator.internal](./package-summary.md)

## Class TripStatus

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TripStatus

    ```

    State of a trip at a particular timestamp.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Location](https://developer.android.com/reference/kotlin/android/location/Location.html)` | `[enhancedLocation](./TripStatus.md#enhancedLocation)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Location](https://developer.android.com/reference/kotlin/android/location/Location.html)>` | `[keyPoints](./TripStatus.md#keyPoints)` |  |
        | `private final RouteProgress` | `[routeProgress](./TripStatus.md#routeProgress)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[offRoute](./TripStatus.md#offRoute)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[offRouteOffGrid](./TripStatus.md#offRouteOffGrid)` |  |
        | `private final [NavigationStatus](../../../navigator/NavigationStatus.md)` | `[navigationStatus](./TripStatus.md#navigationStatus)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TripStatus](#TripStatus\(android.location.Location,java.util.List,com.trimblemaps.navigation.base.trip.model.RouteProgress,java.lang.Boolean,java.lang.Boolean,com.trimblemaps.navigator.NavigationStatus\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) enhancedLocation, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Location](https://developer.android.com/reference/kotlin/android/location/Location.html)> keyPoints, RouteProgress routeProgress, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) offRoute, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) offRouteOffGrid, [NavigationStatus](../../../navigator/NavigationStatus.md) navigationStatus)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Location](https://developer.android.com/reference/kotlin/android/location/Location.html)` | `[getEnhancedLocation](./TripStatus.md#getEnhancedLocation\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Location](https://developer.android.com/reference/kotlin/android/location/Location.html)>` | `[getKeyPoints](./TripStatus.md#getKeyPoints\(\))()` |  |
        | `final RouteProgress` | `[getRouteProgress](./TripStatus.md#getRouteProgress\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getOffRoute](./TripStatus.md#getOffRoute\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getOffRouteOffGrid](./TripStatus.md#getOffRouteOffGrid\(\))()` |  |
        | `final [NavigationStatus](../../../navigator/NavigationStatus.md)` | `[getNavigationStatus](./TripStatus.md#getNavigationStatus\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TripStatus

            ```
            TripStatus(Location enhancedLocation, List<Location> keyPoints, RouteProgress routeProgress, Boolean offRoute, Boolean offRouteOffGrid, NavigationStatus navigationStatus)
            ```

            **Parameters:**

            `enhancedLocation` - the user's location

            `keyPoints` - list of predicted locations.

            `routeProgress` - RouteProgress is progress information

            `offRoute` - *true* if user is off-route, *false* otherwise

    -   ### Method Detail

        -   #### getEnhancedLocation

            ```
             final Location getEnhancedLocation()
            ```

        -   #### getKeyPoints

            ```
             final List<Location> getKeyPoints()
            ```

        -   #### getRouteProgress

            ```
             final RouteProgress getRouteProgress()
            ```

        -   #### getOffRoute

            ```
             final Boolean getOffRoute()
            ```

        -   #### getOffRouteOffGrid

            ```
             final Boolean getOffRouteOffGrid()
            ```

        -   #### getNavigationStatus

            ```
             final NavigationStatus getNavigationStatus()
            ```
