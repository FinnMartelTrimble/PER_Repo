---
title: "Interrupted 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/reroute/RerouteState.Interrupted.html"
fetched_at: "2026-11-03T23:54:58.120Z"
---

Package [com.trimblemaps.navigation.core.reroute](./package-summary.md)

## Object RerouteState.Interrupted

-   **All Implemented Interfaces:**

    * * *

    ```
    public class RerouteState.Interrupted
    extends RerouteState

    ```

    Reroute has been interrupted.

    Might be invoked by:

    -   [RerouteController.interrupt](./RerouteController.md#interrupt\(\));

    -   TrimbleMapsNavigation.setRoutes;

    -   [TrimbleMapsNavigation.requestRoutes](../TrimbleMapsNavigation.md#requestRoutes\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\));

    -   from the SDK internally if another route request has been requested (only when using the default implementation TrimbleMapsRerouteController).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [RerouteState.Interrupted](./RerouteState.Interrupted.md)` | `[INSTANCE](./RerouteState.Interrupted.md#INSTANCE)` |  |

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

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail
