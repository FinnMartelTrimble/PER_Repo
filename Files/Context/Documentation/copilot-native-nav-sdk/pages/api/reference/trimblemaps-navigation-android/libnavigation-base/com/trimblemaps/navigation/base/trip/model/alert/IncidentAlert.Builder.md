---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/IncidentAlert.Builder.html"
fetched_at: "2026-11-03T23:55:39.108Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class IncidentAlert.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class IncidentAlert.Builder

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
        | `[IncidentAlert.Builder](#IncidentAlert.Builder\(com.trimblemaps.geojson.Point,java.lang.Double\))(Point coordinate, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [IncidentAlert.Builder](./IncidentAlert.Builder.md)` | `[alertGeometry](./IncidentAlert.Builder.md#alertGeometry\(com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry\))([RouteAlertGeometry](./RouteAlertGeometry.md) alertGeometry)` | Add optional geometry if the alert has a length. |
        | `final [IncidentAlert.Builder](./IncidentAlert.Builder.md)` | `[info](./IncidentAlert.Builder.md#info\(com.trimblemaps.navigation.base.trip.model.alert.IncidentInfo\))([IncidentInfo](./IncidentInfo.md) incidentInfo)` | Incident alert info. |
        | `final [IncidentAlert](./IncidentAlert.md)` | `[build](./IncidentAlert.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### IncidentAlert.Builder

            ```
            IncidentAlert.Builder(Point coordinate, Double distance)
            ```

    -   ### Method Detail

        -   #### alertGeometry

            ```
             final IncidentAlert.Builder alertGeometry(RouteAlertGeometry alertGeometry)
            ```

            Add optional geometry if the alert has a length.

        -   #### info

            ```
             final IncidentAlert.Builder info(IncidentInfo incidentInfo)
            ```

            Incident alert info.

        -   #### build

            ```
             final IncidentAlert build()
            ```

            Build the object instance.
