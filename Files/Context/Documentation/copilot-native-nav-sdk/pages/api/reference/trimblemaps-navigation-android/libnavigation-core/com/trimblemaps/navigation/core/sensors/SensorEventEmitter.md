---
title: "SensorEventEmitter 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/sensors/SensorEventEmitter.html"
fetched_at: "2026-11-03T23:54:14.115Z"
---

Package [com.trimblemaps.navigation.core.sensors](./package-summary.md)

## Class SensorEventEmitter

-   **All Implemented Interfaces:**

    `android.hardware.SensorEventListener`

    * * *

    ```
    public final class SensorEventEmitter
     implements SensorEventListener

    ```

    This class makes it simple to register listeners to the [SensorManager](https://developer.android.com/reference/kotlin/android/hardware/SensorManager.html). Use [start](./SensorEventEmitter.md#start\(com.trimblemaps.navigation.core.sensors.SensorOptions,kotlin.jvm.functions.Function1\)) to register and pass the [SensorEvent](https://developer.android.com/reference/kotlin/android/hardware/SensorEvent.html)s to TrimbleMapsNavigation.updateSensorEvent.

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
        | `[SensorEventEmitter](#SensorEventEmitter\(android.hardware.SensorManager\))([SensorManager](https://developer.android.com/reference/kotlin/android/hardware/SensorManager.html) sensorManager)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[start](./SensorEventEmitter.md#start\(com.trimblemaps.navigation.core.sensors.SensorOptions,kotlin.jvm.functions.Function1\))([SensorOptions](./SensorOptions.md) sensorOptions, Function1<[SensorEvent](https://developer.android.com/reference/kotlin/android/hardware/SensorEvent.html), [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)> eventEmitter)` | Register to the SensorManager and emit the SensorEvents. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[stop](./SensorEventEmitter.md#stop\(\))()` | Unregister from the SensorManager and stop emitting SensorEvents |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onSensorChanged](./SensorEventEmitter.md#onSensorChanged\(android.hardware.SensorEvent\))([SensorEvent](https://developer.android.com/reference/kotlin/android/hardware/SensorEvent.html) event)` | Called when there is a new sensor event. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onAccuracyChanged](./SensorEventEmitter.md#onAccuracyChanged\(android.hardware.Sensor,java.lang.Integer\))([Sensor](https://developer.android.com/reference/kotlin/android/hardware/Sensor.html) sensor, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) accuracy)` | Called when the accuracy of the registered sensor has changed. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SensorEventEmitter

            ```
            SensorEventEmitter(SensorManager sensorManager)
            ```

            **Parameters:**

            `sensorManager` - [SensorManager](https://developer.android.com/reference/kotlin/android/hardware/SensorManager.html)

    -   ### Method Detail

        -   #### start

            ```
             final Unit start(SensorOptions sensorOptions, Function1<SensorEvent, Unit> eventEmitter)
            ```

            Register to the SensorManager and emit the SensorEvents.

            **Parameters:**

            `sensorOptions` - determines which sensors and at what rate

            `eventEmitter` - callback for every event emitted

        -   #### stop

            ```
             final Unit stop()
            ```

            Unregister from the SensorManager and stop emitting SensorEvents

        -   #### onSensorChanged

            ```
             Unit onSensorChanged(SensorEvent event)
            ```

            Called when there is a new sensor event. Note that "on changed" is somewhat of a misnomer, as this will also be called if we have a new reading from a sensor with the exact same sensor values (but a newer timestamp).

        -   #### onAccuracyChanged

            ```
             Unit onAccuracyChanged(Sensor sensor, Integer accuracy)
            ```

            Called when the accuracy of the registered sensor has changed. Unlike onSensorChanged(), this is only called when this accuracy value changes.
