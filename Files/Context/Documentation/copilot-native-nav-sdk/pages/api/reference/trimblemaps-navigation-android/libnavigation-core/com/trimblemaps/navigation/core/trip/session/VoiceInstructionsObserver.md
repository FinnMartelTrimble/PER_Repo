---
title: "VoiceInstructionsObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/VoiceInstructionsObserver.html"
fetched_at: "2026-11-03T23:54:41.682Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface VoiceInstructionsObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface VoiceInstructionsObserver

    ```

    Voice instruction interface, which can be registered via [TrimbleMapsNavigation.registerVoiceInstructionsObserver](../../TrimbleMapsNavigation.md#registerVoiceInstructionsObserver\(com.trimblemaps.navigation.core.trip.session.VoiceInstructionsObserver\))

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNewVoiceInstructions](./VoiceInstructionsObserver.md#onNewVoiceInstructions\(com.trimblemaps.api.directions.v1.models.VoiceInstructions\))(VoiceInstructions voiceInstructions)` | Called every time on a new VoiceInstructions is applicable |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNewVoiceInstructions

            ```
             abstract Unit onNewVoiceInstructions(VoiceInstructions voiceInstructions)
            ```

            Called every time on a new VoiceInstructions is applicable
