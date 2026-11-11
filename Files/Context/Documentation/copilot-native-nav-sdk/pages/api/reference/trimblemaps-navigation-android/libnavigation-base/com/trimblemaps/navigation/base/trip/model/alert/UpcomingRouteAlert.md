---
title: "UpcomingRouteAlert"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/UpcomingRouteAlert.html"
fetched_at: "2026-11-03T23:56:31.494Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class UpcomingRouteAlert

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class UpcomingRouteAlert

    ```

    Holds the route alert and the distance to the point where the alert occurs, or start an alert if it has length.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[UpcomingRouteAlert.Builder](./UpcomingRouteAlert.Builder.md)` | Use to create a new instance. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [RouteAlert](./RouteAlert.md)` | `[routeAlert](./UpcomingRouteAlert.md#routeAlert)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[distanceToStart](./UpcomingRouteAlert.md#distanceToStart)` |  |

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
        | `final [RouteAlert](./RouteAlert.md)` | `[getRouteAlert](./UpcomingRouteAlert.md#getRouteAlert\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getDistanceToStart](./UpcomingRouteAlert.md#getDistanceToStart\(\))()` |  |
        | `final [UpcomingRouteAlert.Builder](./UpcomingRouteAlert.Builder.md)` | `[toBuilder](./UpcomingRouteAlert.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./UpcomingRouteAlert.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./UpcomingRouteAlert.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./UpcomingRouteAlert.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getRouteAlert

            ```
             final RouteAlert getRouteAlert()
            ```

        -   #### getDistanceToStart

            ```
             final Double getDistanceToStart()
            ```

        -   #### toBuilder

            ```
             final UpcomingRouteAlert.Builder toBuilder()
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
