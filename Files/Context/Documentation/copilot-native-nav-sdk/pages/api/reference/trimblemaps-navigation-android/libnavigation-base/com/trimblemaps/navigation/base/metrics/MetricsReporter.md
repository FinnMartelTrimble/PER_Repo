---
title: "MetricsReporter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/metrics/MetricsReporter.html"
fetched_at: "2026-11-03T23:55:35.301Z"
---

Package [com.trimblemaps.navigation.base.metrics](./package-summary.md)

## Interface MetricsReporter

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface MetricsReporter

    ```

    Defines API for handling metric events.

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

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[addEvent](./MetricsReporter.md#addEvent\(com.trimblemaps.navigation.base.metrics.MetricEvent\))([MetricEvent](./MetricEvent.md) metricEvent)` | Adds an event to the metrics reporter when this event occurs. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setMetricsObserver](./MetricsReporter.md#setMetricsObserver\(com.trimblemaps.navigation.base.metrics.MetricsObserver\))([MetricsObserver](./MetricsObserver.md) metricsObserver)` | Adds an observer that will be triggered when a metric event is handled |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[removeObserver](./MetricsReporter.md#removeObserver\(\))()` | Remove metrics observer |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### addEvent

            ```
             abstract Unit addEvent(MetricEvent metricEvent)
            ```

            Adds an event to the metrics reporter when this event occurs.

            **Parameters:**

            `metricEvent` - event that should be handled

        -   #### setMetricsObserver

            ```
             abstract Unit setMetricsObserver(MetricsObserver metricsObserver)
            ```

            Adds an observer that will be triggered when a metric event is handled

            **Parameters:**

            `metricsObserver` - the [MetricsObserver](./MetricsObserver.md) that is called when a new metric event is triggered

        -   #### removeObserver

            ```
             abstract Unit removeObserver()
            ```

            Remove metrics observer
