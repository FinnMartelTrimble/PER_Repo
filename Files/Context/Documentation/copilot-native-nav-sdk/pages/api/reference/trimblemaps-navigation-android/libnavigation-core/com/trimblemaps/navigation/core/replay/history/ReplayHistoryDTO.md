---
title: "ReplayHistoryDTO 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplayHistoryDTO.html"
fetched_at: "2026-11-03T23:54:06.477Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Class ReplayHistoryDTO

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ReplayHistoryDTO

    ```

    Data representation of the string given by [TrimbleMapsNavigation.retrieveHistory](../../TrimbleMapsNavigation.md#retrieveHistory\(\)). If you'd like to add a custom event, add it to [events](./ReplayHistoryDTO.md#events) and pass a [CustomEventMapper](./CustomEventMapper.md) to the [ReplayHistoryMapper](./ReplayHistoryMapper.md).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[historyVersion](./ReplayHistoryDTO.md#historyVersion)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[version](./ReplayHistoryDTO.md#version)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Object](https://developer.android.com/reference/kotlin/java/lang/Object.html)>` | `[events](./ReplayHistoryDTO.md#events)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ReplayHistoryDTO](#ReplayHistoryDTO\(java.lang.String,java.lang.String,java.util.List\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) historyVersion, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) version, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Object](https://developer.android.com/reference/kotlin/java/lang/Object.html)> events)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getHistoryVersion](./ReplayHistoryDTO.md#getHistoryVersion\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getVersion](./ReplayHistoryDTO.md#getVersion\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Object](https://developer.android.com/reference/kotlin/java/lang/Object.html)>` | `[getEvents](./ReplayHistoryDTO.md#getEvents\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayHistoryDTO

            ```
            ReplayHistoryDTO(String historyVersion, String version, List<Object> events)
            ```

            **Parameters:**

            `historyVersion` - version of the events supported: 1.0.

            `version` - version of the navigator library

            `events` - navigation events to replay

    -   ### Method Detail

        -   #### getHistoryVersion

            ```
             final String getHistoryVersion()
            ```

        -   #### getVersion

            ```
             final String getVersion()
            ```

        -   #### getEvents

            ```
             final List<Object> getEvents()
            ```
