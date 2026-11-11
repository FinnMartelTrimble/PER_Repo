---
title: "Failed 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/RerouteState.Failed.html"
fetched_at: "2026-11-03T23:55:02.382Z"
---

Package [com.trimblemaps.navigation.core.reroute](./package-summary.md)

## Class RerouteState.Failed

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RerouteState.Failed
    extends RerouteState

    ```

    Re-route request has failed.

    You can [TrimbleMapsNavigation.requestRoutes](../TrimbleMapsNavigation.md#requestRoutes\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\)) with TrimbleMapsRouteOptionsUpdater to retry the request.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[message](./RerouteState.Failed.md#message)` |  |
        | `private final [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html)` | `[throwable](./RerouteState.Failed.md#throwable)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RerouteState.Failed](#RerouteState.Failed\(java.lang.String,java.lang.Throwable\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) message, [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html) throwable)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getMessage](./RerouteState.Failed.md#getMessage\(\))()` |  |
        | `final [Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html)` | `[getThrowable](./RerouteState.Failed.md#getThrowable\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RerouteState.Failed

            ```
            RerouteState.Failed(String message, Throwable throwable)
            ```

            **Parameters:**

            `message` - describes error

            `throwable` - is optional

    -   ### Method Detail

        -   #### getMessage

            ```
             final String getMessage()
            ```

        -   #### getThrowable

            ```
             final Throwable getThrowable()
            ```
