---
title: "GuidanceViewImageProvider 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/instruction/GuidanceViewImageProvider.html"
fetched_at: "2026-11-03T23:58:44.458Z"
---

Package [com.trimblemaps.navigation.ui.instruction](./package-summary.md)

## Class GuidanceViewImageProvider

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class GuidanceViewImageProvider

    ```

    The class serves as a medium to emit bitmaps for the respective guidance view URL embedded in BannerInstructions

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public interface` | `[GuidanceViewImageProvider.OnGuidanceImageDownload](./GuidanceViewImageProvider.OnGuidanceImageDownload.md)` | Callback that is triggered based on appropriate state of image downloading |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[GuidanceViewImageProvider](#GuidanceViewImageProvider\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[renderGuidanceView](./GuidanceViewImageProvider.md#renderGuidanceView\(com.trimblemaps.api.directions.v1.models.BannerInstructions,com.trimblemaps.navigation.ui.instruction.GuidanceViewImageProvider.OnGuidanceImageDownload\))(BannerInstructions bannerInstructions, [GuidanceViewImageProvider.OnGuidanceImageDownload](./GuidanceViewImageProvider.OnGuidanceImageDownload.md) callback)` | The API reads the bannerInstruction and returns a guidance view bitmap if one is available |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cancelRender](./GuidanceViewImageProvider.md#cancelRender\(\))()` | The API allows you to cancel the rendering of guidance view. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### GuidanceViewImageProvider

            ```
            GuidanceViewImageProvider()
            ```

    -   ### Method Detail

        -   #### renderGuidanceView

            ```
             final Unit renderGuidanceView(BannerInstructions bannerInstructions, GuidanceViewImageProvider.OnGuidanceImageDownload callback)
            ```

            The API reads the bannerInstruction and returns a guidance view bitmap if one is available

            **Parameters:**

            `bannerInstructions` - BannerInstructions

            `callback` - [OnGuidanceImageDownload](./GuidanceViewImageProvider.OnGuidanceImageDownload.md) Callback that is triggered based on appropriate state of image downloading

        -   #### cancelRender

            ```
             final Unit cancelRender()
            ```

            The API allows you to cancel the rendering of guidance view.
