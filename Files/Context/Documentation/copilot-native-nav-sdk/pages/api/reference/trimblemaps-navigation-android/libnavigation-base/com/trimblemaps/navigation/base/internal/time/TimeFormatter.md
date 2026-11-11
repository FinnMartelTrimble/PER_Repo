---
title: "TimeFormatter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/internal/time/TimeFormatter.html"
fetched_at: "2026-11-03T23:55:57.881Z"
---

Package [com.trimblemaps.navigation.base.internal.time](./package-summary.md)

## Object TimeFormatter

-   **All Implemented Interfaces:**

    * * *

    ```
    public class TimeFormatter

    ```

    Default Time Formatter

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [TimeFormatter](./TimeFormatter.md)` | `[INSTANCE](./TimeFormatter.md#INSTANCE)` |  |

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
        | `final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[formatTime](./TimeFormatter.md#formatTime\(java.util.Calendar,java.lang.Double,java.lang.Integer,java.lang.Boolean\))([Calendar](https://developer.android.com/reference/kotlin/java/util/Calendar.html) time, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) routeDuration, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) type, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isDeviceTwentyFourHourFormat)` | Format time |
        | `final static [SpannableStringBuilder](https://developer.android.com/reference/kotlin/android/text/SpannableStringBuilder.html)` | `[formatTimeRemaining](./TimeFormatter.md#formatTimeRemaining\(android.content.Context,java.lang.Double,java.util.Locale\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) routeDuration, [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html) locale)` | Format remaining time |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### formatTime

            ```
             final static String formatTime(Calendar time, Double routeDuration, Integer type, Boolean isDeviceTwentyFourHourFormat)
            ```

            Format time

            **Parameters:**

            `time` - Calendar

            `routeDuration` - duration in seconds

            `type` - [TimeFormat.Type](../../TimeFormat.Type.md)

            `isDeviceTwentyFourHourFormat` - *true* if 24-hour format, *false* otherwise

        -   #### formatTimeRemaining

            ```
             final static SpannableStringBuilder formatTimeRemaining(Context context, Double routeDuration, Locale locale)
            ```

            Format remaining time

            **Parameters:**

            `context` - Context

            `routeDuration` - route duration in seconds
