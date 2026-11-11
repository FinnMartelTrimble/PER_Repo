---
title: "TrimbleMapsNavigationFeedbackCache 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/internal/telemetry/TrimbleMapsNavigationFeedbackCache.html"
fetched_at: "2026-11-03T23:53:54.779Z"
---

Package [com.trimblemaps.navigation.core.internal.telemetry](./package-summary.md)

## Object TrimbleMapsNavigationFeedbackCache

-   **All Implemented Interfaces:**

    * * *

    ```
    public class TrimbleMapsNavigationFeedbackCache

    ```

    This object is only intent to be used internally and subject to change in future.

    This object is only a wrapper of TrimbleMapsNavigationTelemetry to cache/retrieve/post a navigation.feedback event. It must be used after TrimbleMapsNavigationTelemetry.initialize has been called.

    A complete feedback cache flow will be:

    -   [cacheUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#cacheUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)) to generate a navigation.feedback event in TrimbleMapsNavigationTelemetry internally.

    -   [getCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#getCachedUserFeedback\(\)) to retrieve all cached navigation.feedback events from TrimbleMapsNavigationTelemetry.

    -   make possible changes to the list that is returned by [getCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#getCachedUserFeedback\(\)).

    -   submit changed list from step 3 to [postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\)) to TrimbleMapsNavigationTelemetry.

    Note:

    -   Only the feedback events created by [cacheUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#cacheUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)) and returned by [getCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#getCachedUserFeedback\(\)) are valid in [postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\)). All user manually created events will be dropped.

    -   The cache APIs should only be used when in Active Guidance mode since navigation.feedback events are only handled in that mode.

    -   [postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\)) should be called before transitioning between modes. Otherwise, all cached events will be lost.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [TrimbleMapsNavigationFeedbackCache](./TrimbleMapsNavigationFeedbackCache.md)` | `[INSTANCE](./TrimbleMapsNavigationFeedbackCache.md#INSTANCE)` |  |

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
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cacheUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#cacheUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) feedbackType, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) description, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) feedbackSource, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) screenshot, [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)> feedbackSubType, [AppMetadata](../../telemetry/events/AppMetadata.md) appMetadata)` | Create and cache a user feedback about an issue or problem with the Navigation SDK. |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[CachedNavigationFeedbackEvent](./CachedNavigationFeedbackEvent.md)>` | `[getCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#getCachedUserFeedback\(\))()` | Get a list of [CachedNavigationFeedbackEvent](./CachedNavigationFeedbackEvent.md) which was created by [cacheUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#cacheUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[CachedNavigationFeedbackEvent](./CachedNavigationFeedbackEvent.md)> cachedFeedbackEventList)` | Send a list of [CachedNavigationFeedbackEvent](./CachedNavigationFeedbackEvent.md)s. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### cacheUserFeedback

            ```
             final Unit cacheUserFeedback(String feedbackType, String description, String feedbackSource, String screenshot, Array<String> feedbackSubType, AppMetadata appMetadata)
            ```

            Create and cache a user feedback about an issue or problem with the Navigation SDK.

            Instead of sending the feedback, this API will cache the feedback in the Navigation SDK. The cached feedbacks can be retrieved by calling [getCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#getCachedUserFeedback\(\)) so the user can update and send them in a later time. To send the cached feedbacks, please use [postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\)).

            If you want to send the feedback directly without caching it, you should use [TrimbleMapsNavigation.postUserFeedback](../../TrimbleMapsNavigation.md#postUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)).

            **Parameters:**

            `feedbackType` - one of [FeedbackEvent.Type](../../telemetry/events/FeedbackEvent.Type.md)

            `description` - description message

            `feedbackSource` - one of [FeedbackEvent.Source](../../telemetry/events/FeedbackEvent.Source.md)

            `screenshot` - encoded screenshot (optional)

            `feedbackSubType` - array of [FeedbackEvent.Description](../../telemetry/events/FeedbackEvent.Description.md) (optional)

            `appMetadata` - [AppMetadata](../../telemetry/events/AppMetadata.md) information (optional)

        -   #### getCachedUserFeedback

            ```
             final List<CachedNavigationFeedbackEvent> getCachedUserFeedback()
            ```

            Get a list of [CachedNavigationFeedbackEvent](./CachedNavigationFeedbackEvent.md) which was created by [cacheUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#cacheUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)).

            You can update the cached feedback to have more information like [CachedNavigationFeedbackEvent.feedbackSubType](./CachedNavigationFeedbackEvent.md#feedbackSubType) and [CachedNavigationFeedbackEvent.description](./CachedNavigationFeedbackEvent.md#description) or other fields. And use [postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\)) to send the updated cached feedbacks.

        -   #### postCachedUserFeedback

            ```
             final Unit postCachedUserFeedback(List<CachedNavigationFeedbackEvent> cachedFeedbackEventList)
            ```

            Send a list of [CachedNavigationFeedbackEvent](./CachedNavigationFeedbackEvent.md)s.

            Only the feedback that's been created by [cacheUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#cacheUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)) will be sent. Otherwise that feedback will be dropped and not be sent.

            A complete caching feedback flow looks like this:

            -   Create and cache feedback by calling [cacheUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#cacheUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)).

            -   Retrieve the cached feedback list by calling [getCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#getCachedUserFeedback\(\)).

            -   Update the cached feedback list to provide more information of the feedback.

            -   Call [postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\)) to send the updated cached feedback list.

            Note:

            -   Only the feedback events created by [cacheUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#cacheUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)) and returned by [getCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#getCachedUserFeedback\(\)) are valid in [postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\)). All user manually created events will be dropped.

            -   The cache APIs should only be used when in Active Guidance mode since navigation.feedback events are only handled in that mode.

            -   [postCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#postCachedUserFeedback\(java.util.List\)) should be called before transitioning between modes. Otherwise, all cached events will be lost.

            **Parameters:**

            `cachedFeedbackEventList` - the list should be the subset or the original list that you get from [getCachedUserFeedback](./TrimbleMapsNavigationFeedbackCache.md#getCachedUserFeedback\(\)).
