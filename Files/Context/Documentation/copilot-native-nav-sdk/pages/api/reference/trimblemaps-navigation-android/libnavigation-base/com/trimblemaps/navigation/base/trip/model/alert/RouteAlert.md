---
title: "RouteAlert"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/RouteAlert.html"
fetched_at: "2026-11-03T23:56:25.404Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class RouteAlert

-   **All Implemented Interfaces:**

    * * *

    ```
    public abstract class RouteAlert

    ```

    Abstract class that serves as a base for all route alerts.

    Available alert types are:

    -   [TunnelEntranceAlert](./TunnelEntranceAlert.md)

    -   [CountryBorderCrossingAlert](./CountryBorderCrossingAlert.md)

    -   [TollCollectionAlert](./TollCollectionAlert.md)

    -   [RestStopAlert](./RestStopAlert.md)

    -   [RestrictedAreaAlert](./RestrictedAreaAlert.md)

    -   [IncidentAlert](./IncidentAlert.md)

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[alertType](./TunnelEntranceAlert.md#alertType)` |  |
        | `private final Point` | `[coordinate](./TunnelEntranceAlert.md#coordinate)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[distance](./TunnelEntranceAlert.md#distance)` |  |
        | `private final [RouteAlertGeometry](./RouteAlertGeometry.md)` | `[alertGeometry](./TunnelEntranceAlert.md#alertGeometry)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteAlert](#RouteAlert\(java.lang.Integer,com.trimblemaps.geojson.Point,java.lang.Double,com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) alertType, Point coordinate, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance, [RouteAlertGeometry](./RouteAlertGeometry.md) alertGeometry)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getAlertType](./TunnelEntranceAlert.md#getAlertType\(\))()` |  |
        | `final Point` | `[getCoordinate](./TunnelEntranceAlert.md#getCoordinate\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getDistance](./TunnelEntranceAlert.md#getDistance\(\))()` |  |
        | `final [RouteAlertGeometry](./RouteAlertGeometry.md)` | `[getAlertGeometry](./TunnelEntranceAlert.md#getAlertGeometry\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./RouteAlert.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./RouteAlert.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteAlert.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteAlert

            ```
            RouteAlert(Integer alertType, Point coordinate, Double distance, RouteAlertGeometry alertGeometry)
            ```

            **Parameters:**

            `alertType` - constant describing the alert type, see [RouteAlertType](./RouteAlertType.md).

            `coordinate` - location of the alert or its start point in case it has a length

            `distance` - distance to this alert since the start of the route

            `alertGeometry` - optional geometry details of the alert if it has a length

    -   ### Method Detail

        -   #### getAlertType

            ```
             final Integer getAlertType()
            ```

        -   #### getCoordinate

            ```
             final Point getCoordinate()
            ```

        -   #### getDistance

            ```
             final Double getDistance()
            ```

        -   #### getAlertGeometry

            ```
             final RouteAlertGeometry getAlertGeometry()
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
