---
title: "ReplayEventUpdateLocation 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplayEventUpdateLocation.html"
fetched_at: "2026-11-03T23:54:02.726Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Class ReplayEventUpdateLocation

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.core.replay.history.ReplayEventBase`

    * * *

    ```
    public final class ReplayEventUpdateLocation
     implements ReplayEventBase

    ```

    Location event for replaying device GPS and Fused locations providers

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[eventTimestamp](./ReplayEventUpdateLocation.md#eventTimestamp)` |  |
        | `private final [ReplayEventLocation](./ReplayEventLocation.md)` | `[location](./ReplayEventUpdateLocation.md#location)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ReplayEventUpdateLocation](#ReplayEventUpdateLocation\(java.lang.Double,com.trimblemaps.navigation.core.replay.history.ReplayEventLocation\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) eventTimestamp, [ReplayEventLocation](./ReplayEventLocation.md) location)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getEventTimestamp](./ReplayEventUpdateLocation.md#getEventTimestamp\(\))()` |  |
        | `final [ReplayEventLocation](./ReplayEventLocation.md)` | `[getLocation](./ReplayEventUpdateLocation.md#getLocation\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayEventUpdateLocation

            ```
            ReplayEventUpdateLocation(Double eventTimestamp, ReplayEventLocation location)
            ```

            **Parameters:**

            `eventTimestamp` - timestamp of event in seconds

            `location` - [ReplayEventLocation](./ReplayEventLocation.md) location coordinates to be replayed

    -   ### Method Detail

        -   #### getEventTimestamp

            ```
             Double getEventTimestamp()
            ```

        -   #### getLocation

            ```
             final ReplayEventLocation getLocation()
            ```
