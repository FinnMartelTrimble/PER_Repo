---
title: "CachedNavigationFeedbackEvent 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/internal/telemetry/CachedNavigationFeedbackEvent.html"
fetched_at: "2026-11-03T23:53:53.291Z"
---

Package [com.trimblemaps.navigation.core.internal.telemetry](./package-summary.md)

## Class CachedNavigationFeedbackEvent

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class CachedNavigationFeedbackEvent

    ```

    A cache version of an internal TrimbleMapsTelemetry feedback event. It holds the required data for Feedback UI to display and to be updated with user input.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[feedbackId](./CachedNavigationFeedbackEvent.md#feedbackId)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[feedbackType](./CachedNavigationFeedbackEvent.md#feedbackType)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[screenshot](./CachedNavigationFeedbackEvent.md#screenshot)` |  |
        | `private [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[description](./CachedNavigationFeedbackEvent.md#description)` |  |
        | `private final [Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[feedbackSubType](./CachedNavigationFeedbackEvent.md#feedbackSubType)` |  |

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
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getFeedbackId](./CachedNavigationFeedbackEvent.md#getFeedbackId\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getFeedbackType](./CachedNavigationFeedbackEvent.md#getFeedbackType\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getScreenshot](./CachedNavigationFeedbackEvent.md#getScreenshot\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getDescription](./CachedNavigationFeedbackEvent.md#getDescription\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setDescription](./CachedNavigationFeedbackEvent.md#setDescription\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) description)` |  |
        | `final [Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[getFeedbackSubType](./CachedNavigationFeedbackEvent.md#getFeedbackSubType\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getFeedbackId

            ```
             final String getFeedbackId()
            ```

        -   #### getFeedbackType

            ```
             final String getFeedbackType()
            ```

        -   #### getScreenshot

            ```
             final String getScreenshot()
            ```

        -   #### getDescription

            ```
             final String getDescription()
            ```

        -   #### setDescription

            ```
             final Unit setDescription(String description)
            ```

            **Parameters:**

            `description` - the user's additional comment about the feedback (optional)

        -   #### getFeedbackSubType

            ```
             final Set<String> getFeedbackSubType()
            ```
