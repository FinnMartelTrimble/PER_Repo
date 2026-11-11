---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/RouteAlertGeometry.Builder.html"
fetched_at: "2026-11-03T23:56:50.845Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class RouteAlertGeometry.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteAlertGeometry.Builder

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
        | `[RouteAlertGeometry.Builder](#RouteAlertGeometry.Builder\(java.lang.Double,com.trimblemaps.geojson.Point,java.lang.Integer,com.trimblemaps.geojson.Point,java.lang.Integer\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) length, Point startCoordinate, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) startGeometryIndex, Point endCoordinate, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) endGeometryIndex)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RouteAlertGeometry](./RouteAlertGeometry.md)` | `[build](./RouteAlertGeometry.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteAlertGeometry.Builder

            ```
            RouteAlertGeometry.Builder(Double length, Point startCoordinate, Integer startGeometryIndex, Point endCoordinate, Integer endGeometryIndex)
            ```

    -   ### Method Detail

        -   #### build

            ```
             final RouteAlertGeometry build()
            ```

            Build the object instance.
