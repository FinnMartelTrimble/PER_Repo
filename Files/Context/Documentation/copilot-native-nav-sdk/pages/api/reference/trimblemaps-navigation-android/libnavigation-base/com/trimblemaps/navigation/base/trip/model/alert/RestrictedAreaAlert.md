---
title: "RestrictedAreaAlert"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/RestrictedAreaAlert.html"
fetched_at: "2026-11-03T23:56:24.262Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class RestrictedAreaAlert

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RestrictedAreaAlert
    extends RouteAlert

    ```

    Route alert type that provides information about restricted areas on the route.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[RestrictedAreaAlert.Builder](./RestrictedAreaAlert.Builder.md)` | Use to create a new instance. |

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

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RestrictedAreaAlert.Builder](./RestrictedAreaAlert.Builder.md)` | `[toBuilder](./RestrictedAreaAlert.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RestrictedAreaAlert.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class com.trimblemaps.navigation.base.trip.model.alert.RouteAlert

            `equals, getAlertGeometry, getAlertType, getCoordinate, getDistance, hashCode`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### toBuilder

            ```
             final RestrictedAreaAlert.Builder toBuilder()
            ```

            Transform this object into a builder to mutate the values.

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.
