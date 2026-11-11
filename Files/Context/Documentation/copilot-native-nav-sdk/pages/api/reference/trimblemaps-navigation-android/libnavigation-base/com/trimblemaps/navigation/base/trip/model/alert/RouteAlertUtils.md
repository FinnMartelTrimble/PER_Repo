---
title: "RouteAlertUtils"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/RouteAlertUtils.html"
fetched_at: "2026-11-03T23:56:32.775Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class RouteAlertUtils

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteAlertUtils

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
        | `final static LineString` | `[toLineString](./RouteAlertUtils.md#toLineString\(com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry,com.trimblemaps.api.directions.v1.models.DirectionsRoute,java.lang.Integer\))([RouteAlertGeometry](./RouteAlertGeometry.md) $self, DirectionsRoute directionsRoute, @[IntRange](https://developer.android.com/reference/kotlin/androidx/annotation/IntRange.html)(from = 5, to = 6) [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) precision)` | Returns a LineString geometry of the alert. |
        | `final static LineString` | `[toLineString](./RouteAlertUtils.md#toLineString\(com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry,com.trimblemaps.geojson.LineString\))([RouteAlertGeometry](./RouteAlertGeometry.md) $self, LineString routeLineString)` | Returns a LineString geometry of the alert. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### toLineString

            ```
             final static LineString toLineString(RouteAlertGeometry $self, DirectionsRoute directionsRoute, @IntRange(from = 5, to = 6) Integer precision)
            ```

            Returns a LineString geometry of the alert.

            **Parameters:**

            `directionsRoute` - the original route that this alert is a part of.

            `precision` - precision of the polyline encoding.

        -   #### toLineString

            ```
             final static LineString toLineString(RouteAlertGeometry $self, LineString routeLineString)
            ```

            Returns a LineString geometry of the alert.

            **Parameters:**

            `routeLineString` - line-string of the original route that this alert is a part of.
