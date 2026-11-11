---
title: "RouteRestrictionObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/RouteRestrictionObserver.html"
fetched_at: "2026-11-03T23:54:37.685Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface RouteRestrictionObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RouteRestrictionObserver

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onOnRestrictedChanged](./RouteRestrictionObserver.md#onOnRestrictedChanged\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) onRestricted)` |  |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onStartRestrictedChanged](./RouteRestrictionObserver.md#onStartRestrictedChanged\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) startRestricted)` |  |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onDestRestrictedChanged](./RouteRestrictionObserver.md#onDestRestrictedChanged\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) destRestricted)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onOnRestrictedChanged

            ```
             abstract Unit onOnRestrictedChanged(Boolean onRestricted)
            ```

        -   #### onStartRestrictedChanged

            ```
             abstract Unit onStartRestrictedChanged(Boolean startRestricted)
            ```

        -   #### onDestRestrictedChanged

            ```
             abstract Unit onDestRestrictedChanged(Boolean destRestricted)
            ```
