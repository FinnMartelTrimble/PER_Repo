---
title: "RouteRefreshOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/RouteRefreshOptions.html"
fetched_at: "2026-11-03T23:56:05.504Z"
---

Package [com.trimblemaps.navigation.base.options](./package-summary.md)

## Class RouteRefreshOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteRefreshOptions

    ```

    Contains configurable options for the route refresh and faster route logic

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[RouteRefreshOptions.Builder](./RouteRefreshOptions.Builder.md)` | Build a new [RouteRefreshOptions](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/com/trimblemaps/navigation/base/options/RouteRefreshOptions.html) |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[DEFAULT_REFRESH_INTERVAL_SECONDS](./RouteRefreshOptions.md#DEFAULT_REFRESH_INTERVAL_SECONDS)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isRouteRefreshEnabled](./RouteRefreshOptions.md#isRouteRefreshEnabled\(\))` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[refreshInterval](./RouteRefreshOptions.md#refreshInterval)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[requestFasterRoute](./RouteRefreshOptions.md#requestFasterRoute)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[automaticAcceptFasterRoute](./RouteRefreshOptions.md#automaticAcceptFasterRoute)` |  |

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
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isRouteRefreshEnabled](./RouteRefreshOptions.md#isRouteRefreshEnabled\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getRefreshInterval](./RouteRefreshOptions.md#getRefreshInterval\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getRequestFasterRoute](./RouteRefreshOptions.md#getRequestFasterRoute\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getAutomaticAcceptFasterRoute](./RouteRefreshOptions.md#getAutomaticAcceptFasterRoute\(\))()` |  |
        | `final [RouteRefreshOptions.Builder](./RouteRefreshOptions.Builder.md)` | `[toBuilder](./RouteRefreshOptions.md#toBuilder\(\))()` | Get a builder to customize a subset of current options. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./RouteRefreshOptions.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Refresh if changes made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./RouteRefreshOptions.md#hashCode\(\))()` | Refresh if changes made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteRefreshOptions.md#toString\(\))()` | Refresh if changes made |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### isRouteRefreshEnabled

            ```
             final Boolean isRouteRefreshEnabled()
            ```

        -   #### getRefreshInterval

            ```
             final Integer getRefreshInterval()
            ```

        -   #### getRequestFasterRoute

            ```
             final Boolean getRequestFasterRoute()
            ```

        -   #### getAutomaticAcceptFasterRoute

            ```
             final Boolean getAutomaticAcceptFasterRoute()
            ```

        -   #### toBuilder

            ```
             final RouteRefreshOptions.Builder toBuilder()
            ```

            Get a builder to customize a subset of current options.

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Refresh if changes made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Refresh if changes made

        -   #### toString

            ```
             String toString()
            ```

            Refresh if changes made
