---
title: "MetricsObserver"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/metrics/MetricsObserver.html"
fetched_at: "2026-11-03T23:56:01.247Z"
---

Package [com.trimblemaps.navigation.base.metrics](./package-summary.md)

## Interface MetricsObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface MetricsObserver

    ```

    Interface for observe metric events handled.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onMetricUpdated](./MetricsObserver.md#onMetricUpdated\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) metricName, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) jsonStringData)` | Called when metric event handled by [MetricsReporter.addEvent](./MetricsReporter.md#addEvent\(com.trimblemaps.navigation.base.metrics.MetricEvent\)) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onMetricUpdated

            ```
             abstract Unit onMetricUpdated(String metricName, String jsonStringData)
            ```

            Called when metric event handled by [MetricsReporter.addEvent](./MetricsReporter.md#addEvent\(com.trimblemaps.navigation.base.metrics.MetricEvent\))

            **Parameters:**

            `metricName` - metric event name

            `jsonStringData` - metric data in JSON string representation
