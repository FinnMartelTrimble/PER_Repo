---
title: "InternalUtilsKt 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/internal/utils/InternalUtilsKt.html"
fetched_at: "2026-11-03T23:53:56.861Z"
---

Package [com.trimblemaps.navigation.core.internal.utils](./package-summary.md)

## Class InternalUtilsKt

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class InternalUtilsKt

    ```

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
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setUnconditionalPollingPatience](./InternalUtilsKt.md#setUnconditionalPollingPatience\(java.lang.Long\))([Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) patience)` | Internal API used for testing. |
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setUnconditionalPollingInterval](./InternalUtilsKt.md#setUnconditionalPollingInterval\(java.lang.Long\))([Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) interval)` | Internal API used for testing. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### setUnconditionalPollingPatience

            ```
             final static Unit setUnconditionalPollingPatience(Long patience)
            ```

            Internal API used for testing. Sets the static unconditional polling patience value for all instances in the process.

            Pass `null` to reset to default.

            Do not use in a production environment.

        -   #### setUnconditionalPollingInterval

            ```
             final static Unit setUnconditionalPollingInterval(Long interval)
            ```

            Internal API used for testing. Sets the static unconditional polling interval value for all instances in the process.

            Pass `null` to reset to default.

            Do not use in a production environment.
