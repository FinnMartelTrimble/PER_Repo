---
title: "Package com.trimblemaps.navigation.core.replay.history"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/package-summary.html"
fetched_at: "2026-11-03T23:38:52.370Z"
---

# Package com.trimblemaps.navigation.core.replay.history

See: [Description](#overview_description)

-   **Class Summary**

    | Class | Description |
    | --- | --- |
    | [ReplayEvents](./ReplayEvents.md) | Replay event that mapped from [ReplayHistoryDTO](./ReplayHistoryDTO.md) or created on your own. |
    | [ReplayEventGetStatus](./ReplayEventGetStatus.md) | The getStatus event from history. |
    | [ReplayEventUpdateLocation](./ReplayEventUpdateLocation.md) | Location event for replaying device GPS and Fused locations providers |
    | [ReplayEventLocation](./ReplayEventLocation.md) | Location data for replaying position. |
    | [ReplaySetRoute](./ReplaySetRoute.md) | Route data for replaying when a route is set. |
    | [ReplayHistoryDTO](./ReplayHistoryDTO.md) | Data representation of the string given by [TrimbleMapsNavigation.retrieveHistory](../../TrimbleMapsNavigation.md#retrieveHistory\(\)). |
    | [ReplayHistoryMapper](./ReplayHistoryMapper.md) | This class is responsible for creating [ReplayEvents](./ReplayEvents.md) from history data. |

-   **Interface Summary**

    | Interface | Description |
    | --- | --- |
    | [ReplayEventBase](./ReplayEventBase.md) | Base interface event for ReplayEvent. |
    | [ReplayEventsObserver](./ReplayEventsObserver.md) | Used to observe events replayed by the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md) |
    | [CustomEventMapper](./CustomEventMapper.md) | Additional mapper that can be used with [ReplayHistoryMapper](./ReplayHistoryMapper.md). |
