---
title: "EHorizonObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/EHorizonObserver.html"
fetched_at: "2026-11-03T23:54:28.511Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface EHorizonObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface EHorizonObserver

    ```

    The EHorizonObserver consists of two parts: onElectronicHorizonUpdated provides the Electronic Horizon and onPositionUpdated the position thereon.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onElectronicHorizonUpdated](./EHorizonObserver.md#onElectronicHorizonUpdated\(com.trimblemaps.navigation.core.trip.model.eh.EHorizon,java.lang.String\))([EHorizon](../model/eh/EHorizon.md) horizon, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) type)` | This callback is fired whenever the Electronic Horizon itself changes. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onPositionUpdated](./EHorizonObserver.md#onPositionUpdated\(com.trimblemaps.navigation.core.trip.model.eh.EHorizonPosition\))([EHorizonPosition](../model/eh/EHorizonPosition.md) position)` | This callback is fired whenever the location on the EHorizon changes. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onElectronicHorizonUpdated

            ```
             abstract Unit onElectronicHorizonUpdated(EHorizon horizon, String type)
            ```

            This callback is fired whenever the Electronic Horizon itself changes.

        -   #### onPositionUpdated

            ```
             abstract Unit onPositionUpdated(EHorizonPosition position)
            ```

            This callback is fired whenever the location on the EHorizon changes. This will always relate to the EHorizon previously conveyed through onElectronicHorizonUpdated. The location contains the edge and the progress along that edge in the EHorizon.
