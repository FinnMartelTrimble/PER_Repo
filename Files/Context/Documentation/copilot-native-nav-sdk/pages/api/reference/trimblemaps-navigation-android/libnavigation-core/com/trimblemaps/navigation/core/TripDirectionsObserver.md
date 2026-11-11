---
title: "TripDirectionsObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/TripDirectionsObserver.html"
fetched_at: "2026-11-03T23:53:43.743Z"
---

Package [com.trimblemaps.navigation.core](./package-summary.md)

## Interface TripDirectionsObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface TripDirectionsObserver

    ```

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

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onDirectionsChanged](./TripDirectionsObserver.md#onDirectionsChanged\(com.trimblemaps.api.directions.v1.models.DirectionsResponse\))(DirectionsResponse directions)` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onSelectedTripChanged](./TripDirectionsObserver.md#onSelectedTripChanged\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onDirectionsChanged

            ```
             Unit onDirectionsChanged(DirectionsResponse directions)
            ```

        -   #### onSelectedTripChanged

            ```
             Unit onSelectedTripChanged()
            ```
