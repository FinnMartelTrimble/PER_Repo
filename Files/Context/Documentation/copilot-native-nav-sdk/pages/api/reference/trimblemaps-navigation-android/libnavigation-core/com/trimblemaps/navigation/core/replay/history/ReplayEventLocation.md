---
title: "ReplayEventLocation 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/history/ReplayEventLocation.html"
fetched_at: "2026-11-03T23:54:03.150Z"
---

Package [com.trimblemaps.navigation.core.replay.history](./package-summary.md)

## Class ReplayEventLocation

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ReplayEventLocation

    ```

    Location data for replaying position.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[lon](./ReplayEventLocation.md#lon)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[lat](./ReplayEventLocation.md#lat)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[provider](./ReplayEventLocation.md#provider)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[time](./ReplayEventLocation.md#time)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[altitude](./ReplayEventLocation.md#altitude)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[accuracyHorizontal](./ReplayEventLocation.md#accuracyHorizontal)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[bearing](./ReplayEventLocation.md#bearing)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[speed](./ReplayEventLocation.md#speed)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ReplayEventLocation](#ReplayEventLocation\(java.lang.Double,java.lang.Double,java.lang.String,java.lang.Double,java.lang.Double,java.lang.Double,java.lang.Double,java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) lon, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) lat, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) provider, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) time, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) altitude, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) accuracyHorizontal, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) bearing, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) speed)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getLon](./ReplayEventLocation.md#getLon\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getLat](./ReplayEventLocation.md#getLat\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getProvider](./ReplayEventLocation.md#getProvider\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getTime](./ReplayEventLocation.md#getTime\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getAltitude](./ReplayEventLocation.md#getAltitude\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getAccuracyHorizontal](./ReplayEventLocation.md#getAccuracyHorizontal\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getBearing](./ReplayEventLocation.md#getBearing\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getSpeed](./ReplayEventLocation.md#getSpeed\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayEventLocation

            ```
            ReplayEventLocation(Double lon, Double lat, String provider, Double time, Double altitude, Double accuracyHorizontal, Double bearing, Double speed)
            ```

            **Parameters:**

            `lon` - longitude coordinate used for positioning

            `lat` - latitude coordinate used for positioning

            `provider` - String?

            `time` - Double?

            `altitude` - Double?

            `accuracyHorizontal` - Double?

            `bearing` - Double?

            `speed` - Double?

    -   ### Method Detail

        -   #### getLon

            ```
             final Double getLon()
            ```

        -   #### getLat

            ```
             final Double getLat()
            ```

        -   #### getProvider

            ```
             final String getProvider()
            ```

        -   #### getTime

            ```
             final Double getTime()
            ```

        -   #### getAltitude

            ```
             final Double getAltitude()
            ```

        -   #### getAccuracyHorizontal

            ```
             final Double getAccuracyHorizontal()
            ```

        -   #### getBearing

            ```
             final Double getBearing()
            ```

        -   #### getSpeed

            ```
             final Double getSpeed()
            ```
