---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/arrival/ArrivalOptions.Builder.html"
fetched_at: "2026-11-03T23:53:34.136Z"
---

Package [com.trimblemaps.navigation.core.arrival](./package-summary.md)

## Class ArrivalOptions.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ArrivalOptions.Builder

    ```

    Build your [ArrivalOptions](./ArrivalOptions.md).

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
        | `[ArrivalOptions.Builder](#ArrivalOptions.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [ArrivalOptions.Builder](./ArrivalOptions.Builder.md)` | `[arrivalInSeconds](./ArrivalOptions.Builder.md#arrivalInSeconds\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) arriveInSeconds)` | (Recommended) Use time estimation for arrival, arrival is influenced by traffic conditions. |
        | `final [ArrivalOptions.Builder](./ArrivalOptions.Builder.md)` | `[arrivalInMeters](./ArrivalOptions.Builder.md#arrivalInMeters\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) arriveInMeters)` | Arrive when the estimated distance to a stop is less than or equal to this threshold. |
        | `final [ArrivalOptions](./ArrivalOptions.md)` | `[build](./ArrivalOptions.Builder.md#build\(\))()` | Build the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ArrivalOptions.Builder

            ```
            ArrivalOptions.Builder()
            ```

    -   ### Method Detail

        -   #### arrivalInSeconds

            ```
             final ArrivalOptions.Builder arrivalInSeconds(Double arriveInSeconds)
            ```

            (Recommended) Use time estimation for arrival, arrival is influenced by traffic conditions. Arrive when the estimated time to a stop is less than or equal to this threshold.

        -   #### arrivalInMeters

            ```
             final ArrivalOptions.Builder arrivalInMeters(Double arriveInMeters)
            ```

            Arrive when the estimated distance to a stop is less than or equal to this threshold.

        -   #### build

            ```
             final ArrivalOptions build()
            ```

            Build the object. If you want to disable this feature set *null* in [TrimbleMapsNavigation.setArrivalController](../TrimbleMapsNavigation.md#setArrivalController\(com.trimblemaps.navigation.core.arrival.ArrivalController\)).
