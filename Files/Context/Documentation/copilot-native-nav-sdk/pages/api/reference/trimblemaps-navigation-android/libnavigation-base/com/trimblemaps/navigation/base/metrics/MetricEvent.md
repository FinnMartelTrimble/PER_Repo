---
title: "MetricEvent"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/metrics/MetricEvent.html"
fetched_at: "2026-11-03T23:55:58.664Z"
---

Package [com.trimblemaps.navigation.base.metrics](./package-summary.md)

## Interface MetricEvent

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface MetricEvent

    ```

    An interface with types of metrics events that the SDK would send via Telemetry

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public @interface` | `[MetricEvent.Metric](./MetricEvent.Metric.md)` | [MetricEvent](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/metrics/com/trimblemaps/navigation/base/metrics/MetricEvent.html) names scope |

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
        | `abstract [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toJson](./MetricEvent.md#toJson\(com.google.gson.Gson\))(Gson gson)` | Present [MetricEvent](./MetricEvent.md) as Json string |
        | `abstract [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getMetricName](./MetricEvent.md#getMetricName\(\))()` | Name of [MetricEvent](./MetricEvent.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### toJson

            ```
             abstract String toJson(Gson gson)
            ```

            Present [MetricEvent](./MetricEvent.md) as Json string

            **Parameters:**

            `gson` - Gson

        -   #### getMetricName

            ```
             abstract String getMetricName()
            ```

            Name of [MetricEvent](./MetricEvent.md)
