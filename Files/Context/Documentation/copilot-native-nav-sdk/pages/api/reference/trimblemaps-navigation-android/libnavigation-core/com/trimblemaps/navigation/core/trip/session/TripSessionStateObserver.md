---
title: "TripSessionStateObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/TripSessionStateObserver.html"
fetched_at: "2026-11-03T23:54:39.623Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface TripSessionStateObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface TripSessionStateObserver

    ```

    Interface to provide opportunity to fetch TripSession state updates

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onSessionStateChanged](./TripSessionStateObserver.md#onSessionStateChanged\(com.trimblemaps.navigation.core.trip.session.TripSessionState\))([TripSessionState](./TripSessionState.md) tripSessionState)` | Called whenever TripSession state has changed like `Start/Stop session` |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onSessionStateChanged

            ```
             abstract Unit onSessionStateChanged(TripSessionState tripSessionState)
            ```

            Called whenever TripSession state has changed like `Start/Stop session`
