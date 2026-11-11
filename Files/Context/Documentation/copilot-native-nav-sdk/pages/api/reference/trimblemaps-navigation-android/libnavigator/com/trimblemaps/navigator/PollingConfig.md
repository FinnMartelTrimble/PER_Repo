---
title: "PollingConfig"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/PollingConfig.html"
fetched_at: "2026-11-04T00:01:08.540Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class PollingConfig

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class PollingConfig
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
        | `public [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[lookAhead](./PollingConfig.md#lookAhead)` |  |
        | `public [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[unconditionalPatience](./PollingConfig.md#unconditionalPatience)` |  |
        | `public [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[unconditionalInterval](./PollingConfig.md#unconditionalInterval)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[PollingConfig](#PollingConfig\(java.lang.Double,java.lang.Double,java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) lookAhead, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) unconditionalPatience, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) unconditionalInterval)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getLookAhead](./PollingConfig.md#getLookAhead\(\))()` |  |
        | `void` | `[setLookAhead](./PollingConfig.md#setLookAhead\(java.lang.Double\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) lookAhead)` |  |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getUnconditionalPatience](./PollingConfig.md#getUnconditionalPatience\(\))()` |  |
        | `void` | `[setUnconditionalPatience](./PollingConfig.md#setUnconditionalPatience\(java.lang.Double\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) unconditionalPatience)` |  |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getUnconditionalInterval](./PollingConfig.md#getUnconditionalInterval\(\))()` |  |
        | `void` | `[setUnconditionalInterval](./PollingConfig.md#setUnconditionalInterval\(java.lang.Double\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) unconditionalInterval)` |  |
        | `boolean` | `[equals](./PollingConfig.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./PollingConfig.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./PollingConfig.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### PollingConfig

            ```
            PollingConfig(Double lookAhead, Double unconditionalPatience, Double unconditionalInterval)
            ```

    -   ### Method Detail

        -   #### getLookAhead

            ```
            @Nullable() Double getLookAhead()
            ```

        -   #### setLookAhead

            ```
             void setLookAhead(@Nullable() Double lookAhead)
            ```

        -   #### getUnconditionalPatience

            ```
            @Nullable() Double getUnconditionalPatience()
            ```

        -   #### setUnconditionalPatience

            ```
             void setUnconditionalPatience(@Nullable() Double unconditionalPatience)
            ```

        -   #### getUnconditionalInterval

            ```
            @Nullable() Double getUnconditionalInterval()
            ```

        -   #### setUnconditionalInterval

            ```
             void setUnconditionalInterval(@Nullable() Double unconditionalInterval)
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
