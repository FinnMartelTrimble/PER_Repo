---
title: "NavigationException"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/NavigationException.html"
fetched_at: "2026-11-03T23:59:59.993Z"
---

Package [com.trimblemaps.navigation.utils](./package-summary.md)

## Class NavigationException

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class NavigationException
    extends RuntimeException

    ```

    Generic Exception for all things TrimbleMaps Navigation.

    A form of `Throwable` that indicates conditions that a reasonable application might want to catch.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html)` | `[cause](./NavigationException.md#cause)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[message](./NavigationException.md#message)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationException](#NavigationException\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) message)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |

        -   ### Methods inherited from class kotlin.Throwable

            `addSuppressed, fillInStackTrace, getCause, getLocalizedMessage, getMessage, getStackTrace, getSuppressed, initCause, printStackTrace, printStackTrace, printStackTrace, setStackTrace`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationException

            ```
            NavigationException(String message)
            ```

            **Parameters:**

            `message` - the detail message (which is saved for later retrieval by the [Throwable.message](./NavigationException.md#message) method).

    -   ### Method Detail
