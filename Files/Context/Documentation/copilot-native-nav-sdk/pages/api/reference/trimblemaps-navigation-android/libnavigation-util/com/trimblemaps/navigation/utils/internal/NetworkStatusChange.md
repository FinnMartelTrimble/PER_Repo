---
title: "NetworkStatusChange"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/NetworkStatusChange.html"
fetched_at: "2026-11-04T00:00:06.851Z"
---

Package [com.trimblemaps.navigation.utils.internal](./package-summary.md)

## Class NetworkStatusChange

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class NetworkStatusChange

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [NetworkStatus](./NetworkStatus.md)` | `[newStatus](./NetworkStatusChange.md#newStatus)` |  |
        | `private final [NetworkStatus](./NetworkStatus.md)` | `[oldStatus](./NetworkStatusChange.md#oldStatus)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NetworkStatusChange](#NetworkStatusChange\(com.trimblemaps.navigation.utils.internal.NetworkStatus,com.trimblemaps.navigation.utils.internal.NetworkStatus\))([NetworkStatus](./NetworkStatus.md) newStatus, [NetworkStatus](./NetworkStatus.md) oldStatus)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [NetworkStatus](./NetworkStatus.md)` | `[getNewStatus](./NetworkStatusChange.md#getNewStatus\(\))()` |  |
        | `final [NetworkStatus](./NetworkStatus.md)` | `[getOldStatus](./NetworkStatusChange.md#getOldStatus\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NetworkStatusChange

            ```
            NetworkStatusChange(NetworkStatus newStatus, NetworkStatus oldStatus)
            ```

    -   ### Method Detail

        -   #### getNewStatus

            ```
             final NetworkStatus getNewStatus()
            ```

        -   #### getOldStatus

            ```
             final NetworkStatus getOldStatus()
            ```
