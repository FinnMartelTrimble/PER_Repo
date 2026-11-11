---
title: "ArrivalBottomSheetCallback 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/ArrivalBottomSheetCallback.html"
fetched_at: "2026-11-03T23:58:20.087Z"
---

Package [com.trimblemaps.navigation.ui](./package-summary.md)

## Class ArrivalBottomSheetCallback

-   **All Implemented Interfaces:**

    * * *

    ```
    public class ArrivalBottomSheetCallback
    extends BottomSheetBehavior.BottomSheetCallback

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
        | `void` | `[onStateChanged](./ArrivalBottomSheetCallback.md#onStateChanged\(android.view.View,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() @NotNull() [View](https://developer.android.com/reference/kotlin/android/view/View.html) bottomSheet, int newState)` |  |
        | `void` | `[onSlide](./ArrivalBottomSheetCallback.md#onSlide\(android.view.View,float\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() @NotNull() [View](https://developer.android.com/reference/kotlin/android/view/View.html) bottomSheet, float slideOffset)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onStateChanged

            ```
             void onStateChanged(@NonNull() @NotNull() View bottomSheet, int newState)
            ```

        -   #### onSlide

            ```
             void onSlide(@NonNull() @NotNull() View bottomSheet, float slideOffset)
            ```
