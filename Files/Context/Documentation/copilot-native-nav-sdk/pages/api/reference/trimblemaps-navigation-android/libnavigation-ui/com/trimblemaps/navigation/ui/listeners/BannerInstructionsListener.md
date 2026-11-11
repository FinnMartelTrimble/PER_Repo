---
title: "BannerInstructionsListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/listeners/BannerInstructionsListener.html"
fetched_at: "2026-11-03T23:59:00.168Z"
---

Package [com.trimblemaps.navigation.ui.listeners](./package-summary.md)

## Interface BannerInstructionsListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface BannerInstructionsListener

    ```

    This listener will be triggered when a BannerInstructions is about to be displayed.

    The listener gives you the option to override any values and pass as the return value, which will be the value used for the banner instructions.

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
        | `abstract BannerInstructions` | `[willDisplay](./BannerInstructionsListener.md#willDisplay\(com.trimblemaps.api.directions.v1.models.BannerInstructions\))(BannerInstructions instructions)` | Listener tied to BannerInstructions that are about to be displayed. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### willDisplay

            ```
            @Nullable() abstract BannerInstructions willDisplay(BannerInstructions instructions)
            ```

            Listener tied to BannerInstructions that are about to be displayed.

            To prevent the given BannerInstructions from being displayed, you can return null and it will be ignored.

            **Parameters:**

            `instructions` - about to be displayed
