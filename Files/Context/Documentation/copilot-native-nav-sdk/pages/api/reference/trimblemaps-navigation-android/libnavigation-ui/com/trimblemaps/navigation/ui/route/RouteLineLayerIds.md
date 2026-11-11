---
title: "RouteLineLayerIds 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/RouteLineLayerIds.html"
fetched_at: "2026-11-03T23:59:10.779Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Class RouteLineLayerIds

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteLineLayerIds

    ```

    Contains the values for the primary and alternative route line layer ID's

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[primaryRouteTrafficLineLayerId](./RouteLineLayerIds.md#primaryRouteTrafficLineLayerId)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[primaryRouteLineLayerId](./RouteLineLayerIds.md#primaryRouteLineLayerId)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[alternativeRouteLineLayerIds](./RouteLineLayerIds.md#alternativeRouteLineLayerIds)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteLineLayerIds](#RouteLineLayerIds\(java.lang.String,java.lang.String,java.util.List\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) primaryRouteTrafficLineLayerId, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) primaryRouteLineLayerId, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)> alternativeRouteLineLayerIds)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getPrimaryRouteTrafficLineLayerId](./RouteLineLayerIds.md#getPrimaryRouteTrafficLineLayerId\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getPrimaryRouteLineLayerId](./RouteLineLayerIds.md#getPrimaryRouteLineLayerId\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[getAlternativeRouteLineLayerIds](./RouteLineLayerIds.md#getAlternativeRouteLineLayerIds\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteLineLayerIds

            ```
            RouteLineLayerIds(String primaryRouteTrafficLineLayerId, String primaryRouteLineLayerId, List<String> alternativeRouteLineLayerIds)
            ```

            **Parameters:**

            `primaryRouteTrafficLineLayerId` - the layer ID for the traffic line layer

            `primaryRouteLineLayerId` - the layer ID for the primary route line

            `alternativeRouteLineLayerIds` - the layer IDs for the alternative route line(s)

    -   ### Method Detail

        -   #### getPrimaryRouteTrafficLineLayerId

            ```
             final String getPrimaryRouteTrafficLineLayerId()
            ```

        -   #### getPrimaryRouteLineLayerId

            ```
             final String getPrimaryRouteLineLayerId()
            ```

        -   #### getAlternativeRouteLineLayerIds

            ```
             final List<String> getAlternativeRouteLineLayerIds()
            ```
