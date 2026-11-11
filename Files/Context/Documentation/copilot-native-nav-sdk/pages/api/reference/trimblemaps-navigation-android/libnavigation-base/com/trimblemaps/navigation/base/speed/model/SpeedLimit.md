---
title: "SpeedLimit"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/speed/model/SpeedLimit.html"
fetched_at: "2026-11-03T23:56:09.099Z"
---

Package [com.trimblemaps.navigation.base.speed.model](./package-summary.md)

## Class SpeedLimit

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class SpeedLimit

    ```

    Object that holds speed limit properties

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[speedKmph](./SpeedLimit.md#speedKmph)` |  |
        | `private final [SpeedLimitUnit](./SpeedLimitUnit.md)` | `[speedLimitUnit](./SpeedLimit.md#speedLimitUnit)` |  |
        | `private final [SpeedLimitSign](./SpeedLimitSign.md)` | `[speedLimitSign](./SpeedLimit.md#speedLimitSign)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[unlimited](./SpeedLimit.md#unlimited)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[SpeedLimit](#SpeedLimit\(java.lang.Integer,com.trimblemaps.navigation.base.speed.model.SpeedLimitUnit,com.trimblemaps.navigation.base.speed.model.SpeedLimitSign,java.lang.Boolean\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) speedKmph, [SpeedLimitUnit](./SpeedLimitUnit.md) speedLimitUnit, [SpeedLimitSign](./SpeedLimitSign.md) speedLimitSign, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) unlimited)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getSpeedKmph](./SpeedLimit.md#getSpeedKmph\(\))()` | speed limit in kilometers per hour (optional) |
        | `final [SpeedLimitUnit](./SpeedLimitUnit.md)` | `[getSpeedLimitUnit](./SpeedLimit.md#getSpeedLimitUnit\(\))()` | [SpeedLimitUnit](./SpeedLimitUnit.md) |
        | `final [SpeedLimitSign](./SpeedLimitSign.md)` | `[getSpeedLimitSign](./SpeedLimit.md#getSpeedLimitSign\(\))()` | [SpeedLimitSign](./SpeedLimitSign.md) |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getUnlimited](./SpeedLimit.md#getUnlimited\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SpeedLimit

            ```
            SpeedLimit(Integer speedKmph, SpeedLimitUnit speedLimitUnit, SpeedLimitSign speedLimitSign, Boolean unlimited)
            ```

    -   ### Method Detail

        -   #### getSpeedKmph

            ```
             final Integer getSpeedKmph()
            ```

            speed limit in kilometers per hour (optional)

        -   #### getSpeedLimitUnit

            ```
             final SpeedLimitUnit getSpeedLimitUnit()
            ```

            [SpeedLimitUnit](./SpeedLimitUnit.md)

        -   #### getSpeedLimitSign

            ```
             final SpeedLimitSign getSpeedLimitSign()
            ```

            [SpeedLimitSign](./SpeedLimitSign.md)

        -   #### getUnlimited

            ```
             final Boolean getUnlimited()
            ```
