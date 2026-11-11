---
title: "NativeRouterCallback"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-router/com/trimblemaps/navigation/route/internal/onboard/TrimbleMapsOnboardRouter.NativeRouterCallback.html"
fetched_at: "2026-11-03T23:57:22.485Z"
---

Package [com.trimblemaps.navigation.route.internal.onboard](./package-summary.md)

## Class TrimbleMapsOnboardRouter.NativeRouterCallback

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TrimbleMapsOnboardRouter.NativeRouterCallback
    extends OnboardRouterCallback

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
        | `[TrimbleMapsOnboardRouter.NativeRouterCallback](#TrimbleMapsOnboardRouter.NativeRouterCallback\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.base.route.Router.Callback\))(RouteOptions options, Router.Callback cb)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[OnSuccess](./TrimbleMapsOnboardRouter.NativeRouterCallback.md#OnSuccess\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) routeResultStr)` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[OnFail](./TrimbleMapsOnboardRouter.NativeRouterCallback.md#OnFail\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) err)` |  |

        -   ### Methods inherited from class com.trimblemaps.nativelib.OnboardRouterCallback

            `delete, swigReleaseOwnership, swigTakeOwnership`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsOnboardRouter.NativeRouterCallback

            ```
            TrimbleMapsOnboardRouter.NativeRouterCallback(RouteOptions options, Router.Callback cb)
            ```

    -   ### Method Detail

        -   #### OnSuccess

            ```
             Unit OnSuccess(String routeResultStr)
            ```

        -   #### OnFail

            ```
             Unit OnFail(String err)
            ```
