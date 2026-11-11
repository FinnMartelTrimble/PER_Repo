---
title: "FeedbackListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/listeners/FeedbackListener.html"
fetched_at: "2026-11-03T23:59:01.520Z"
---

Package [com.trimblemaps.navigation.ui.listeners](./package-summary.md)

## Interface FeedbackListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface FeedbackListener

    ```

    A listener that can be implemented and added to [NavigationViewOptions](../NavigationViewOptions.md) to hook into feedback related events occurring in [NavigationView](../NavigationView.md).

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
        | `abstract void` | `[onFeedbackOpened](./FeedbackListener.md#onFeedbackOpened\(\))()` | Will be triggered when the feedback bottomsheet is opened by a user while navigating. |
        | `abstract void` | `[onFeedbackCancelled](./FeedbackListener.md#onFeedbackCancelled\(\))()` | Will be triggered when the feedback bottomsheet is opened by a user while navigating but then dismissed without clicking on a specific [FeedbackItem](../feedback/FeedbackItem.md) in the list. |
        | `abstract void` | `[onFeedbackSent](./FeedbackListener.md#onFeedbackSent\(com.trimblemaps.navigation.ui.feedback.FeedbackItem\))([FeedbackItem](../feedback/FeedbackItem.md) feedbackItem)` | Will be triggered when the feedback bottomsheet is opened by a user while navigating and then the user clicks on a specific [FeedbackItem](../feedback/FeedbackItem.md) in the list. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onFeedbackOpened

            ```
             abstract void onFeedbackOpened()
            ```

            Will be triggered when the feedback bottomsheet is opened by a user while navigating.

        -   #### onFeedbackCancelled

            ```
             abstract void onFeedbackCancelled()
            ```

            Will be triggered when the feedback bottomsheet is opened by a user while navigating but then dismissed without clicking on a specific [FeedbackItem](../feedback/FeedbackItem.md) in the list.

        -   #### onFeedbackSent

            ```
             abstract void onFeedbackSent(FeedbackItem feedbackItem)
            ```

            Will be triggered when the feedback bottomsheet is opened by a user while navigating and then the user clicks on a specific [FeedbackItem](../feedback/FeedbackItem.md) in the list.

            **Parameters:**

            `feedbackItem` - that was clicked
