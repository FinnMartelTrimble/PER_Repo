---
title: "RouteAlertGeometry"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/RouteAlertGeometry.html"
fetched_at: "2026-11-03T23:56:25.984Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class RouteAlertGeometry

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteAlertGeometry

    ```

    Describes the geometry of a [RouteAlert](./RouteAlert.md) that has a length.

    Use LineString.fromPolyline with DirectionsRoute.geometry and the precision argument that was used when requesting the route (RouteOptions.Builder.geometries) to decode the route. When decoded, you can find the geometry of the alert using the `startGeometryIndex` and `endGeometryIndex` values as arguments for LineString.coordinates. This sublist of coordinates can be used to create and draw the geometry with LineString.fromLngLats.

    Also see RouteAlertGeometry.toLineString extension which automates above.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[RouteAlertGeometry.Builder](./RouteAlertGeometry.Builder.md)` | Use to create a new instance. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[length](./RouteAlertGeometry.md#length)` |  |
        | `private final Point` | `[startCoordinate](./RouteAlertGeometry.md#startCoordinate)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[startGeometryIndex](./RouteAlertGeometry.md#startGeometryIndex)` |  |
        | `private final Point` | `[endCoordinate](./RouteAlertGeometry.md#endCoordinate)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[endGeometryIndex](./RouteAlertGeometry.md#endGeometryIndex)` |  |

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
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getLength](./RouteAlertGeometry.md#getLength\(\))()` |  |
        | `final Point` | `[getStartCoordinate](./RouteAlertGeometry.md#getStartCoordinate\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getStartGeometryIndex](./RouteAlertGeometry.md#getStartGeometryIndex\(\))()` |  |
        | `final Point` | `[getEndCoordinate](./RouteAlertGeometry.md#getEndCoordinate\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getEndGeometryIndex](./RouteAlertGeometry.md#getEndGeometryIndex\(\))()` |  |
        | `final [RouteAlertGeometry.Builder](./RouteAlertGeometry.Builder.md)` | `[toBuilder](./RouteAlertGeometry.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./RouteAlertGeometry.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./RouteAlertGeometry.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteAlertGeometry.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getLength

            ```
             final Double getLength()
            ```

        -   #### getStartCoordinate

            ```
             final Point getStartCoordinate()
            ```

        -   #### getStartGeometryIndex

            ```
             final Integer getStartGeometryIndex()
            ```

        -   #### getEndCoordinate

            ```
             final Point getEndCoordinate()
            ```

        -   #### getEndGeometryIndex

            ```
             final Integer getEndGeometryIndex()
            ```

        -   #### toBuilder

            ```
             final RouteAlertGeometry.Builder toBuilder()
            ```

            Transform this object into a builder to mutate the values.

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
