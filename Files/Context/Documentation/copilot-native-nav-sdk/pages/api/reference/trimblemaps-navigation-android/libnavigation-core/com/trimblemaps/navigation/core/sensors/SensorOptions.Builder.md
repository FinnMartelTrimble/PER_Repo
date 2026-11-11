---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/sensors/SensorOptions.Builder.html"
fetched_at: "2026-11-03T23:55:04.726Z"
---

Package [com.trimblemaps.navigation.core.sensors](./package-summary.md)

## Class SensorOptions.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class SensorOptions.Builder

    ```

    Builder of [SensorOptions](./SensorOptions.md)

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
        | `[SensorOptions.Builder](#SensorOptions.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [SensorOptions.Builder](./SensorOptions.Builder.md)` | `[enableSensorTypes](./SensorOptions.Builder.md#enableSensorTypes\(java.util.Set\))([Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)> sensorTypes)` | Set a set of sensors that will be handled |
        | `final [SensorOptions.Builder](./SensorOptions.Builder.md)` | `[signalsPerSecond](./SensorOptions.Builder.md#signalsPerSecond\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) signalsPerSecond)` | Signals per second received from sensors |
        | `final [SensorOptions](./SensorOptions.md)` | `[build](./SensorOptions.Builder.md#build\(\))()` | Build a new instance of [SensorOptions](./SensorOptions.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SensorOptions.Builder

            ```
            SensorOptions.Builder()
            ```

    -   ### Method Detail

        -   #### enableSensorTypes

            ```
             final SensorOptions.Builder enableSensorTypes(Set<Integer> sensorTypes)
            ```

            Set a set of sensors that will be handled

            **Parameters:**

            `sensorTypes` - that will be handled

        -   #### signalsPerSecond

            ```
             final SensorOptions.Builder signalsPerSecond(Integer signalsPerSecond)
            ```

            Signals per second received from sensors

            **Parameters:**

            `signalsPerSecond` - received from sensors

        -   #### build

            ```
             final SensorOptions build()
            ```

            Build a new instance of [SensorOptions](./SensorOptions.md)
