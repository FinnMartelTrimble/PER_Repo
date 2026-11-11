---
title: "GuidanceViewListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/instruction/GuidanceViewListener.html"
fetched_at: "2026-11-03T23:58:44.780Z"
---

Package [com.trimblemaps.navigation.ui.instruction](./package-summary.md)

## Interface GuidanceViewListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface GuidanceViewListener

    ```

    Interface definition for a callback to be invoked when the Guidance view appears or disappears.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onShownAt](./GuidanceViewListener.md#onShownAt\(java.lang.Integer,java.lang.Integer,java.lang.Integer,java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) left, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) top, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) width, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) height)` | Callback when Guidance view appears |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onHidden](./GuidanceViewListener.md#onHidden\(\))()` | Callback when Guidance view disappears |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onShownAt

            ```
             abstract Unit onShownAt(Integer left, Integer top, Integer width, Integer height)
            ```

            Callback when Guidance view appears

            **Parameters:**

            `left` - The new value of the guidance view's left property.

            `top` - The new value of the guidance view's top property.

            `width` - The new value of the guidance view's width property.

            `height` - The new value of the guidance view's height property.

        -   #### onHidden

            ```
             abstract Unit onHidden()
            ```

            Callback when Guidance view disappears
