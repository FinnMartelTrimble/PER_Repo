---
title: "ReplayEventBase 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplayEventBase.html"
fetched_at: "2026-11-03T23:54:01.051Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Interface ReplayEventBase

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface ReplayEventBase

    ```

    Base interface event for ReplayEvent.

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
        | `abstract [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getEventTimestamp](./ReplayEventBase.md#getEventTimestamp\(\))()` | timestamp of event milliseconds |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getEventTimestamp

            ```
             abstract Double getEventTimestamp()
            ```

            timestamp of event milliseconds
