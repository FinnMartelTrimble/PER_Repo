---
title: "ReplayRouteOptions 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/route/ReplayRouteOptions.html"
fetched_at: "2026-11-03T23:54:11.020Z"
---

Package [com.trimblemaps.navigation.core.replay.route](./package-summary.md)

## Class ReplayRouteOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ReplayRouteOptions

    ```

    Replay route simulates a driver on a direction route. These options allow you to control the behavior of that driver.

    Note that the default values are recommended because they have been tested.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[ReplayRouteOptions.Builder](./ReplayRouteOptions.Builder.md)` | Used to build [ReplayRouteOptions](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/route/com/trimblemaps/navigation/core/replay/route/ReplayRouteOptions.html). |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[maxSpeedMps](./ReplayRouteOptions.md#maxSpeedMps)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[turnSpeedMps](./ReplayRouteOptions.md#turnSpeedMps)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[uTurnSpeedMps](./ReplayRouteOptions.md#uTurnSpeedMps)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[maxAcceleration](./ReplayRouteOptions.md#maxAcceleration)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[minAcceleration](./ReplayRouteOptions.md#minAcceleration)` |  |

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
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getMaxSpeedMps](./ReplayRouteOptions.md#getMaxSpeedMps\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getTurnSpeedMps](./ReplayRouteOptions.md#getTurnSpeedMps\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getUTurnSpeedMps](./ReplayRouteOptions.md#getUTurnSpeedMps\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getMaxAcceleration](./ReplayRouteOptions.md#getMaxAcceleration\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getMinAcceleration](./ReplayRouteOptions.md#getMinAcceleration\(\))()` |  |
        | `final [ReplayRouteOptions.Builder](./ReplayRouteOptions.Builder.md)` | `[toBuilder](./ReplayRouteOptions.md#toBuilder\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./ReplayRouteOptions.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./ReplayRouteOptions.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./ReplayRouteOptions.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getMaxSpeedMps

            ```
             final Double getMaxSpeedMps()
            ```

        -   #### getTurnSpeedMps

            ```
             final Double getTurnSpeedMps()
            ```

        -   #### getUTurnSpeedMps

            ```
             final Double getUTurnSpeedMps()
            ```

        -   #### getMaxAcceleration

            ```
             final Double getMaxAcceleration()
            ```

        -   #### getMinAcceleration

            ```
             final Double getMinAcceleration()
            ```

        -   #### toBuilder

            ```
             final ReplayRouteOptions.Builder toBuilder()
            ```

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.
