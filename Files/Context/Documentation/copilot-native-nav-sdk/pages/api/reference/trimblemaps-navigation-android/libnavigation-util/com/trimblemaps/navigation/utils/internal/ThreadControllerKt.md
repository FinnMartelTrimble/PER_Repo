---
title: "ThreadControllerKt"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/ThreadControllerKt.html"
fetched_at: "2026-11-04T00:00:18.027Z"
---

Package [com.trimblemaps.navigation.utils.internal](./package-summary.md)

## Class ThreadControllerKt

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ThreadControllerKt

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
        | `final static <T extends [Any](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-any/index.html)> Job` | `[monitorChannelWithException](./ThreadControllerKt.md#monitorChannelWithException\(kotlinx.coroutines.CoroutineScope,kotlinx.coroutines.channels.ReceiveChannel,kotlin.coroutines.SuspendFunction1,kotlin.jvm.functions.Function0\))(CoroutineScope $self, ReceiveChannel<T> channel, [SuspendFunction1](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin.coroutines/-suspend-function1/index.html)<T, [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)> predicate, Function0<[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)> onCancellation)` |  |
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[ifChannelException](./ThreadControllerKt.md#ifChannelException\(kotlin.Exception,kotlin.jvm.functions.Function0\))([Exception](https://developer.android.com/reference/kotlin/java/lang/Exception.html) $self, Function0<[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)> action)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### monitorChannelWithException

            ```
             final static <T extends Any> Job monitorChannelWithException(CoroutineScope $self, ReceiveChannel<T> channel, SuspendFunction1<T, Unit> predicate, Function0<Unit> onCancellation)
            ```

        -   #### ifChannelException

            ```
             final static Unit ifChannelException(Exception $self, Function0<Unit> action)
            ```
