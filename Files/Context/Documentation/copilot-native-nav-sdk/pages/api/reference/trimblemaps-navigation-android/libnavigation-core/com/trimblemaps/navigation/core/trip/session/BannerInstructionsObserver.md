---
title: "BannerInstructionsObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/BannerInstructionsObserver.html"
fetched_at: "2026-11-03T23:54:27.092Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface BannerInstructionsObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface BannerInstructionsObserver

    ```

    Banner instruction that is helpful for turn-by-turn routing instructions. The BannerInstructions information is updated on route progress.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNewBannerInstructions](./BannerInstructionsObserver.md#onNewBannerInstructions\(com.trimblemaps.api.directions.v1.models.BannerInstructions\))(BannerInstructions bannerInstructions)` | Called whenever new banner instruction available |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNewBannerInstructions

            ```
             abstract Unit onNewBannerInstructions(BannerInstructions bannerInstructions)
            ```

            Called whenever new banner instruction available
