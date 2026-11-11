---
title: "MapRouteSourceProvider 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/route/MapRouteSourceProvider.html"
fetched_at: "2026-11-03T23:58:52.431Z"
---

Package [com.trimblemaps.navigation.ui.internal.route](./package-summary.md)

## Class MapRouteSourceProvider

-   **All Implemented Interfaces:**

    * * *

    ```
    public class MapRouteSourceProvider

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
        | `[MapRouteSourceProvider](#MapRouteSourceProvider\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `GeoJsonSource` | `[build](./MapRouteSourceProvider.md#build\(java.lang.String,com.trimblemaps.geojson.FeatureCollection,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) id, FeatureCollection featureCollection, GeoJsonOptions options)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### MapRouteSourceProvider

            ```
            MapRouteSourceProvider()
            ```

    -   ### Method Detail

        -   #### build

            ```
            @NonNull() GeoJsonSource build(String id, FeatureCollection featureCollection, GeoJsonOptions options)
            ```
