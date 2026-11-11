---
title: "TripObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/TripObserver.html"
fetched_at: "2026-11-03T23:53:43.012Z"
---

Package [com.trimblemaps.navigation.core](./package-summary.md)

## Interface TripObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface TripObserver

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onTripChanged](./TripObserver.md#onTripChanged\(\))()` |  |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onTripStatusChanged](./TripObserver.md#onTripStatusChanged\(com.trimblemaps.navigation.core.trip.model.TripStatus\))([TripStatus](./trip/model/TripStatus.md) newTripStatus)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onTripChanged

            ```
             abstract Unit onTripChanged()
            ```

        -   #### onTripStatusChanged

            ```
             abstract Unit onTripStatusChanged(TripStatus newTripStatus)
            ```
