---
title: "TrimbleMapsTimer"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/TrimbleMapsTimer.html"
fetched_at: "2026-11-04T00:00:13.781Z"
---

Package [com.trimblemaps.navigation.utils.internal](./package-summary.md)

## Class TrimbleMapsTimer

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TrimbleMapsTimer

    ```

    Schedules a delay of [restartAfterMillis](./TrimbleMapsTimer.md#restartAfterMillis) milliseconds and then restarts.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[restartAfterMillis](./TrimbleMapsTimer.md#restartAfterMillis)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TrimbleMapsTimer](#TrimbleMapsTimer\(java.lang.Long\))([Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) restartAfterMillis)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[getRestartAfterMillis](./TrimbleMapsTimer.md#getRestartAfterMillis\(\))()` | Delay in milliseconds |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setRestartAfterMillis](./TrimbleMapsTimer.md#setRestartAfterMillis\(java.lang.Long\))([Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) restartAfterMillis)` | Delay in milliseconds |
        | `final Job` | `[startTimer](./TrimbleMapsTimer.md#startTimer\(kotlin.jvm.functions.Function0\))(Function0<[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)> executeLambda)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[stopJobs](./TrimbleMapsTimer.md#stopJobs\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsTimer

            ```
            TrimbleMapsTimer(Long restartAfterMillis)
            ```

    -   ### Method Detail

        -   #### getRestartAfterMillis

            ```
             final Long getRestartAfterMillis()
            ```

            Delay in milliseconds

        -   #### setRestartAfterMillis

            ```
             final Unit setRestartAfterMillis(Long restartAfterMillis)
            ```

            Delay in milliseconds

        -   #### startTimer

            ```
             final Job startTimer(Function0<Unit> executeLambda)
            ```

            **Parameters:**

            `executeLambda` - lambda function that is to be executed after [restartAfterMillis](./TrimbleMapsTimer.md#restartAfterMillis) milliseconds.

        -   #### stopJobs

            ```
             final Unit stopJobs()
            ```
