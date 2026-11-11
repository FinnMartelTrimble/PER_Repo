---
title: "TrimbleMapsMetricsReporter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-metrics/com/trimblemaps/navigation/metrics/TrimbleMapsMetricsReporter.html"
fetched_at: "2026-11-03T23:57:05.681Z"
---

Package [com.trimblemaps.navigation.metrics](./package-summary.md)

## Object TrimbleMapsMetricsReporter

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.base.metrics.MetricsReporter`

    * * *

    ```
    public class TrimbleMapsMetricsReporter
     implements MetricsReporter

    ```

    Default implementation of MetricsReporter interface.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [TrimbleMapsMetricsReporter](./TrimbleMapsMetricsReporter.md)` | `[INSTANCE](./TrimbleMapsMetricsReporter.md#INSTANCE)` |  |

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
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[init](./TrimbleMapsMetricsReporter.md#init\(android.content.Context,java.lang.String\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) userAgent)` | Initialize trimbleMapsTelemetry that need to send event to TrimbleMaps Telemetry server. |
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[toggleLogging](./TrimbleMapsMetricsReporter.md#toggleLogging\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isDebugLoggingEnabled)` | Toggle whether or not you'd like to log trimbleMapsTelemetry events. |
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[disable](./TrimbleMapsMetricsReporter.md#disable\(\))()` | Disables metrics reporting and ends trimbleMapsTelemetry session. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[addEvent](./TrimbleMapsMetricsReporter.md#addEvent\(com.trimblemaps.navigation.base.metrics.MetricEvent\))(MetricEvent metricEvent)` | Adds an event to the metrics reporter when this event occurs. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setMetricsObserver](./TrimbleMapsMetricsReporter.md#setMetricsObserver\(com.trimblemaps.navigation.base.metrics.MetricsObserver\))(MetricsObserver metricsObserver)` | Adds a MetricsObserver that will be triggered when a metric event is handled. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[removeObserver](./TrimbleMapsMetricsReporter.md#removeObserver\(\))()` | Remove the MetricsObserver. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### init

            ```
             final static Unit init(Context context, String userAgent)
            ```

            Initialize trimbleMapsTelemetry that need to send event to TrimbleMaps Telemetry server.

            **Parameters:**

            `context` - Android context

            `userAgent` - Use agent indicate source of metrics

        -   #### toggleLogging

            ```
             final static Unit toggleLogging(Boolean isDebugLoggingEnabled)
            ```

            Toggle whether or not you'd like to log trimbleMapsTelemetry events.

            **Parameters:**

            `isDebugLoggingEnabled` - true to enable logging, false to disable logging

        -   #### disable

            ```
             final static Unit disable()
            ```

            Disables metrics reporting and ends trimbleMapsTelemetry session. This method also removes metrics observer and stops background thread used for events dispatching.

        -   #### addEvent

            ```
             Unit addEvent(MetricEvent metricEvent)
            ```

            Adds an event to the metrics reporter when this event occurs.

        -   #### setMetricsObserver

            ```
             Unit setMetricsObserver(MetricsObserver metricsObserver)
            ```

            Adds a MetricsObserver that will be triggered when a metric event is handled.

        -   #### removeObserver

            ```
             Unit removeObserver()
            ```

            Remove the MetricsObserver.
