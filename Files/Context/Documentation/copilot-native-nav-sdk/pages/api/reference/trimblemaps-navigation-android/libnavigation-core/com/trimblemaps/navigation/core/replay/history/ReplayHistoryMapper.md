---
title: "ReplayHistoryMapper 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplayHistoryMapper.html"
fetched_at: "2026-11-03T23:54:08.634Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Class ReplayHistoryMapper

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ReplayHistoryMapper

    ```

    This class is responsible for creating [ReplayEvents](./ReplayEvents.md) from history data.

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
        | `[ReplayHistoryMapper](#ReplayHistoryMapper\(com.trimblemaps.navigation.core.replay.history.CustomEventMapper,com.trimblemaps.base.common.logger.Logger\))([CustomEventMapper](./CustomEventMapper.md) customEventMapper, Logger logger)` |  |
        | `[ReplayHistoryMapper](#ReplayHistoryMapper\(com.trimblemaps.navigation.core.replay.history.CustomEventMapper\))([CustomEventMapper](./CustomEventMapper.md) customEventMapper)` |  |
        | `[ReplayHistoryMapper](#ReplayHistoryMapper\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](./ReplayEventBase.md)>` | `[mapToReplayEvents](./ReplayHistoryMapper.md#mapToReplayEvents\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) historyData)` | Given raw json string return [ReplayEvents](./ReplayEvents.md) that can be given to a [TrimbleMapsReplayer](../TrimbleMapsReplayer.md) |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](./ReplayEventBase.md)>` | `[mapToReplayEvents](./ReplayHistoryMapper.md#mapToReplayEvents\(com.trimblemaps.navigation.core.replay.history.ReplayHistoryDTO\))([ReplayHistoryDTO](./ReplayHistoryDTO.md) historyDTO)` | Given [ReplayHistoryDTO](./ReplayHistoryDTO.md) return [ReplayEvents](./ReplayEvents.md) that can be given to a [TrimbleMapsReplayer](../TrimbleMapsReplayer.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayHistoryMapper

            ```
            ReplayHistoryMapper(CustomEventMapper customEventMapper, Logger logger)
            ```

            **Parameters:**

            `customEventMapper` - if you have added custom events to the replay history, include your own [CustomEventMapper](./CustomEventMapper.md) (optional)

            `logger` - interface for logging any events (optional)

        -   #### ReplayHistoryMapper

            ```
            ReplayHistoryMapper(CustomEventMapper customEventMapper)
            ```

            **Parameters:**

            `customEventMapper` - if you have added custom events to the replay history, include your own [CustomEventMapper](./CustomEventMapper.md) (optional)

        -   #### ReplayHistoryMapper

            ```
            ReplayHistoryMapper()
            ```

    -   ### Method Detail

        -   #### mapToReplayEvents

            ```
             final List<ReplayEventBase> mapToReplayEvents(String historyData)
            ```

            Given raw json string return [ReplayEvents](./ReplayEvents.md) that can be given to a [TrimbleMapsReplayer](../TrimbleMapsReplayer.md)

        -   #### mapToReplayEvents

            ```
             final List<ReplayEventBase> mapToReplayEvents(ReplayHistoryDTO historyDTO)
            ```

            Given [ReplayHistoryDTO](./ReplayHistoryDTO.md) return [ReplayEvents](./ReplayEvents.md) that can be given to a [TrimbleMapsReplayer](../TrimbleMapsReplayer.md)
