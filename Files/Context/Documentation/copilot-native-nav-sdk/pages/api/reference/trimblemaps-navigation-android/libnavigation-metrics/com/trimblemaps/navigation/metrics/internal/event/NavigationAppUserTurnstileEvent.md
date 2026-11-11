---
title: "NavigationAppUserTurnstileEvent"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-metrics/com/trimblemaps/navigation/metrics/internal/event/NavigationAppUserTurnstileEvent.html"
fetched_at: "2026-11-03T23:57:09.430Z"
---

Package [com.trimblemaps.navigation.metrics.internal.event](./package-summary.md)

## Class NavigationAppUserTurnstileEvent

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.base.metrics.MetricEvent`

    * * *

    ```
    public final class NavigationAppUserTurnstileEvent
     implements MetricEvent

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[metricName](./NavigationAppUserTurnstileEvent.md#metricName)` |  |
        | `private final AppUserTurnstile` | `[event](./NavigationAppUserTurnstileEvent.md#event)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationAppUserTurnstileEvent](#NavigationAppUserTurnstileEvent\(com.trimblemaps.android.telemetry.AppUserTurnstile\))(AppUserTurnstile event)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getMetricName](./NavigationAppUserTurnstileEvent.md#getMetricName\(\))()` |  |
        | `final AppUserTurnstile` | `[getEvent](./NavigationAppUserTurnstileEvent.md#getEvent\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toJson](./NavigationAppUserTurnstileEvent.md#toJson\(com.google.gson.Gson\))(Gson gson)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationAppUserTurnstileEvent

            ```
            NavigationAppUserTurnstileEvent(AppUserTurnstile event)
            ```

    -   ### Method Detail

        -   #### getMetricName

            ```
             String getMetricName()
            ```

        -   #### getEvent

            ```
             final AppUserTurnstile getEvent()
            ```

        -   #### toJson

            ```
             String toJson(Gson gson)
            ```
