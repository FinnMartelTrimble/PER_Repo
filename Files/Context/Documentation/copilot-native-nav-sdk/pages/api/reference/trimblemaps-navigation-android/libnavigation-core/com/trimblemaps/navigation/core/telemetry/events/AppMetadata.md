---
title: "AppMetadata 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/telemetry/events/AppMetadata.html"
fetched_at: "2026-11-03T23:53:31.394Z"
---

Package [com.trimblemaps.navigation.core.telemetry.events](./package-summary.md)

## Class AppMetadata

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class AppMetadata

    ```

    Custom metadata that can be used to associate app state with feedback events in the telemetry pipeline.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[AppMetadata.Builder](./AppMetadata.Builder.md)` | [AppMetadata](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/telemetry/events/com/trimblemaps/navigation/core/telemetry/events/AppMetadata.html) builder. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[name](./AppMetadata.md#name)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[version](./AppMetadata.md#version)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[userId](./AppMetadata.md#userId)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[sessionId](./AppMetadata.md#sessionId)` |  |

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
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getName](./AppMetadata.md#getName\(\))()` | Name of the application. |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getVersion](./AppMetadata.md#getVersion\(\))()` | Version of the application. |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getUserId](./AppMetadata.md#getUserId\(\))()` | User ID relevant for the application context. |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getSessionId](./AppMetadata.md#getSessionId\(\))()` | Session ID relevant for the application context. |
        | `final [AppMetadata.Builder](./AppMetadata.Builder.md)` | `[toBuilder](./AppMetadata.md#toBuilder\(\))()` | Get a builder to customize a subset of current options. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./AppMetadata.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./AppMetadata.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./AppMetadata.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getName

            ```
             final String getName()
            ```

            Name of the application. Value should be non-empty.

        -   #### getVersion

            ```
             final String getVersion()
            ```

            Version of the application. Value should be non-empty.

        -   #### getUserId

            ```
             final String getUserId()
            ```

            User ID relevant for the application context.

        -   #### getSessionId

            ```
             final String getSessionId()
            ```

            Session ID relevant for the application context.

        -   #### toBuilder

            ```
             final AppMetadata.Builder toBuilder()
            ```

            Get a builder to customize a subset of current options.

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.
