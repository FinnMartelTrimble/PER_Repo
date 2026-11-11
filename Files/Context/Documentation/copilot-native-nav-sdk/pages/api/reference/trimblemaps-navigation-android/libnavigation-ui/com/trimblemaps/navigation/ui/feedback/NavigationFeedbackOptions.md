---
title: "NavigationFeedbackOptions 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/feedback/NavigationFeedbackOptions.html"
fetched_at: "2026-11-03T23:58:40.319Z"
---

Package [com.trimblemaps.navigation.ui.feedback](./package-summary.md)

## Class NavigationFeedbackOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class NavigationFeedbackOptions

    ```

    Navigation options to control feedback flow.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[NavigationFeedbackOptions.Builder](./NavigationFeedbackOptions.Builder.md)` | Build a new [NavigationFeedbackOptions](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/feedback/com/trimblemaps/navigation/ui/feedback/NavigationFeedbackOptions.html) |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[enableDetailedFeedbackAfterNavigation](./NavigationFeedbackOptions.md#enableDetailedFeedbackAfterNavigation)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[enableArrivalExperienceFeedback](./NavigationFeedbackOptions.md#enableArrivalExperienceFeedback)` |  |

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
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getEnableDetailedFeedbackAfterNavigation](./NavigationFeedbackOptions.md#getEnableDetailedFeedbackAfterNavigation\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getEnableArrivalExperienceFeedback](./NavigationFeedbackOptions.md#getEnableArrivalExperienceFeedback\(\))()` |  |
        | `final [NavigationFeedbackOptions.Builder](./NavigationFeedbackOptions.Builder.md)` | `[toBuilder](./NavigationFeedbackOptions.md#toBuilder\(\))()` | Get a builder to customize a subset of current options. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./NavigationFeedbackOptions.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./NavigationFeedbackOptions.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./NavigationFeedbackOptions.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getEnableDetailedFeedbackAfterNavigation

            ```
             final Boolean getEnableDetailedFeedbackAfterNavigation()
            ```

        -   #### getEnableArrivalExperienceFeedback

            ```
             final Boolean getEnableArrivalExperienceFeedback()
            ```

        -   #### toBuilder

            ```
             final NavigationFeedbackOptions.Builder toBuilder()
            ```

            Get a builder to customize a subset of current options.

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.
