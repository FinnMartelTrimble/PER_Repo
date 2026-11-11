---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/NavigationMapRoute.Builder.html"
fetched_at: "2026-11-03T23:59:40.784Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Class NavigationMapRoute.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public class NavigationMapRoute.Builder

    ```

    The Builder of [NavigationMapRoute](./NavigationMapRoute.md).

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
        | `[NavigationMapRoute.Builder](#NavigationMapRoute.Builder\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,androidx.lifecycle.LifecycleOwner\))(MapView mapView, TrimbleMapsMap trimbleMapsMap, [LifecycleOwner](https://developer.android.com/reference/kotlin/androidx/lifecycle/LifecycleOwner.html) lifecycleOwner)` | Instantiates a new Builder. |
        | `[NavigationMapRoute.Builder](#NavigationMapRoute.Builder\(com.trimblemaps.mapsdk.maps.MapSurface,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,androidx.lifecycle.LifecycleOwner\))(MapSurface mapSurface, TrimbleMapsMap trimbleMapsMap, [LifecycleOwner](https://developer.android.com/reference/kotlin/androidx/lifecycle/LifecycleOwner.html) lifecycleOwner)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withTrimbleMapsNavigation](./NavigationMapRoute.Builder.md#withTrimbleMapsNavigation\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() TrimbleMapsNavigation navigation)` | An instance of the TrimbleMapsNavigation object. |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withVanishRouteLineEnabled](./NavigationMapRoute.Builder.md#withVanishRouteLineEnabled\(boolean\))(boolean enabled)` |  |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withStyle](./NavigationMapRoute.Builder.md#withStyle\(int\))(@[StyleRes](https://developer.android.com/reference/kotlin/androidx/annotation/StyleRes.html)() int styleRes)` | Style resource with custom route colors, scale, etc. |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withBelowLayer](./NavigationMapRoute.Builder.md#withBelowLayer\(java.lang.String\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [String](https://developer.android.com/reference/kotlin/java/lang/String.html) belowLayer)` | BelowLayer optionally pass in a layer id to place the route line below |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withRouteStyleDescriptors](./NavigationMapRoute.Builder.md#withRouteStyleDescriptors\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[RouteStyleDescriptor](./RouteStyleDescriptor.md)> routeStyleDescriptors)` | RouteStyleDescriptors can be used for programmatically styling the route lines. |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withVanishingRouteLineUpdateIntervalNano](./NavigationMapRoute.Builder.md#withVanishingRouteLineUpdateIntervalNano\(long\))(long vanishingRouteLineUpdateIntervalNano)` | Set minimum update interval (in nanoseconds) of the vanishing point when enabled. |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withRouteClickPadding](./NavigationMapRoute.Builder.md#withRouteClickPadding\(float\))(float padding)` | Indicates the size of the bounding box used to determine which route line was clicked. |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withRouteLineInitializedCallback](./NavigationMapRoute.Builder.md#withRouteLineInitializedCallback\(com.trimblemaps.navigation.ui.route.MapRouteLineInitializedCallback\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [MapRouteLineInitializedCallback](./MapRouteLineInitializedCallback.md) routeLineInitializedCallback)` | Indicate that the route line layer has been added to the current style |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withSourceMaxZoom](./NavigationMapRoute.Builder.md#withSourceMaxZoom\(int\))(int sourceMaxZoom)` | Maximum zoom level at which to route line tiles are created and over-zoomed otherwise (higher means greater detail at high zoom levels). |
        | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | `[withSourceTolerance](./NavigationMapRoute.Builder.md#withSourceTolerance\(float\))(float sourceTolerance)` | Douglas-Peucker simplification tolerance (higher means simpler geometries and faster performance) for the GeoJsonSources created to display the route line. |
        | `[NavigationMapRoute](./NavigationMapRoute.md)` | `[build](./NavigationMapRoute.Builder.md#build\(\))()` | Build an instance of [NavigationMapRoute](./NavigationMapRoute.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationMapRoute.Builder

            ```
            NavigationMapRoute.Builder(MapView mapView, TrimbleMapsMap trimbleMapsMap, LifecycleOwner lifecycleOwner)
            ```

            Instantiates a new Builder.

            **Parameters:**

            `mapView` - the MapView to apply the route to

            `trimbleMapsMap` - the TrimbleMapsMap to apply route with

            `lifecycleOwner` - provides lifecycle for the component

        -   #### NavigationMapRoute.Builder

            ```
            NavigationMapRoute.Builder(MapSurface mapSurface, TrimbleMapsMap trimbleMapsMap, LifecycleOwner lifecycleOwner)
            ```

    -   ### Method Detail

        -   #### withTrimbleMapsNavigation

            ```
            @NonNull() NavigationMapRoute.Builder withTrimbleMapsNavigation(@Nullable() TrimbleMapsNavigation navigation)
            ```

            An instance of the TrimbleMapsNavigation object. Default is null that means your route won't consider rerouting during a navigation session.

        -   #### withVanishRouteLineEnabled

            ```
            @NonNull() NavigationMapRoute.Builder withVanishRouteLineEnabled(boolean enabled)
            ```

            **Parameters:**

            `enabled` - determines if the route line should vanish behind the puck during navigation.

        -   #### withStyle

            ```
            @NonNull() NavigationMapRoute.Builder withStyle(@StyleRes() int styleRes)
            ```

            Style resource with custom route colors, scale, etc. Default value is R.style.NavigationMapRoute

        -   #### withBelowLayer

            ```
            @NonNull() NavigationMapRoute.Builder withBelowLayer(@Nullable() String belowLayer)
            ```

            BelowLayer optionally pass in a layer id to place the route line below

        -   #### withRouteStyleDescriptors

            ```
            @NonNull() NavigationMapRoute.Builder withRouteStyleDescriptors(List<RouteStyleDescriptor> routeStyleDescriptors)
            ```

            RouteStyleDescriptors can be used for programmatically styling the route lines.

        -   #### withVanishingRouteLineUpdateIntervalNano

            ```
            @NonNull() NavigationMapRoute.Builder withVanishingRouteLineUpdateIntervalNano(long vanishingRouteLineUpdateIntervalNano)
            ```

            Set minimum update interval (in nanoseconds) of the vanishing point when enabled.

            Defaults to [DEFAULT\_VANISHING\_POINT\_MIN\_UPDATE\_INTERVAL\_NANO](../NavigationConstants.md#DEFAULT_VANISHING_POINT_MIN_UPDATE_INTERVAL_NANO). Decreasing this number will improve the smoothness of updates but impact the performance.

        -   #### withRouteClickPadding

            ```
            @NonNull() NavigationMapRoute.Builder withRouteClickPadding(float padding)
            ```

            Indicates the size of the bounding box used to determine which route line was clicked. Upon a map click an attempt will be made to find a route line intersecting the bounding box. This is used to select alternative route lines on the map. Larger values result in a larger bounding box requiring less accuracy on the part of the user. You should use the device's screen density in determining what value to use here rather than a single value for all devices.

            **Parameters:**

            `padding` - value in pixels

        -   #### withRouteLineInitializedCallback

            ```
            @NonNull() NavigationMapRoute.Builder withRouteLineInitializedCallback(@Nullable() MapRouteLineInitializedCallback routeLineInitializedCallback)
            ```

            Indicate that the route line layer has been added to the current style

        -   #### withSourceMaxZoom

            ```
            @NonNull() NavigationMapRoute.Builder withSourceMaxZoom(int sourceMaxZoom)
            ```

            Maximum zoom level at which to route line tiles are created and over-zoomed otherwise (higher means greater detail at high zoom levels). Defaults to 16.

        -   #### withSourceTolerance

            ```
            @NonNull() NavigationMapRoute.Builder withSourceTolerance(float sourceTolerance)
            ```

            Douglas-Peucker simplification tolerance (higher means simpler geometries and faster performance) for the GeoJsonSources created to display the route line. Defaults to 0.375.

        -   #### build

            ```
            @NonNull() NavigationMapRoute build()
            ```

            Build an instance of [NavigationMapRoute](./NavigationMapRoute.md)
