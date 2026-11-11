---
title: "FeedbackFlowListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/feedback/FeedbackFlowListener.html"
fetched_at: "2026-11-03T23:59:18.260Z"
---

Package [com.trimblemaps.navigation.ui.internal.feedback](./package-summary.md)

## Interface FeedbackFlowListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface FeedbackFlowListener

    ```

    Interface notified on interaction with the possible feedback opportunities that the Navigation UI SDK provides.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onDetailedFeedbackFlowFinished](./FeedbackFlowListener.md#onDetailedFeedbackFlowFinished\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<CachedNavigationFeedbackEvent> cachedNavigationFeedbackEvents)` | The callback gets triggered when [FeedbackDetailsFragment](./FeedbackDetailsFragment.md) flow finishes. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onArrivalExperienceFeedbackFinished](./FeedbackFlowListener.md#onArrivalExperienceFeedbackFinished\(com.trimblemaps.navigation.ui.feedback.FeedbackItem\))([FeedbackItem](../../feedback/FeedbackItem.md) arrivalFeedbackItem)` | The callback gets triggered when [FeedbackArrivalFragment](./FeedbackArrivalFragment.md) flow finishes. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onFeedbackFlowFinished](./FeedbackFlowListener.md#onFeedbackFlowFinished\(\))()` | The callback gets triggered when Feedback flow finished. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onDetailedFeedbackFlowFinished

            ```
             abstract Unit onDetailedFeedbackFlowFinished(List<CachedNavigationFeedbackEvent> cachedNavigationFeedbackEvents)
            ```

            The callback gets triggered when [FeedbackDetailsFragment](./FeedbackDetailsFragment.md) flow finishes.

            **Parameters:**

            `cachedNavigationFeedbackEvents` - updated feedback events

        -   #### onArrivalExperienceFeedbackFinished

            ```
             abstract Unit onArrivalExperienceFeedbackFinished(FeedbackItem arrivalFeedbackItem)
            ```

            The callback gets triggered when [FeedbackArrivalFragment](./FeedbackArrivalFragment.md) flow finishes.

            **Parameters:**

            `arrivalFeedbackItem` - the overall experience of a navigation

        -   #### onFeedbackFlowFinished

            ```
             abstract Unit onFeedbackFlowFinished()
            ```

            The callback gets triggered when Feedback flow finished.
