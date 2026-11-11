---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/TollCollectionAlert.Builder.html"
fetched_at: "2026-11-03T23:55:41.795Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class TollCollectionAlert.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TollCollectionAlert.Builder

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
        | `[TollCollectionAlert.Builder](#TollCollectionAlert.Builder\(com.trimblemaps.geojson.Point,java.lang.Double\))(Point coordinate, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [TollCollectionAlert.Builder](./TollCollectionAlert.Builder.md)` | `[alertGeometry](./TollCollectionAlert.Builder.md#alertGeometry\(com.trimblemaps.navigation.base.trip.model.alert.RouteAlertGeometry\))([RouteAlertGeometry](./RouteAlertGeometry.md) alertGeometry)` | Add optional geometry if the alert has a length. |
        | `final [TollCollectionAlert.Builder](./TollCollectionAlert.Builder.md)` | `[tollCollectionType](./TollCollectionAlert.Builder.md#tollCollectionType\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) tollCollectionType)` | Sets information about a toll collection point. |
        | `final [TollCollectionAlert](./TollCollectionAlert.md)` | `[build](./TollCollectionAlert.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TollCollectionAlert.Builder

            ```
            TollCollectionAlert.Builder(Point coordinate, Double distance)
            ```

    -   ### Method Detail

        -   #### alertGeometry

            ```
             final TollCollectionAlert.Builder alertGeometry(RouteAlertGeometry alertGeometry)
            ```

            Add optional geometry if the alert has a length.

        -   #### tollCollectionType

            ```
             final TollCollectionAlert.Builder tollCollectionType(Integer tollCollectionType)
            ```

            Sets information about a toll collection point. See [TollCollectionType](./TollCollectionType.md).

        -   #### build

            ```
             final TollCollectionAlert build()
            ```

            Build the object instance.
