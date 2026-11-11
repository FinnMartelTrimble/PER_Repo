---
title: "AlternateRouteAlertBottomSheetCallback 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/AlternateRouteAlertBottomSheetCallback.html"
fetched_at: "2026-11-03T23:58:14.387Z"
---

Package [com.trimblemaps.navigation.ui](./package-summary.md)

## Class AlternateRouteAlertBottomSheetCallback

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class AlternateRouteAlertBottomSheetCallback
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
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onStateChanged](./AlternateRouteAlertBottomSheetCallback.md#onStateChanged\(android.view.View,java.lang.Integer\))([View](https://developer.android.com/reference/kotlin/android/view/View.html) bottomSheet, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) newState)` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onSlide](./AlternateRouteAlertBottomSheetCallback.md#onSlide\(android.view.View,java.lang.Float\))([View](https://developer.android.com/reference/kotlin/android/view/View.html) bottomSheet, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) slideOffset)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onStateChanged

            ```
             Unit onStateChanged(View bottomSheet, Integer newState)
            ```

        -   #### onSlide

            ```
             Unit onSlide(View bottomSheet, Float slideOffset)
            ```
