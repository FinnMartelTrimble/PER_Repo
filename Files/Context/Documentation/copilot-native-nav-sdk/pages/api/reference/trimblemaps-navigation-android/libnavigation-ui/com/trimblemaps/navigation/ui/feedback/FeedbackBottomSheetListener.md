---
title: "FeedbackBottomSheetListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/feedback/FeedbackBottomSheetListener.html"
fetched_at: "2026-11-03T23:58:38.580Z"
---

Package [com.trimblemaps.navigation.ui.feedback](./package-summary.md)

## Interface FeedbackBottomSheetListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface FeedbackBottomSheetListener

    ```

    Interface notified on interaction with [FeedbackBottomSheet](./FeedbackBottomSheet.md).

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
        | `abstract void` | `[onFeedbackSelected](./FeedbackBottomSheetListener.md#onFeedbackSelected\(com.trimblemaps.navigation.ui.feedback.FeedbackItem\))([FeedbackItem](./FeedbackItem.md) feedbackItem)` |  |
        | `abstract void` | `[onFeedbackDismissed](./FeedbackBottomSheetListener.md#onFeedbackDismissed\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onFeedbackSelected

            ```
             abstract void onFeedbackSelected(FeedbackItem feedbackItem)
            ```

        -   #### onFeedbackDismissed

            ```
             abstract void onFeedbackDismissed()
            ```
