---
title: "OffRouteObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/OffRouteObserver.html"
fetched_at: "2026-11-03T23:54:33.550Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface OffRouteObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface OffRouteObserver

    ```

    This interface is for turn-by-turn route navigation, but not in free-drive mode. This interface can be registered via a [TrimbleMapsNavigation](../../TrimbleMapsNavigation.md) object.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onOffRouteStateChanged](./OffRouteObserver.md#onOffRouteStateChanged\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) offRoute)` | Called whenever the user is off route |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onOffRouteStateChanged

            ```
             abstract Unit onOffRouteStateChanged(Boolean offRoute)
            ```

            Called whenever the user is off route
