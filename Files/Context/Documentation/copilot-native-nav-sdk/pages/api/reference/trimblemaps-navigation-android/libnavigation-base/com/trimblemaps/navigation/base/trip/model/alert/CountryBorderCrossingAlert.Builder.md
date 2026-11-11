---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/CountryBorderCrossingAlert.Builder.html"
fetched_at: "2026-11-03T23:55:37.831Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class CountryBorderCrossingAlert.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class CountryBorderCrossingAlert.Builder

    ```

    Use to create a new instance.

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
        | `[CountryBorderCrossingAlert.Builder](#CountryBorderCrossingAlert.Builder\(com.trimblemaps.geojson.Point,java.lang.Double\))(Point coordinate, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [CountryBorderCrossingAlert.Builder](./CountryBorderCrossingAlert.Builder.md)` | `[alertGeometry](./CountryBorderCrossingAlert.Builder.md#alertGeometry\(com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry\))([RouteAlertGeometry](./RouteAlertGeometry.md) alertGeometry)` | Add optional geometry if the alert has a length. |
        | `final [CountryBorderCrossingAlert.Builder](./CountryBorderCrossingAlert.Builder.md)` | `[from](./CountryBorderCrossingAlert.Builder.md#from\(com.trimblemaps.navigation.base.trip.model.alert.CountryBorderCrossingAdminInfo\))([CountryBorderCrossingAdminInfo](./CountryBorderCrossingAdminInfo.md) from)` | Add the origin administrative info when crossing the country border. |
        | `final [CountryBorderCrossingAlert.Builder](./CountryBorderCrossingAlert.Builder.md)` | `[to](./CountryBorderCrossingAlert.Builder.md#to\(com.trimblemaps.navigation.base.trip.model.alert.CountryBorderCrossingAdminInfo\))([CountryBorderCrossingAdminInfo](./CountryBorderCrossingAdminInfo.md) to)` | Add the destination administrative info when crossing the country border. |
        | `final [CountryBorderCrossingAlert](./CountryBorderCrossingAlert.md)` | `[build](./CountryBorderCrossingAlert.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### CountryBorderCrossingAlert.Builder

            ```
            CountryBorderCrossingAlert.Builder(Point coordinate, Double distance)
            ```

    -   ### Method Detail

        -   #### alertGeometry

            ```
             final CountryBorderCrossingAlert.Builder alertGeometry(RouteAlertGeometry alertGeometry)
            ```

            Add optional geometry if the alert has a length.

        -   #### from

            ```
             final CountryBorderCrossingAlert.Builder from(CountryBorderCrossingAdminInfo from)
            ```

            Add the origin administrative info when crossing the country border.

        -   #### to

            ```
             final CountryBorderCrossingAlert.Builder to(CountryBorderCrossingAdminInfo to)
            ```

            Add the destination administrative info when crossing the country border.

        -   #### build

            ```
             final CountryBorderCrossingAlert build()
            ```

            Build the object instance.
