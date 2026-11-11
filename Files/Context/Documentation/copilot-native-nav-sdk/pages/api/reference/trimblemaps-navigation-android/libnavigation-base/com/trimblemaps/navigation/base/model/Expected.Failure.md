---
title: "Failure"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/model/Expected.Failure.html"
fetched_at: "2026-11-03T23:56:41.428Z"
---

Package [com.trimblemaps.navigation.base.model](./package-summary.md)

## Class Expected.Failure

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class Expected.Failure<E extends Object>
    extends Expected<Nothing, E>

    ```

    Represents a failure value.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [E](./Expected.Failure.md)` | `[error](./Expected.Failure.md#error)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[Expected.Failure](#Expected.Failure\(E\))([E](./Expected.Failure.md) error)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [E](./Expected.Failure.md)` | `[getError](./Expected.Failure.md#getError\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### Expected.Failure

            ```
            Expected.Failure(E error)
            ```

            **Parameters:**

            `error` - an error value

    -   ### Method Detail

        -   #### getError

            ```
             final E getError()
            ```
