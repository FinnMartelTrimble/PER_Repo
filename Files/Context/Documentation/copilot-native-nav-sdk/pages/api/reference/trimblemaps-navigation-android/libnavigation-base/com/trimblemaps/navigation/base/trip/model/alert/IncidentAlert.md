---
title: "IncidentAlert"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/IncidentAlert.html"
fetched_at: "2026-11-03T23:56:18.138Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class IncidentAlert

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class IncidentAlert
    extends RouteAlert

    ```

    Incident alert provides information about incidents on a way like *congestion*, *mass transit*, etc. More types of incidents see [IncidentType](./IncidentType.md).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[IncidentAlert.Builder](./IncidentAlert.Builder.md)` | Use to create a new instance. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [IncidentInfo](./IncidentInfo.md)` | `[info](./IncidentAlert.md#info)` |  |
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
        | `final [IncidentInfo](./IncidentInfo.md)` | `[getInfo](./IncidentAlert.md#getInfo\(\))()` |  |
        | `final [IncidentAlert.Builder](./IncidentAlert.Builder.md)` | `[toBuilder](./IncidentAlert.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./IncidentAlert.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./IncidentAlert.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./IncidentAlert.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class com.trimblemaps.navigation.base.trip.model.alert.RouteAlert

            `getAlertGeometry, getAlertType, getCoordinate, getDistance`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getInfo

            ```
             final IncidentInfo getInfo()
            ```

        -   #### toBuilder

            ```
             final IncidentAlert.Builder toBuilder()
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
