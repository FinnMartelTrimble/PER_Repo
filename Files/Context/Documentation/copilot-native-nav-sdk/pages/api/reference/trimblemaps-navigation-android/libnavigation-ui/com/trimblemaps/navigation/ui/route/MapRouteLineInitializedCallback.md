---
title: "MapRouteLineInitializedCallback 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/MapRouteLineInitializedCallback.html"
fetched_at: "2026-11-03T23:59:09.308Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Interface MapRouteLineInitializedCallback

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface MapRouteLineInitializedCallback

    ```

    A call back that can be used to indicate that the route line layers have been added to the current style.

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onInitialized](./MapRouteLineInitializedCallback.md#onInitialized\(com.trimblemaps.navigation.ui.route.RouteLineLayerIds\))([RouteLineLayerIds](./RouteLineLayerIds.md) routeLineLayerIds)` | This will be called to indicate that the route line layers have been added to the current style. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onInitialized

            ```
             abstract Unit onInitialized(RouteLineLayerIds routeLineLayerIds)
            ```

            This will be called to indicate that the route line layers have been added to the current style.

            **Parameters:**

            `routeLineLayerIds` - the layer IDs for the primary and alternative route lines
