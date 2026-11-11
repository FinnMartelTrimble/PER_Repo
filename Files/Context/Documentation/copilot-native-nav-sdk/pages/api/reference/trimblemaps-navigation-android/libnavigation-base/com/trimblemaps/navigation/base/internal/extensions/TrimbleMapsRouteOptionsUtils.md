---
title: "TrimbleMapsRouteOptionsUtils"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/internal/extensions/TrimbleMapsRouteOptionsUtils.html"
fetched_at: "2026-11-03T23:55:44.036Z"
---

Package [com.trimblemaps.navigation.base.internal.extensions](./package-summary.md)

## Class TrimbleMapsRouteOptionsUtils

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TrimbleMapsRouteOptionsUtils

    ```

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
        | `final static RouteOptions.Builder` | `[applyDefaultParams](./TrimbleMapsRouteOptionsUtils.md#applyDefaultParams\(com.trimblemaps.api.directions.v1.models.RouteOptions.Builder\))(RouteOptions.Builder $self)` | Applies default RouteOptions parameters to the RouteOptions builder |
        | `final static RouteOptions.Builder` | `[routeProfile](./TrimbleMapsRouteOptionsUtils.md#routeProfile\(com.trimblemaps.api.directions.v1.models.RouteOptions.Builder,com.trimblemaps.api.routingprofiles.v1.models.Profile\))(RouteOptions.Builder $self, Profile profile)` |  |
        | `final static RouteOptions.Builder` | `[coordinates](./TrimbleMapsRouteOptionsUtils.md#coordinates\(com.trimblemaps.api.directions.v1.models.RouteOptions.Builder,com.trimblemaps.geojson.Point,java.util.List,com.trimblemaps.geojson.Point\))(RouteOptions.Builder $self, Point origin, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point> waypoints, Point destination)` | Takes a list of Points and correctly adds them as waypoints in the correct order. |
        | `final static RouteOptions.Builder` | `[coordinates](./TrimbleMapsRouteOptionsUtils.md#coordinates\(com.trimblemaps.api.directions.v1.models.RouteOptions.Builder,com.trimblemaps.geojson.Point,java.util.List,com.trimblemaps.geojson.Point\))(RouteOptions.Builder $self, Point origin, Point destination)` | Takes a list of Points and correctly adds them as waypoints in the correct order. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### applyDefaultParams

            ```
             final static RouteOptions.Builder applyDefaultParams(RouteOptions.Builder $self)
            ```

            Applies default RouteOptions parameters to the RouteOptions builder

        -   #### routeProfile

            ```
             final static RouteOptions.Builder routeProfile(RouteOptions.Builder $self, Profile profile)
            ```

        -   #### coordinates

            ```
             final static RouteOptions.Builder coordinates(RouteOptions.Builder $self, Point origin, List<Point> waypoints, Point destination)
            ```

            Takes a list of Points and correctly adds them as waypoints in the correct order.

            **Parameters:**

            `origin` - Point

            `waypoints` - List?

            `destination` - Point

        -   #### coordinates

            ```
             final static RouteOptions.Builder coordinates(RouteOptions.Builder $self, Point origin, Point destination)
            ```

            Takes a list of Points and correctly adds them as waypoints in the correct order.

            **Parameters:**

            `origin` - Point

            `destination` - Point
