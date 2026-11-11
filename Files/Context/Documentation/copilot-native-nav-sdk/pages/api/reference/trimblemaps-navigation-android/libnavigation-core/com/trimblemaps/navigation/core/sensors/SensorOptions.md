---
title: "SensorOptions 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/sensors/SensorOptions.html"
fetched_at: "2026-11-03T23:54:14.492Z"
---

Package [com.trimblemaps.navigation.core.sensors](./package-summary.md)

## Class SensorOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class SensorOptions

    ```

    Options for the [SensorEventEmitter](./SensorEventEmitter.md). Use this to decide which sensors are enabled and the frequency.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[SensorOptions.Builder](./SensorOptions.Builder.md)` | Builder of [SensorOptions](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/sensors/com/trimblemaps/navigation/core/sensors/SensorOptions.html) |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)>` | `[enableSensorTypes](./SensorOptions.md#enableSensorTypes)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[signalsPerSecond](./SensorOptions.md#signalsPerSecond)` |  |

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
        | `final [Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)>` | `[getEnableSensorTypes](./SensorOptions.md#getEnableSensorTypes\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getSignalsPerSecond](./SensorOptions.md#getSignalsPerSecond\(\))()` |  |
        | `final [SensorOptions.Builder](./SensorOptions.Builder.md)` | `[toBuilder](./SensorOptions.md#toBuilder\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./SensorOptions.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./SensorOptions.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./SensorOptions.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getEnableSensorTypes

            ```
             final Set<Integer> getEnableSensorTypes()
            ```

        -   #### getSignalsPerSecond

            ```
             final Integer getSignalsPerSecond()
            ```

        -   #### toBuilder

            ```
             final SensorOptions.Builder toBuilder()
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
