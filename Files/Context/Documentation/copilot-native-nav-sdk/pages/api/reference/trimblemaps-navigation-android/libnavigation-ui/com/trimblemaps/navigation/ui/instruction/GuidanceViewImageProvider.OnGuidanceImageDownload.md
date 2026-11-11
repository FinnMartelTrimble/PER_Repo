---
title: "OnGuidanceImageDownload 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/instruction/GuidanceViewImageProvider.OnGuidanceImageDownload.html"
fetched_at: "2026-11-03T23:59:32.491Z"
---

Package [com.trimblemaps.navigation.ui.instruction](./package-summary.md)

## Interface GuidanceViewImageProvider.OnGuidanceImageDownload

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface GuidanceViewImageProvider.OnGuidanceImageDownload

    ```

    Callback that is triggered based on appropriate state of image downloading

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onGuidanceImageReady](./GuidanceViewImageProvider.OnGuidanceImageDownload.md#onGuidanceImageReady\(android.graphics.Bitmap\))([Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html) bitmap)` | Triggered when the image has been downloaded and is ready to be used. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNoGuidanceImageUrl](./GuidanceViewImageProvider.OnGuidanceImageDownload.md#onNoGuidanceImageUrl\(\))()` | Triggered when their is no URL to render |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onFailure](./GuidanceViewImageProvider.OnGuidanceImageDownload.md#onFailure\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) message)` | Triggered when there is a failure to download the image |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onGuidanceImageReady

            ```
             abstract Unit onGuidanceImageReady(Bitmap bitmap)
            ```

            Triggered when the image has been downloaded and is ready to be used.

            **Parameters:**

            `bitmap` - Bitmap

        -   #### onNoGuidanceImageUrl

            ```
             abstract Unit onNoGuidanceImageUrl()
            ```

            Triggered when their is no URL to render

        -   #### onFailure

            ```
             abstract Unit onFailure(String message)
            ```

            Triggered when there is a failure to download the image

            **Parameters:**

            `message` - String?
