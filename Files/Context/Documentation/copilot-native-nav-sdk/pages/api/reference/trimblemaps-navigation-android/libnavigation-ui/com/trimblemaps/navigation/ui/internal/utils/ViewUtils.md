---
title: "ViewUtils 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/utils/ViewUtils.html"
fetched_at: "2026-11-03T23:58:57.647Z"
---

Package [com.trimblemaps.navigation.ui.internal.utils](./package-summary.md)

## Class ViewUtils

-   **All Implemented Interfaces:**

    * * *

    ```
    public class ViewUtils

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
        | `[ViewUtils](#ViewUtils\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `static [Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html)` | `[captureView](./ViewUtils.md#captureView\(android.view.View\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [View](https://developer.android.com/reference/kotlin/android/view/View.html) view)` |  |
        | `static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[encodeView](./ViewUtils.md#encodeView\(android.graphics.Bitmap\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html) capture)` |  |
        | `static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[encodeView](./ViewUtils.md#encodeView\(android.graphics.Bitmap,com.trimblemaps.navigation.ui.internal.utils.BitmapEncodeOptions\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html) capture, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [BitmapEncodeOptions](./BitmapEncodeOptions.md) options)` |  |
        | `static [Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html)` | `[decodeScreenshot](./ViewUtils.md#decodeScreenshot\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) screenshotBase64Format)` |  |
        | `static [Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html)` | `[loadBitmapFromView](./ViewUtils.md#loadBitmapFromView\(android.view.View\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [View](https://developer.android.com/reference/kotlin/android/view/View.html) view)` |  |
        | `static boolean` | `[isLandscape](./ViewUtils.md#isLandscape\(android.content.Context\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ViewUtils

            ```
            ViewUtils()
            ```

    -   ### Method Detail

        -   #### captureView

            ```
             static Bitmap captureView(@NonNull() View view)
            ```

        -   #### encodeView

            ```
             static String encodeView(@NonNull() Bitmap capture)
            ```

        -   #### encodeView

            ```
             static String encodeView(@NonNull() Bitmap capture, @NonNull() BitmapEncodeOptions options)
            ```

        -   #### decodeScreenshot

            ```
            @Nullable() static Bitmap decodeScreenshot(String screenshotBase64Format)
            ```

        -   #### loadBitmapFromView

            ```
            @Nullable() static Bitmap loadBitmapFromView(@NonNull() View view)
            ```

        -   #### isLandscape

            ```
             static boolean isLandscape(@NonNull() Context context)
            ```
