---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/feedback/NavigationFeedbackOptions.Builder.html"
fetched_at: "2026-11-03T23:59:31.686Z"
---

Package [com.trimblemaps.navigation.ui.feedback](./package-summary.md)

## Class NavigationFeedbackOptions.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class NavigationFeedbackOptions.Builder

    ```

    Build a new [NavigationFeedbackOptions](./NavigationFeedbackOptions.md)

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
        | `[NavigationFeedbackOptions.Builder](#NavigationFeedbackOptions.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [NavigationFeedbackOptions.Builder](./NavigationFeedbackOptions.Builder.md)` | `[enableDetailedFeedbackAfterNavigation](./NavigationFeedbackOptions.Builder.md#enableDetailedFeedbackAfterNavigation\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) enableDetailedFeedbackAfterNavigation)` | Set whether the user should be given opportunity to give more detailed feedback information when the the device arrives to the final destination. |
        | `final [NavigationFeedbackOptions.Builder](./NavigationFeedbackOptions.Builder.md)` | `[enableArrivalExperienceFeedback](./NavigationFeedbackOptions.Builder.md#enableArrivalExperienceFeedback\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) enableArrivalExperienceFeedback)` | Set whether the user should be given opportunity to feedback about the arrival experience as the device comes to the final destination along the route. |
        | `final [NavigationFeedbackOptions](./NavigationFeedbackOptions.md)` | `[build](./NavigationFeedbackOptions.Builder.md#build\(\))()` | Build a new instance of [NavigationFeedbackOptions](./NavigationFeedbackOptions.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationFeedbackOptions.Builder

            ```
            NavigationFeedbackOptions.Builder()
            ```

    -   ### Method Detail

        -   #### enableDetailedFeedbackAfterNavigation

            ```
             final NavigationFeedbackOptions.Builder enableDetailedFeedbackAfterNavigation(Boolean enableDetailedFeedbackAfterNavigation)
            ```

            Set whether the user should be given opportunity to give more detailed feedback information when the the device arrives to the final destination.

            **Parameters:**

            `enableDetailedFeedbackAfterNavigation` - whether the user should be given opportunity to give more detailed feedback information when the the device arrives to the final destination.

        -   #### enableArrivalExperienceFeedback

            ```
             final NavigationFeedbackOptions.Builder enableArrivalExperienceFeedback(Boolean enableArrivalExperienceFeedback)
            ```

            Set whether the user should be given opportunity to feedback about the arrival experience as the device comes to the final destination along the route.

            **Parameters:**

            `enableArrivalExperienceFeedback` - whether the user should be given opportunity to feedback about the arrival experience as the device comes to the final destination along the route.

        -   #### build

            ```
             final NavigationFeedbackOptions build()
            ```

            Build a new instance of [NavigationFeedbackOptions](./NavigationFeedbackOptions.md)
