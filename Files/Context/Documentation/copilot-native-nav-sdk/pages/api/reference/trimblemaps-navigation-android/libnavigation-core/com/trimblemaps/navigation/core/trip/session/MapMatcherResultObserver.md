---
title: "MapMatcherResultObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/MapMatcherResultObserver.html"
fetched_at: "2026-11-03T23:54:31.800Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface MapMatcherResultObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface MapMatcherResultObserver

    ```

    Observer that gets notified whenever a new enhanced location is available.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNewMapMatcherResult](./MapMatcherResultObserver.md#onNewMapMatcherResult\(com.trimblemaps.navigation.core.trip.session.MapMatcherResult\))([MapMatcherResult](./MapMatcherResult.md) mapMatcherResult)` | Called whenever a new enhanced location is available. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNewMapMatcherResult

            ```
             abstract Unit onNewMapMatcherResult(MapMatcherResult mapMatcherResult)
            ```

            Called whenever a new enhanced location is available.

            **Parameters:**

            `mapMatcherResult` - details about the status of the enhanced location.
