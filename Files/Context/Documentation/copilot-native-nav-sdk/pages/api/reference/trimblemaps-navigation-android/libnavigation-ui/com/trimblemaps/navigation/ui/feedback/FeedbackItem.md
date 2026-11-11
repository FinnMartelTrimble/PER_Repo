---
title: "FeedbackItem 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/feedback/FeedbackItem.html"
fetched_at: "2026-11-03T23:58:39.183Z"
---

Package [com.trimblemaps.navigation.ui.feedback](./package-summary.md)

## Class FeedbackItem

-   **All Implemented Interfaces:**

    * * *

    ```
    public class FeedbackItem

    ```

    Feedback element returned by [FeedbackBottomSheet](./FeedbackBottomSheet.md). Should be passed to postUserFeedback

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[feedbackType](./FeedbackItem.md#feedbackType)` |  |
        | `public [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[description](./FeedbackItem.md#description)` |  |
        | `public [Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[feedbackSubType](./FeedbackItem.md#feedbackSubType)` |  |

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
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getFeedbackType](./FeedbackItem.md#getFeedbackType\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getDescription](./FeedbackItem.md#getDescription\(\))()` |  |
        | `[Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[getFeedbackSubType](./FeedbackItem.md#getFeedbackSubType\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getFeedbackType

            ```
             String getFeedbackType()
            ```

        -   #### getDescription

            ```
             String getDescription()
            ```

        -   #### getFeedbackSubType

            ```
             Set<String> getFeedbackSubType()
            ```
