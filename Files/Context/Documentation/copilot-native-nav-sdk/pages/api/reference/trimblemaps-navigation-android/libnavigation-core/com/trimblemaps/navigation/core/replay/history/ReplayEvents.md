---
title: "ReplayEvents 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplayEvents.html"
fetched_at: "2026-11-03T23:53:59.298Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Class ReplayEvents

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ReplayEvents

    ```

    Replay event that mapped from [ReplayHistoryDTO](./ReplayHistoryDTO.md) or created on your own. Override this to support new or custom events. Each event can be replayed by the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](./ReplayEventBase.md)>` | `[events](./ReplayEvents.md#events)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ReplayEvents](#ReplayEvents\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](./ReplayEventBase.md)> events)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](./ReplayEventBase.md)>` | `[getEvents](./ReplayEvents.md#getEvents\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayEvents

            ```
            ReplayEvents(List<ReplayEventBase> events)
            ```

            **Parameters:**

            `events` - Assumes chronological order, index 0 moves to [List.size](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin.collections/-list/size.html) over time

    -   ### Method Detail

        -   #### getEvents

            ```
             final List<ReplayEventBase> getEvents()
            ```
