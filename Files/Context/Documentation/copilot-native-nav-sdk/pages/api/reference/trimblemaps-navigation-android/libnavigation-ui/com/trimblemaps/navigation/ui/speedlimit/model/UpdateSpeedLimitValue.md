---
title: "UpdateSpeedLimitValue 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/speedlimit/model/UpdateSpeedLimitValue.html"
fetched_at: "2026-11-03T23:59:25.808Z"
---

Package [com.trimblemaps.navigation.ui.speedlimit.model](./package-summary.md)

## Class UpdateSpeedLimitValue

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class UpdateSpeedLimitValue

    ```

    Represents a speed limit update to be rendered.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[speedKPH](./UpdateSpeedLimitValue.md#speedKPH)` |  |
        | `private final SpeedLimitUnit` | `[speedUnit](./UpdateSpeedLimitValue.md#speedUnit)` |  |
        | `private final SpeedLimitSign` | `[signFormat](./UpdateSpeedLimitValue.md#signFormat)` |  |
        | `private final ValueFormatter<[UpdateSpeedLimitValue](./UpdateSpeedLimitValue.md), [String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[speedLimitFormatter](./UpdateSpeedLimitValue.md#speedLimitFormatter)` |  |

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
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getSpeedKPH](./UpdateSpeedLimitValue.md#getSpeedKPH\(\))()` | Int speed in kilometers per hour |
        | `final SpeedLimitUnit` | `[getSpeedUnit](./UpdateSpeedLimitValue.md#getSpeedUnit\(\))()` | SpeedLimitUnit speed limit unit. |
        | `final SpeedLimitSign` | `[getSignFormat](./UpdateSpeedLimitValue.md#getSignFormat\(\))()` | SpeedLimitSign speed limti sign |
        | `final ValueFormatter<[UpdateSpeedLimitValue](./UpdateSpeedLimitValue.md), [String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[getSpeedLimitFormatter](./UpdateSpeedLimitValue.md#getSpeedLimitFormatter\(\))()` | ValueFormatter |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getSpeedKPH

            ```
             final Integer getSpeedKPH()
            ```

            Int speed in kilometers per hour

        -   #### getSpeedUnit

            ```
             final SpeedLimitUnit getSpeedUnit()
            ```

            SpeedLimitUnit speed limit unit.

        -   #### getSignFormat

            ```
             final SpeedLimitSign getSignFormat()
            ```

            SpeedLimitSign speed limti sign

        -   #### getSpeedLimitFormatter

            ```
             final ValueFormatter<UpdateSpeedLimitValue, String> getSpeedLimitFormatter()
            ```

            ValueFormatter
