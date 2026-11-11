---
title: "TunnelEntranceAlert"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/TunnelEntranceAlert.html"
fetched_at: "2026-11-03T23:56:29.598Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class TunnelEntranceAlert

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TunnelEntranceAlert
    extends RouteAlert

    ```

    Route alert type that provides information about tunnels on the route.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[TunnelEntranceAlert.Builder](./TunnelEntranceAlert.Builder.md)` | Use to create a new instance. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [TunnelInfo](./TunnelInfo.md)` | `[info](./TunnelEntranceAlert.md#info)` |  |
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
        | `final [TunnelInfo](./TunnelInfo.md)` | `[getInfo](./TunnelEntranceAlert.md#getInfo\(\))()` |  |
        | `final [TunnelEntranceAlert.Builder](./TunnelEntranceAlert.Builder.md)` | `[toBuilder](./TunnelEntranceAlert.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./TunnelEntranceAlert.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./TunnelEntranceAlert.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./TunnelEntranceAlert.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class com.trimblemaps.navigation.base.trip.model.alert.RouteAlert

            `getAlertGeometry, getAlertType, getCoordinate, getDistance`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getInfo

            ```
             final TunnelInfo getInfo()
            ```

        -   #### toBuilder

            ```
             final TunnelEntranceAlert.Builder toBuilder()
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
