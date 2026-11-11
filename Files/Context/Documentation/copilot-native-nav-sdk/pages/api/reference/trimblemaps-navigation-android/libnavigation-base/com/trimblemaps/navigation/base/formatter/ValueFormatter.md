---
title: "ValueFormatter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/formatter/ValueFormatter.html"
fetched_at: "2026-11-03T23:55:51.380Z"
---

Package [com.trimblemaps.navigation.base.formatter](./package-summary.md)

## Interface ValueFormatter

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface ValueFormatter<T extends Object, R extends Object>

    ```

    An interface for formatting from one value to another.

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
        | `abstract [R](./ValueFormatter.md)` | `[format](./ValueFormatter.md#format\(T\))([T](./ValueFormatter.md) update)` | Formats the input to the output. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### format

            ```
             abstract R format(T update)
            ```

            Formats the input to the output.
