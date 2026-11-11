---
title: "CustomEventMapper 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/CustomEventMapper.html"
fetched_at: "2026-11-03T23:54:06.829Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Interface CustomEventMapper

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface CustomEventMapper

    ```

    Additional mapper that can be used with [ReplayHistoryMapper](./ReplayHistoryMapper.md).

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
        | `abstract [ReplayEventBase](./ReplayEventBase.md)` | `[map](./CustomEventMapper.md#map\(java.lang.String,java.util.Map\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) eventType, [Map](https://developer.android.com/reference/kotlin/java/util/Map.html)<?, ?> properties)` | Override to map your own custom events from history files, into [ReplayEventBase](./ReplayEventBase.md) for the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### map

            ```
             abstract ReplayEventBase map(String eventType, Map<?, ?> properties)
            ```

            Override to map your own custom events from history files, into [ReplayEventBase](./ReplayEventBase.md) for the [TrimbleMapsReplayer](../TrimbleMapsReplayer.md)
