---
title: "NetworkStatus"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/NetworkStatus.html"
fetched_at: "2026-11-04T00:00:06.302Z"
---

Package [com.trimblemaps.navigation.utils.internal](./package-summary.md)

## Class NetworkStatus

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class NetworkStatus

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isNetworkAvailable](./NetworkStatus.md#isNetworkAvailable\(\))` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[type](./NetworkStatus.md#type)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NetworkStatus](#NetworkStatus\(java.lang.Boolean,java.lang.Integer\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isNetworkAvailable, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) type)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isNetworkAvailable](./NetworkStatus.md#isNetworkAvailable\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getType](./NetworkStatus.md#getType\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NetworkStatus

            ```
            NetworkStatus(Boolean isNetworkAvailable, Integer type)
            ```

    -   ### Method Detail

        -   #### isNetworkAvailable

            ```
             final Boolean isNetworkAvailable()
            ```

        -   #### getType

            ```
             final Integer getType()
            ```
