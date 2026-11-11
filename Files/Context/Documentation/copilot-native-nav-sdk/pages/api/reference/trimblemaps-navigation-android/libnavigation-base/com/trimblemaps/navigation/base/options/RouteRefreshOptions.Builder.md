---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/RouteRefreshOptions.Builder.html"
fetched_at: "2026-11-03T23:55:46.470Z"
---

Package [com.trimblemaps.navigation.base.options](./package-summary.md)

## Class RouteRefreshOptions.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteRefreshOptions.Builder

    ```

    Build a new [RouteRefreshOptions](./RouteRefreshOptions.md)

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
        | `[RouteRefreshOptions.Builder](#RouteRefreshOptions.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RouteRefreshOptions.Builder](./RouteRefreshOptions.Builder.md)` | `[isRouteRefreshEnabled](./RouteRefreshOptions.Builder.md#isRouteRefreshEnabled\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) value)` | Defines if route refresh functionality is enabled |
        | `final [RouteRefreshOptions.Builder](./RouteRefreshOptions.Builder.md)` | `[refreshInterval](./RouteRefreshOptions.Builder.md#refreshInterval\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) value)` | Defines refresh interval in seconds |
        | `final [RouteRefreshOptions.Builder](./RouteRefreshOptions.Builder.md)` | `[requestFasterRoute](./RouteRefreshOptions.Builder.md#requestFasterRoute\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) value)` | Defines if we should request faster routes |
        | `final [RouteRefreshOptions.Builder](./RouteRefreshOptions.Builder.md)` | `[automaticAcceptFasterRoute](./RouteRefreshOptions.Builder.md#automaticAcceptFasterRoute\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) value)` | Defines if we should automatically accept any offered faster route |
        | `final [RouteRefreshOptions](./RouteRefreshOptions.md)` | `[build](./RouteRefreshOptions.Builder.md#build\(\))()` | Build a new instance of [RouteRefreshOptions](./RouteRefreshOptions.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteRefreshOptions.Builder

            ```
            RouteRefreshOptions.Builder()
            ```

    -   ### Method Detail

        -   #### isRouteRefreshEnabled

            ```
             final RouteRefreshOptions.Builder isRouteRefreshEnabled(Boolean value)
            ```

            Defines if route refresh functionality is enabled

        -   #### refreshInterval

            ```
             final RouteRefreshOptions.Builder refreshInterval(Integer value)
            ```

            Defines refresh interval in seconds

        -   #### requestFasterRoute

            ```
             final RouteRefreshOptions.Builder requestFasterRoute(Boolean value)
            ```

            Defines if we should request faster routes

        -   #### automaticAcceptFasterRoute

            ```
             final RouteRefreshOptions.Builder automaticAcceptFasterRoute(Boolean value)
            ```

            Defines if we should automatically accept any offered faster route

        -   #### build

            ```
             final RouteRefreshOptions build()
            ```

            Build a new instance of [RouteRefreshOptions](./RouteRefreshOptions.md)
