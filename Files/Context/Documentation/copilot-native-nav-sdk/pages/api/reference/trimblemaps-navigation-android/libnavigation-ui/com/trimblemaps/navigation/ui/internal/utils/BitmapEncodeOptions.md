---
title: "BitmapEncodeOptions 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/utils/BitmapEncodeOptions.html"
fetched_at: "2026-11-03T23:58:58.179Z"
---

Package [com.trimblemaps.navigation.ui.internal.utils](./package-summary.md)

## Class BitmapEncodeOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class BitmapEncodeOptions

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[BitmapEncodeOptions.Builder](./BitmapEncodeOptions.Builder.md)` |  |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[width](./BitmapEncodeOptions.md#width)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[compressQuality](./BitmapEncodeOptions.md#compressQuality)` |  |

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
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getWidth](./BitmapEncodeOptions.md#getWidth\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getCompressQuality](./BitmapEncodeOptions.md#getCompressQuality\(\))()` |  |
        | `final [BitmapEncodeOptions.Builder](./BitmapEncodeOptions.Builder.md)` | `[toBuilder](./BitmapEncodeOptions.md#toBuilder\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./BitmapEncodeOptions.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` |  |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./BitmapEncodeOptions.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./BitmapEncodeOptions.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getWidth

            ```
             final Integer getWidth()
            ```

        -   #### getCompressQuality

            ```
             final Integer getCompressQuality()
            ```

        -   #### toBuilder

            ```
             final BitmapEncodeOptions.Builder toBuilder()
            ```

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

        -   #### hashCode

            ```
             Integer hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```
