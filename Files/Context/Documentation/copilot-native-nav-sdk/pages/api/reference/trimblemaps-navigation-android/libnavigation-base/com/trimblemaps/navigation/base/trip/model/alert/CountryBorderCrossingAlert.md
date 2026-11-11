---
title: "CountryBorderCrossingAlert"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/CountryBorderCrossingAlert.html"
fetched_at: "2026-11-03T23:56:16.519Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class CountryBorderCrossingAlert

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class CountryBorderCrossingAlert
    extends RouteAlert

    ```

    Route alert type that provides information about country border crossings on the route.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[CountryBorderCrossingAlert.Builder](./CountryBorderCrossingAlert.Builder.md)` | Use to create a new instance. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [CountryBorderCrossingAdminInfo](./CountryBorderCrossingAdminInfo.md)` | `[from](./CountryBorderCrossingAlert.md#from)` |  |
        | `private final [CountryBorderCrossingAdminInfo](./CountryBorderCrossingAdminInfo.md)` | `[to](./CountryBorderCrossingAlert.md#to)` |  |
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
        | `final [CountryBorderCrossingAdminInfo](./CountryBorderCrossingAdminInfo.md)` | `[getFrom](./CountryBorderCrossingAlert.md#getFrom\(\))()` |  |
        | `final [CountryBorderCrossingAdminInfo](./CountryBorderCrossingAdminInfo.md)` | `[getTo](./CountryBorderCrossingAlert.md#getTo\(\))()` |  |
        | `final [CountryBorderCrossingAlert.Builder](./CountryBorderCrossingAlert.Builder.md)` | `[toBuilder](./CountryBorderCrossingAlert.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./CountryBorderCrossingAlert.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./CountryBorderCrossingAlert.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./CountryBorderCrossingAlert.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class com.trimblemaps.navigation.base.trip.model.alert.RouteAlert

            `getAlertGeometry, getAlertType, getCoordinate, getDistance`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getFrom

            ```
             final CountryBorderCrossingAdminInfo getFrom()
            ```

        -   #### getTo

            ```
             final CountryBorderCrossingAdminInfo getTo()
            ```

        -   #### toBuilder

            ```
             final CountryBorderCrossingAlert.Builder toBuilder()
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
