---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/map/NavigationTrimbleMapsMap.Builder.html"
fetched_at: "2026-11-03T23:59:38.388Z"
---

Package [com.trimblemaps.navigation.ui.map](./package-summary.md)

## Class NavigationTrimbleMapsMap.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public class NavigationTrimbleMapsMap.Builder

    ```

    Creates [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) object.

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
        | `[NavigationTrimbleMapsMap.Builder](#NavigationTrimbleMapsMap.Builder\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,androidx.lifecycle.LifecycleOwner\))(MapView mapView, TrimbleMapsMap trimbleMapsMap, [LifecycleOwner](https://developer.android.com/reference/kotlin/androidx/lifecycle/LifecycleOwner.html) lifecycleOwner)` | [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) builder. |
        | `[NavigationTrimbleMapsMap.Builder](#NavigationTrimbleMapsMap.Builder\(com.trimblemaps.mapsdk.maps.MapSurface,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,androidx.lifecycle.LifecycleOwner\))(MapSurface mapSurface, TrimbleMapsMap trimbleMapsMap, [LifecycleOwner](https://developer.android.com/reference/kotlin/androidx/lifecycle/LifecycleOwner.html) lifecycleOwner)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[NavigationTrimbleMapsMap.Builder](./NavigationTrimbleMapsMap.Builder.md)` | `[routeBelowLayerId](./NavigationTrimbleMapsMap.Builder.md#routeBelowLayerId\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) routeBelowLayerId)` |  |
        | `[NavigationTrimbleMapsMap.Builder](./NavigationTrimbleMapsMap.Builder.md)` | `[vanishRouteLineEnabled](./NavigationTrimbleMapsMap.Builder.md#vanishRouteLineEnabled\(boolean\))(boolean vanishRouteLineEnabled)` |  |
        | `[NavigationTrimbleMapsMap.Builder](./NavigationTrimbleMapsMap.Builder.md)` | `[vanishingRouteLineUpdateIntervalNano](./NavigationTrimbleMapsMap.Builder.md#vanishingRouteLineUpdateIntervalNano\(long\))(long vanishingRouteLineUpdateIntervalNano)` | Set minimum update interval (in nanoseconds) of the vanishing point when enabled. |
        | `[NavigationTrimbleMapsMap.Builder](./NavigationTrimbleMapsMap.Builder.md)` | `[useSpecializedLocationLayer](./NavigationTrimbleMapsMap.Builder.md#useSpecializedLocationLayer\(boolean\))(boolean useSpecializedLocationLayer)` |  |
        | `[NavigationTrimbleMapsMap.Builder](./NavigationTrimbleMapsMap.Builder.md)` | `[withRouteClickPadding](./NavigationTrimbleMapsMap.Builder.md#withRouteClickPadding\(float\))(float padding)` | Indicates the size of the bounding box used to determine which route line was clicked. |
        | `[NavigationTrimbleMapsMap.Builder](./NavigationTrimbleMapsMap.Builder.md)` | `[withSourceMaxZoom](./NavigationTrimbleMapsMap.Builder.md#withSourceMaxZoom\(int\))(int sourceMaxZoom)` | Maximum zoom level at which to route line tiles are created and over-zoomed otherwise (higher means greater detail at high zoom levels). |
        | `[NavigationTrimbleMapsMap.Builder](./NavigationTrimbleMapsMap.Builder.md)` | `[withSourceTolerance](./NavigationTrimbleMapsMap.Builder.md#withSourceTolerance\(float\))(float sourceTolerance)` | Douglas-Peucker simplification tolerance (higher means simpler geometries and faster performance) for the GeoJsonSources created to display the route line. |
        | `[NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md)` | `[build](./NavigationTrimbleMapsMap.Builder.md#build\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationTrimbleMapsMap.Builder

            ```
            NavigationTrimbleMapsMap.Builder(MapView mapView, TrimbleMapsMap trimbleMapsMap, LifecycleOwner lifecycleOwner)
            ```

            [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) builder.

            **Parameters:**

            `mapView` - MapView

            `trimbleMapsMap` - TrimbleMapsMap

            `lifecycleOwner` - [LifecycleOwner](https://developer.android.com/reference/kotlin/androidx/lifecycle/LifecycleOwner.html)

        -   #### NavigationTrimbleMapsMap.Builder

            ```
            NavigationTrimbleMapsMap.Builder(MapSurface mapSurface, TrimbleMapsMap trimbleMapsMap, LifecycleOwner lifecycleOwner)
            ```

    -   ### Method Detail

        -   #### routeBelowLayerId

            ```
             NavigationTrimbleMapsMap.Builder routeBelowLayerId(String routeBelowLayerId)
            ```

            **Parameters:**

            `routeBelowLayerId` - optionally pass in a layer id to place the route line below

        -   #### vanishRouteLineEnabled

            ```
             NavigationTrimbleMapsMap.Builder vanishRouteLineEnabled(boolean vanishRouteLineEnabled)
            ```

            **Parameters:**

            `vanishRouteLineEnabled` - determines if the route line should vanish behind the puck during navigation.

        -   #### vanishingRouteLineUpdateIntervalNano

            ```
             NavigationTrimbleMapsMap.Builder vanishingRouteLineUpdateIntervalNano(long vanishingRouteLineUpdateIntervalNano)
            ```

            Set minimum update interval (in nanoseconds) of the vanishing point when enabled.

            Defaults to [DEFAULT\_VANISHING\_POINT\_MIN\_UPDATE\_INTERVAL\_NANO](../NavigationConstants.md#DEFAULT_VANISHING_POINT_MIN_UPDATE_INTERVAL_NANO). Decreasing this number will improve the smoothness of updates but impact the performance.

            **Parameters:**

            `vanishingRouteLineUpdateIntervalNano` - minimum update interval

        -   #### useSpecializedLocationLayer

            ```
             NavigationTrimbleMapsMap.Builder useSpecializedLocationLayer(boolean useSpecializedLocationLayer)
            ```

            **Parameters:**

            `useSpecializedLocationLayer` - determines if the location puck should use a specialized render layer.

        -   #### withRouteClickPadding

            ```
             NavigationTrimbleMapsMap.Builder withRouteClickPadding(float padding)
            ```

            Indicates the size of the bounding box used to determine which route line was clicked. Upon a map click an attempt will be made to find a route line intersecting the bounding box. This is used to select alternative route lines on the map. Larger values result in a larger bounding box requiring less accuracy on the part of the user. You should use the device's screen density in determining what value to use here rather than a single value for all devices.

            **Parameters:**

            `padding` - value in pixels

        -   #### withSourceMaxZoom

            ```
            @NonNull() NavigationTrimbleMapsMap.Builder withSourceMaxZoom(int sourceMaxZoom)
            ```

            Maximum zoom level at which to route line tiles are created and over-zoomed otherwise (higher means greater detail at high zoom levels). Defaults to 16.

        -   #### withSourceTolerance

            ```
            @NonNull() NavigationTrimbleMapsMap.Builder withSourceTolerance(float sourceTolerance)
            ```

            Douglas-Peucker simplification tolerance (higher means simpler geometries and faster performance) for the GeoJsonSources created to display the route line. Defaults to 0.375.

        -   #### build

            ```
             NavigationTrimbleMapsMap build()
            ```
