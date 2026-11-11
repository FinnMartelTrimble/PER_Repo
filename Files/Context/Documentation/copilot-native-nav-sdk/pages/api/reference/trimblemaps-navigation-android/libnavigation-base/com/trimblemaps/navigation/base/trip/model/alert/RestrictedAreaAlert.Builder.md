---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/RestrictedAreaAlert.Builder.html"
fetched_at: "2026-11-03T23:55:41.027Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class RestrictedAreaAlert.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RestrictedAreaAlert.Builder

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
        | `[RestrictedAreaAlert.Builder](#RestrictedAreaAlert.Builder\(com.trimblemaps.geojson.Point,java.lang.Double\))(Point coordinate, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RestrictedAreaAlert.Builder](./RestrictedAreaAlert.Builder.md)` | `[alertGeometry](./RestrictedAreaAlert.Builder.md#alertGeometry\(com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry\))([RouteAlertGeometry](./RouteAlertGeometry.md) alertGeometry)` | Add optional geometry if the alert has a length. |
        | `final [RestrictedAreaAlert](./RestrictedAreaAlert.md)` | `[build](./RestrictedAreaAlert.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RestrictedAreaAlert.Builder

            ```
            RestrictedAreaAlert.Builder(Point coordinate, Double distance)
            ```

    -   ### Method Detail

        -   #### alertGeometry

            ```
             final RestrictedAreaAlert.Builder alertGeometry(RouteAlertGeometry alertGeometry)
            ```

            Add optional geometry if the alert has a length.

        -   #### build

            ```
             final RestrictedAreaAlert build()
            ```

            Build the object instance.
