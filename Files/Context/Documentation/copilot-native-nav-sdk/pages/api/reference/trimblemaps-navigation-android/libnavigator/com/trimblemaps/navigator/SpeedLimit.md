---
title: "SpeedLimit"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/SpeedLimit.html"
fetched_at: "2026-11-04T00:01:25.743Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class SpeedLimit

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class SpeedLimit
     implements Serializable

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[speedKmph](./SpeedLimit.md#speedKmph)` |  |
        | `public final [SpeedLimitUnit](./SpeedLimitUnit.md)` | `[localeUnit](./SpeedLimit.md#localeUnit)` |  |
        | `public final [SpeedLimitSign](./SpeedLimitSign.md)` | `[localeSign](./SpeedLimit.md#localeSign)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[SpeedLimit](#SpeedLimit\(java.lang.Integer,com.trimblemaps.navigator.SpeedLimitUnit,com.trimblemaps.navigator.SpeedLimitSign,boolean\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) speedKmph, [SpeedLimitUnit](./SpeedLimitUnit.md) localeUnit, [SpeedLimitSign](./SpeedLimitSign.md) localeSign, boolean unlimited)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getSpeedKmph](./SpeedLimit.md#getSpeedKmph\(\))()` |  |
        | `[SpeedLimitUnit](./SpeedLimitUnit.md)` | `[getLocaleUnit](./SpeedLimit.md#getLocaleUnit\(\))()` |  |
        | `[SpeedLimitSign](./SpeedLimitSign.md)` | `[getLocaleSign](./SpeedLimit.md#getLocaleSign\(\))()` |  |
        | `boolean` | `[isUnlimited](./SpeedLimit.md#isUnlimited\(\))()` |  |
        | `boolean` | `[equals](./SpeedLimit.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./SpeedLimit.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./SpeedLimit.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SpeedLimit

            ```
            SpeedLimit(Integer speedKmph, SpeedLimitUnit localeUnit, SpeedLimitSign localeSign, boolean unlimited)
            ```

    -   ### Method Detail

        -   #### getSpeedKmph

            ```
            @Nullable() Integer getSpeedKmph()
            ```

        -   #### getLocaleUnit

            ```
            @NonNull() SpeedLimitUnit getLocaleUnit()
            ```

        -   #### getLocaleSign

            ```
            @NonNull() SpeedLimitSign getLocaleSign()
            ```

        -   #### isUnlimited

            ```
            @NonNull() boolean isUnlimited()
            ```

        -   #### equals

            ```
             boolean equals(Object object)
            ```

        -   #### hashCode

            ```
             int hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```
