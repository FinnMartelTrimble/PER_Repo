---
title: "ReplayEventsObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplayEventsObserver.html"
fetched_at: "2026-11-03T23:54:04.842Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Interface ReplayEventsObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface ReplayEventsObserver

    ```

    Used to observe events replayed by the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md)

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[replayEvents](./ReplayEventsObserver.md#replayEvents\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](./ReplayEventBase.md)> events)` | Called with all events that occurred within a time window during replay |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### replayEvents

            ```
             abstract Unit replayEvents(List<ReplayEventBase> events)
            ```

            Called with all events that occurred within a time window during replay

            **Parameters:**

            `events` - events in chronological order, index 0 being the oldest
