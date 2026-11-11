---
title: "InstructionListListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/listeners/InstructionListListener.html"
fetched_at: "2026-11-03T23:59:02.154Z"
---

Package [com.trimblemaps.navigation.ui.listeners](./package-summary.md)

## Interface InstructionListListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface InstructionListListener

    ```

    A listener that is triggered when the instruction list in InstructionView is shown or hidden.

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
        | `abstract void` | `[onInstructionListVisibilityChanged](./InstructionListListener.md#onInstructionListVisibilityChanged\(boolean\))(boolean visible)` | Triggered when the instruction list is shown or hidden. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onInstructionListVisibilityChanged

            ```
             abstract void onInstructionListVisibilityChanged(boolean visible)
            ```

            Triggered when the instruction list is shown or hidden.

            **Parameters:**

            `visible` - whether the list is shown or hidden
