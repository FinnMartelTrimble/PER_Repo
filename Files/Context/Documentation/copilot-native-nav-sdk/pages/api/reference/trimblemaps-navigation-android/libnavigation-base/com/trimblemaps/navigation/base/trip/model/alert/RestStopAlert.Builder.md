---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/RestStopAlert.Builder.html"
fetched_at: "2026-11-03T23:55:39.912Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class RestStopAlert.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RestStopAlert.Builder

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
        | `[RestStopAlert.Builder](#RestStopAlert.Builder\(com.trimblemaps.geojson.Point,java.lang.Double\))(Point coordinate, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RestStopAlert.Builder](./RestStopAlert.Builder.md)` | `[alertGeometry](./RestStopAlert.Builder.md#alertGeometry\(com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry\))([RouteAlertGeometry](./RouteAlertGeometry.md) alertGeometry)` | Add optional geometry if the alert has a length. |
        | `final [RestStopAlert.Builder](./RestStopAlert.Builder.md)` | `[restStopType](./RestStopAlert.Builder.md#restStopType\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) restStopType)` | Sets information about a rest stop. |
        | `final [RestStopAlert](./RestStopAlert.md)` | `[build](./RestStopAlert.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RestStopAlert.Builder

            ```
            RestStopAlert.Builder(Point coordinate, Double distance)
            ```

    -   ### Method Detail

        -   #### alertGeometry

            ```
             final RestStopAlert.Builder alertGeometry(RouteAlertGeometry alertGeometry)
            ```

            Add optional geometry if the alert has a length.

        -   #### restStopType

            ```
             final RestStopAlert.Builder restStopType(Integer restStopType)
            ```

            Sets information about a rest stop. See [RestStopType](./RestStopType.md).

        -   #### build

            ```
             final RestStopAlert build()
            ```

            Build the object instance.
