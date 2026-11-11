---
title: "ReplayEventGetStatus 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplayEventGetStatus.html"
fetched_at: "2026-11-03T23:54:01.372Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Class ReplayEventGetStatus

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.core.replay.history.ReplayEventBase`

    * * *

    ```
    public final class ReplayEventGetStatus
     implements ReplayEventBase

    ```

    The getStatus event from history. This may be deprecated soon but can be useful for comparing versions.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[eventTimestamp](./ReplayEventGetStatus.md#eventTimestamp)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ReplayEventGetStatus](#ReplayEventGetStatus\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) eventTimestamp)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getEventTimestamp](./ReplayEventGetStatus.md#getEventTimestamp\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayEventGetStatus

            ```
            ReplayEventGetStatus(Double eventTimestamp)
            ```

            **Parameters:**

            `eventTimestamp` - timestamp of event in seconds

    -   ### Method Detail

        -   #### getEventTimestamp

            ```
             Double getEventTimestamp()
            ```
