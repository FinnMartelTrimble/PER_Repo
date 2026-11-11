---
title: "MapRouteBubble 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/MapRouteBubble.html"
fetched_at: "2026-11-03T23:57:53.582Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Class MapRouteBubble

-   **All Implemented Interfaces:**

    * * *

    ```
    public class MapRouteBubble

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[BUBBLE_SOURCE_ID](./MapRouteBubble.md#BUBBLE_SOURCE_ID)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[BUBBLE_LAYER](./MapRouteBubble.md#BUBBLE_LAYER)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[MapRouteBubble](#MapRouteBubble\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, TrimbleMapsMap trimbleMap)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `void` | `[addRouteSelectedListener](./MapRouteBubble.md#addRouteSelectedListener\(com.trimblemaps.navigation.ui.route.OnRouteSelectionChangeListener\))([OnRouteSelectionChangeListener](./OnRouteSelectionChangeListener.md) routeSelectedListener)` |  |
        | `void` | `[addBubbleLayer](./MapRouteBubble.md#addBubbleLayer\(com.trimblemaps.geojson.FeatureCollection,java.util.List\))(FeatureCollection featureCollection, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute> directionsRoutes)` |  |
        | `void` | `[removeBubble](./MapRouteBubble.md#removeBubble\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### MapRouteBubble

            ```
            MapRouteBubble(Context context, TrimbleMapsMap trimbleMap)
            ```

    -   ### Method Detail

        -   #### addRouteSelectedListener

            ```
             void addRouteSelectedListener(OnRouteSelectionChangeListener routeSelectedListener)
            ```

        -   #### addBubbleLayer

            ```
             void addBubbleLayer(FeatureCollection featureCollection, List<DirectionsRoute> directionsRoutes)
            ```

        -   #### removeBubble

            ```
             void removeBubble()
            ```
