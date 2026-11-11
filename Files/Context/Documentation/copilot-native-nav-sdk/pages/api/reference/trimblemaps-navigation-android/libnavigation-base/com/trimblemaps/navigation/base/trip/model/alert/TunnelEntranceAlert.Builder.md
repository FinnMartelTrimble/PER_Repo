---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/TunnelEntranceAlert.Builder.html"
fetched_at: "2026-11-03T23:55:43.009Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class TunnelEntranceAlert.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TunnelEntranceAlert.Builder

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
        | `[TunnelEntranceAlert.Builder](#TunnelEntranceAlert.Builder\(com.trimblemaps.geojson.Point,java.lang.Double\))(Point coordinate, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [TunnelEntranceAlert.Builder](./TunnelEntranceAlert.Builder.md)` | `[alertGeometry](./TunnelEntranceAlert.Builder.md#alertGeometry\(com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry\))([RouteAlertGeometry](./RouteAlertGeometry.md) alertGeometry)` | Add optional geometry if the alert has a length. |
        | `final [TunnelEntranceAlert.Builder](./TunnelEntranceAlert.Builder.md)` | `[info](./TunnelEntranceAlert.Builder.md#info\(com.trimblemaps.navigation.base.trip.model.alert.TunnelInfo\))([TunnelInfo](./TunnelInfo.md) info)` | Add the tunnel info. |
        | `final [TunnelEntranceAlert](./TunnelEntranceAlert.md)` | `[build](./TunnelEntranceAlert.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TunnelEntranceAlert.Builder

            ```
            TunnelEntranceAlert.Builder(Point coordinate, Double distance)
            ```

    -   ### Method Detail

        -   #### alertGeometry

            ```
             final TunnelEntranceAlert.Builder alertGeometry(RouteAlertGeometry alertGeometry)
            ```

            Add optional geometry if the alert has a length.

        -   #### info

            ```
             final TunnelEntranceAlert.Builder info(TunnelInfo info)
            ```

            Add the tunnel info.

        -   #### build

            ```
             final TunnelEntranceAlert build()
            ```

            Build the object instance.
