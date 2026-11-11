---
title: "TileEndpointConfiguration"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/TileEndpointConfiguration.html"
fetched_at: "2026-11-04T00:01:28.454Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class TileEndpointConfiguration

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class TileEndpointConfiguration
     implements Serializable

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[host](./TileEndpointConfiguration.md#host)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[version](./TileEndpointConfiguration.md#version)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[userAgent](./TileEndpointConfiguration.md#userAgent)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[navigatorVersion](./TileEndpointConfiguration.md#navigatorVersion)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TileEndpointConfiguration](#TileEndpointConfiguration\(java.lang.String,java.lang.String,java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) host, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) version, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) userAgent, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) navigatorVersion)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getHost](./TileEndpointConfiguration.md#getHost\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getVersion](./TileEndpointConfiguration.md#getVersion\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getUserAgent](./TileEndpointConfiguration.md#getUserAgent\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getNavigatorVersion](./TileEndpointConfiguration.md#getNavigatorVersion\(\))()` |  |
        | `boolean` | `[equals](./TileEndpointConfiguration.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./TileEndpointConfiguration.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./TileEndpointConfiguration.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TileEndpointConfiguration

            ```
            TileEndpointConfiguration(String host, String version, String userAgent, String navigatorVersion)
            ```

    -   ### Method Detail

        -   #### getHost

            ```
            @NonNull() String getHost()
            ```

        -   #### getVersion

            ```
            @NonNull() String getVersion()
            ```

        -   #### getUserAgent

            ```
            @NonNull() String getUserAgent()
            ```

        -   #### getNavigatorVersion

            ```
            @NonNull() String getNavigatorVersion()
            ```

        -   #### equals

            ```
             boolean equals(Object object)
            ```

        -   #### hashCode

            ```
             int hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```
