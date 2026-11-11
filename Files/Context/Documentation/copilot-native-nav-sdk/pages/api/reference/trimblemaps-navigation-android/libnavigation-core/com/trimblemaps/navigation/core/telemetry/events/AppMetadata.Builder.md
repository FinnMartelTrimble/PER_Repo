---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/telemetry/events/AppMetadata.Builder.html"
fetched_at: "2026-11-03T23:53:32.168Z"
---

Package [com.trimblemaps.navigation.core.telemetry.events](./package-summary.md)

## Class AppMetadata.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class AppMetadata.Builder

    ```

    [AppMetadata](./AppMetadata.md) builder.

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
        | `[AppMetadata.Builder](#AppMetadata.Builder\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) name, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) version)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [AppMetadata.Builder](./AppMetadata.Builder.md)` | `[userId](./AppMetadata.Builder.md#userId\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) userId)` | User ID relevant for the application context. |
        | `final [AppMetadata.Builder](./AppMetadata.Builder.md)` | `[sessionId](./AppMetadata.Builder.md#sessionId\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) sessionId)` | Session ID relevant for the application context. |
        | `final [AppMetadata](./AppMetadata.md)` | `[build](./AppMetadata.Builder.md#build\(\))()` | Builds new [AppMetadata](./AppMetadata.md) instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### AppMetadata.Builder

            ```
            AppMetadata.Builder(String name, String version)
            ```

    -   ### Method Detail

        -   #### userId

            ```
             final AppMetadata.Builder userId(String userId)
            ```

            User ID relevant for the application context.

        -   #### sessionId

            ```
             final AppMetadata.Builder sessionId(String sessionId)
            ```

            Session ID relevant for the application context.

        -   #### build

            ```
             final AppMetadata build()
            ```

            Builds new [AppMetadata](./AppMetadata.md) instance.
