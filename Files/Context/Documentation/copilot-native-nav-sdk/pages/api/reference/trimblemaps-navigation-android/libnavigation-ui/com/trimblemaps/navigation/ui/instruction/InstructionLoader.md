---
title: "InstructionLoader 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/instruction/InstructionLoader.html"
fetched_at: "2026-11-03T23:58:40.880Z"
---

Package [com.trimblemaps.navigation.ui.instruction](./package-summary.md)

## Class InstructionLoader

-   **All Implemented Interfaces:**

    * * *

    ```
    public class InstructionLoader

    ```

    Utility class that can be used to load a given BannerText into the provided [TextView](https://developer.android.com/reference/kotlin/android/widget/TextView.html).

    For each BannerComponents, either the text or given shield URL will be used (the shield URL taking priority).

    If a shield URL is found, Picasso is used to load the image. Then, once the image is loaded, a new [ImageSpan](https://developer.android.com/reference/kotlin/android/text/style/ImageSpan.html) is created and set to the appropriate position of the [Spannable](https://developer.android.com/reference/kotlin/android/text/Spannable.html)/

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
        | `[InstructionLoader](#InstructionLoader\(android.widget.TextView,com.trimblemaps.api.directions.v1.models.BannerText\))([TextView](https://developer.android.com/reference/kotlin/android/widget/TextView.html) textView, BannerText bannerText)` | Creates an InstructionLoader which can handle highway shields and also takes into account abbreviations. |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `void` | `[loadInstruction](./InstructionLoader.md#loadInstruction\(\))()` | Takes the given components from the BannerText and creates a new [Spannable](https://developer.android.com/reference/kotlin/android/text/Spannable.html) with text / [ImageSpan](https://developer.android.com/reference/kotlin/android/text/style/ImageSpan.html)s which is loaded into the given [TextView](https://developer.android.com/reference/kotlin/android/widget/TextView.html). |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### InstructionLoader

            ```
            InstructionLoader(TextView textView, BannerText bannerText)
            ```

            Creates an InstructionLoader which can handle highway shields and also takes into account abbreviations.

            **Parameters:**

            `textView` - to populate with instruction

            `bannerText` - containing components to populate into textView

    -   ### Method Detail

        -   #### loadInstruction

            ```
             void loadInstruction()
            ```

            Takes the given components from the BannerText and creates a new [Spannable](https://developer.android.com/reference/kotlin/android/text/Spannable.html) with text / [ImageSpan](https://developer.android.com/reference/kotlin/android/text/style/ImageSpan.html)s which is loaded into the given [TextView](https://developer.android.com/reference/kotlin/android/widget/TextView.html).
