---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/IncidentCongestion.Builder.html"
fetched_at: "2026-11-03T23:56:50.018Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class IncidentCongestion.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class IncidentCongestion.Builder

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
        | `[IncidentCongestion.Builder](#IncidentCongestion.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [IncidentCongestion.Builder](./IncidentCongestion.Builder.md)` | `[value](./IncidentCongestion.Builder.md#value\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) value)` | Quantitative descriptor of congestion. |
        | `final [IncidentCongestion](./IncidentCongestion.md)` | `[build](./IncidentCongestion.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### IncidentCongestion.Builder

            ```
            IncidentCongestion.Builder()
            ```

    -   ### Method Detail

        -   #### value

            ```
             final IncidentCongestion.Builder value(Integer value)
            ```

            Quantitative descriptor of congestion. 0 to 100.

        -   #### build

            ```
             final IncidentCongestion build()
            ```

            Build the object instance.
