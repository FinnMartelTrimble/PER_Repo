---
title: "SensorData"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/SensorData.html"
fetched_at: "2026-11-04T00:01:25.018Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class SensorData

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class SensorData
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
        | `public final [SensorType](./SensorType.md)` | `[sensorType](./SensorData.md#sensorType)` |  |
        | `public final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[timestamp](./SensorData.md#timestamp)` |  |
        | `public final long` | `[elapsedTimeNanos](./SensorData.md#elapsedTimeNanos)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[values](./SensorData.md#values)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[SensorData](#SensorData\(com.trimblemaps.navigator.SensorType,java.util.Date,long,java.util.List\))([SensorType](./SensorType.md) sensorType, [Date](https://developer.android.com/reference/kotlin/java/util/Date.html) timestamp, long elapsedTimeNanos, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)> values)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[SensorType](./SensorType.md)` | `[getSensorType](./SensorData.md#getSensorType\(\))()` |  |
        | `[Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getTimestamp](./SensorData.md#getTimestamp\(\))()` |  |
        | `long` | `[getElapsedTimeNanos](./SensorData.md#getElapsedTimeNanos\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[getValues](./SensorData.md#getValues\(\))()` |  |
        | `boolean` | `[equals](./SensorData.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./SensorData.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./SensorData.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SensorData

            ```
            SensorData(SensorType sensorType, Date timestamp, long elapsedTimeNanos, List<Float> values)
            ```

    -   ### Method Detail

        -   #### getSensorType

            ```
            @NonNull() SensorType getSensorType()
            ```

        -   #### getTimestamp

            ```
            @NonNull() Date getTimestamp()
            ```

        -   #### getElapsedTimeNanos

            ```
             long getElapsedTimeNanos()
            ```

        -   #### getValues

            ```
            @NonNull() List<Float> getValues()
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
