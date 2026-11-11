---
title: "RerouteStateObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/RerouteController.RerouteStateObserver.html"
fetched_at: "2026-11-03T23:54:54.750Z"
---

Package [com.trimblemaps.navigation.core.reroute](./package-summary.md)

## Interface RerouteController.RerouteStateObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RerouteController.RerouteStateObserver

    ```

    [RerouteState](./RerouteState.md) observer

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRerouteStateChanged](./RerouteController.RerouteStateObserver.md#onRerouteStateChanged\(com.trimblemaps.navigation.core.reroute.RerouteState\))([RerouteState](./RerouteState.md) rerouteState)` | Invoked whenever re-route state has changed. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onRerouteStateChanged

            ```
             abstract Unit onRerouteStateChanged(RerouteState rerouteState)
            ```

            Invoked whenever re-route state has changed.
