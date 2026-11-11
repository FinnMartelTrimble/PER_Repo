---
title: "Success"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/model/Expected.Success.html"
fetched_at: "2026-11-03T23:56:40.449Z"
---

Package [com.trimblemaps.navigation.base.model](./package-summary.md)

## Class Expected.Success

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class Expected.Success<V extends Object>
    extends Expected<V, Nothing>

    ```

    Represents a successful value.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [V](./Expected.Success.md)` | `[value](./Expected.Success.md#value)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[Expected.Success](#Expected.Success\(V\))([V](./Expected.Success.md) value)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [V](./Expected.Success.md)` | `[getValue](./Expected.Success.md#getValue\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### Expected.Success

            ```
            Expected.Success(V value)
            ```

            **Parameters:**

            `value` - a success value

    -   ### Method Detail

        -   #### getValue

            ```
             final V getValue()
            ```
