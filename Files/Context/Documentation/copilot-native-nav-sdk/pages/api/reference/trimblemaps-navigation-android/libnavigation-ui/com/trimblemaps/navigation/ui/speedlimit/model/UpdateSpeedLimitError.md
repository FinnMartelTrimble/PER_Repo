---
title: "UpdateSpeedLimitError 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/speedlimit/model/UpdateSpeedLimitError.html"
fetched_at: "2026-11-03T23:59:24.168Z"
---

Package [com.trimblemaps.navigation.ui.speedlimit.model](./package-summary.md)

## Class UpdateSpeedLimitError

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class UpdateSpeedLimitError

    ```

    Represents an error value for trip progress updates.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[errorMessage](./UpdateSpeedLimitError.md#errorMessage)` |  |
        | `private final [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html)` | `[throwable](./UpdateSpeedLimitError.md#throwable)` |  |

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
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getErrorMessage](./UpdateSpeedLimitError.md#getErrorMessage\(\))()` |  |
        | `final [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html)` | `[getThrowable](./UpdateSpeedLimitError.md#getThrowable\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getErrorMessage

            ```
             final String getErrorMessage()
            ```

        -   #### getThrowable

            ```
             final Throwable getThrowable()
            ```
