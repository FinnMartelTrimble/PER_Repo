---
title: "NetworkStatusService"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/NetworkStatusService.html"
fetched_at: "2026-11-04T00:00:08.911Z"
---

Package [com.trimblemaps.navigation.utils.internal](./package-summary.md)

## Class NetworkStatusService

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class NetworkStatusService

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[ConnectionTypeNone](./NetworkStatusService.md#ConnectionTypeNone)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NetworkStatusService](#NetworkStatusService\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) applicationContext)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final ReceiveChannel<[NetworkStatusChange](./NetworkStatusChange.md)>` | `[getNetworkStatusChannel](./NetworkStatusService.md#getNetworkStatusChannel\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cleanup](./NetworkStatusService.md#cleanup\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isConnectedFast](./NetworkStatusService.md#isConnectedFast\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isConnected](./NetworkStatusService.md#isConnected\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NetworkStatusService

            ```
            NetworkStatusService(Context applicationContext)
            ```

    -   ### Method Detail

        -   #### getNetworkStatusChannel

            ```
             final ReceiveChannel<NetworkStatusChange> getNetworkStatusChannel()
            ```

        -   #### cleanup

            ```
             final Unit cleanup()
            ```

        -   #### isConnectedFast

            ```
             final Boolean isConnectedFast()
            ```

        -   #### isConnected

            ```
             final Boolean isConnected()
            ```
