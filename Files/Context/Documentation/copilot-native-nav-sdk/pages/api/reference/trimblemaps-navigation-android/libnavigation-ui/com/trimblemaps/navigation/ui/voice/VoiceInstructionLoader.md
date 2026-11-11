---
title: "VoiceInstructionLoader 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/voice/VoiceInstructionLoader.html"
fetched_at: "2026-11-03T23:59:16.104Z"
---

Package [com.trimblemaps.navigation.ui.voice](./package-summary.md)

## Class VoiceInstructionLoader

-   **All Implemented Interfaces:**

    * * *

    ```
    public class VoiceInstructionLoader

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
        | `[VoiceInstructionLoader](#VoiceInstructionLoader\(android.content.Context,okhttp3.Cache\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, Cache cache)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[evictVoiceInstructions](./VoiceInstructionLoader.md#evictVoiceInstructions\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### VoiceInstructionLoader

            ```
            VoiceInstructionLoader(Context context, Cache cache)
            ```

    -   ### Method Detail

        -   #### evictVoiceInstructions

            ```
            @NonNull() List<String> evictVoiceInstructions()
            ```
