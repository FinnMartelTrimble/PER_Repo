---
title: "RouteRefreshError"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/route/RouteRefreshError.html"
fetched_at: "2026-11-03T23:56:07.228Z"
---

Package [com.trimblemaps.navigation.base.route](./package-summary.md)

## Class RouteRefreshError

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteRefreshError

    ```

    Route refresh Error

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[message](./RouteRefreshError.md#message)` |  |
        | `private final [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html)` | `[throwable](./RouteRefreshError.md#throwable)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteRefreshError](#RouteRefreshError\(java.lang.String,java.lang.Throwable\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) message, [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html) throwable)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getMessage](./RouteRefreshError.md#getMessage\(\))()` |  |
        | `final [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html)` | `[getThrowable](./RouteRefreshError.md#getThrowable\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteRefreshError

            ```
            RouteRefreshError(String message, Throwable throwable)
            ```

            **Parameters:**

            `message` - described message

            `throwable` - Throwable?

    -   ### Method Detail

        -   #### getMessage

            ```
             final String getMessage()
            ```

        -   #### getThrowable

            ```
             final Throwable getThrowable()
            ```
