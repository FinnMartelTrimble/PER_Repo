---
title: "MapRouteEtaBubbles 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/MapRouteEtaBubbles.html"
fetched_at: "2026-11-03T23:57:57.115Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Class MapRouteEtaBubbles

-   **All Implemented Interfaces:**

    * * *

    ```
    public class MapRouteEtaBubbles

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ETA_BUBBLE_SOURCE_ID](./MapRouteEtaBubbles.md#ETA_BUBBLE_SOURCE_ID)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ETA_BUBBLE_LAYER](./MapRouteEtaBubbles.md#ETA_BUBBLE_LAYER)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[MapRouteEtaBubbles](#MapRouteEtaBubbles\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, TrimbleMapsMap trimbleMap)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `void` | `[addEtaBubbleLayer](./MapRouteEtaBubbles.md#addEtaBubbleLayer\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(DirectionsRoute route)` |  |
        | `void` | `[removeEtaBubble](./MapRouteEtaBubbles.md#removeEtaBubble\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[timeFormatString](./MapRouteEtaBubbles.md#timeFormatString\(java.util.Calendar\))([Calendar](https://developer.android.com/reference/kotlin/java/util/Calendar.html) cal)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### MapRouteEtaBubbles

            ```
            MapRouteEtaBubbles(Context context, TrimbleMapsMap trimbleMap)
            ```

    -   ### Method Detail

        -   #### addEtaBubbleLayer

            ```
             void addEtaBubbleLayer(DirectionsRoute route)
            ```

        -   #### removeEtaBubble

            ```
             void removeEtaBubble()
            ```

        -   #### timeFormatString

            ```
             String timeFormatString(Calendar cal)
            ```
