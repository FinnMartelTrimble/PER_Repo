---
title: "Class RoutePlugin"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/com/trimblemaps/mapsdk/plugins/route/RoutePlugin.html"
fetched_at: "2026-11-03T23:41:38.569Z"
---

Package [com.trimblemaps.mapsdk.plugins.route](./package-summary.md)

# Class RoutePlugin

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.route.RoutePlugin

* * *

@UiThread public final class RoutePlugin extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

The Route Plugin allows you to add Trimble MAPS Routes to the Maps SDK for Android.

Initialize this plugin in the `OnMapReadyCallback.onMapReady(TrimbleMapsMap)` and provide a valid instance of `MapView` and `TrimbleMapsMap`.

Use [`setVisibility(boolean)`](#setVisibility\(boolean\)) to switch state of this plugin to enable or disabled. Use [`isVisible()`](#isVisible\(\)) to validate if the plugin is active or not.

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `static final int`

    `[DEFAULT_STOP_ICON_TEXT_COLOR](#DEFAULT_STOP_ICON_TEXT_COLOR)`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[RoutePlugin](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap)`

    Create a route plugin.

    `[RoutePlugin](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,java.lang.String\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayer)`

    Create a route plugin.

    `[RoutePlugin](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,java.lang.String,android.graphics.drawable.Drawable,android.graphics.drawable.Drawable,android.graphics.drawable.Drawable,int\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayer, android.graphics.drawable.Drawable stopStartIconDrawable, android.graphics.drawable.Drawable stopEndIconDrawable, android.graphics.drawable.Drawable stopIconDrawable, int stopIconTextColor)`

    Create a route plugin.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[addRoute](#addRoute\(com.trimblemaps.mapsdk.plugins.route.Route\))([Route](./Route.md "class in com.trimblemaps.mapsdk.plugins.route") route)`

    `void`

    `[addRouteSelectedListener](#addRouteSelectedListener\(com.trimblemaps.mapsdk.plugins.route.RouteSelectedListener\))([RouteSelectedListener](./RouteSelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.route") routeSelectedListener)`

    `void`

    `[clearRoutes](#clearRoutes\(\))()`

    `void`

    `[frameRoute](#frameRoute\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)`

    `void`

    `[frameRoute](#frameRoute\(java.lang.String,int\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, int padding)`

    `void`

    `[frameRoute](#frameRoute\(java.lang.String,int,int,int,int\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, int paddingLeft, int paddingTop, int paddingRight, int paddingBottom)`

    `void`

    `[frameRoutes](#frameRoutes\(\))()`

    `void`

    `[frameRoutes](#frameRoutes\(int\))(int padding)`

    `void`

    `[frameRoutes](#frameRoutes\(int,int,int,int\))(int paddingLeft, int paddingTop, int paddingRight, int paddingBottom)`

    `void`

    `[frameRoutes](#frameRoutes\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] ids)`

    `void`

    `[frameRoutes](#frameRoutes\(java.lang.String%5B%5D,int\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] ids, int padding)`

    `void`

    `[frameRoutes](#frameRoutes\(java.lang.String%5B%5D,int,int,int,int\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] ids, int paddingLeft, int paddingTop, int paddingRight, int paddingBottom)`

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature>`

    `[getClusterChildren](#getClusterChildren\(com.trimblemaps.geojson.Feature\))(com.trimblemaps.geojson.Feature feature)`

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature>`

    `[getClusterChildren](#getClusterChildren\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> features)`

    `boolean`

    `[getClusteringEnabled](#getClusteringEnabled\(\))()`

    `boolean`

    `[getNightMode](#getNightMode\(\))()`

    `[Route](./Route.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[getRoute](#getRoute\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)`

    `boolean`

    `[getShowRouteBubble](#getShowRouteBubble\(\))()`

    `boolean`

    `[isVisible](#isVisible\(\))()`

    Returns true if the route plugin is currently enabled.

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature>`

    `[onMapClick](#onMapClick\(android.graphics.PointF\))(android.graphics.PointF screenPoint)`

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature>`

    `[onMapClick](#onMapClick\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng latLng)`

    `void`

    `[removeBubble](#removeBubble\(\))()`

    `void`

    `[removeRoute](#removeRoute\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)`

    `void`

    `[setClusteringEnabled](#setClusteringEnabled\(boolean\))(boolean enable)`

    `void`

    `[setNightMode](#setNightMode\(boolean\))(boolean isNightMode)`

    `void`

    `[setShowRouteBubble](#setShowRouteBubble\(boolean\))(boolean show)`

    `void`

    `[setVisibility](#setVisibility\(boolean\))(boolean visible)`

    Toggles the visibility of the route layers.

    `void`

    `[updateReadablesTable](#updateReadablesTable\(java.util.HashMap\))([HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang"),[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]> readablesTable)`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#field-detail)

    -   ### DEFAULT\_STOP\_ICON\_TEXT\_COLOR [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#DEFAULT_STOP_ICON_TEXT_COLOR)

        @ColorInt public static final int DEFAULT\_STOP\_ICON\_TEXT\_COLOR

        **See Also:**

        -   [Constant Field Values](../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.route.RoutePlugin.DEFAULT_STOP_ICON_TEXT_COLOR)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#constructor-detail)

    -   ### RoutePlugin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))

        public RoutePlugin(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap)

        Create a route plugin.

        **Parameters:**

        `mapView` - the MapView to apply the route plugin to

        `trimbleMapsMap` - the TrimbleMapsMap to apply route plugin with

    -   ### RoutePlugin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,java.lang.String\))

        public RoutePlugin(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayer)

        Create a route plugin.

        **Parameters:**

        `mapView` - the MapView to apply the route plugin to

        `trimbleMapsMap` - the TrimbleMapsMap to apply route plugin with

        `belowLayer` - the layer id where you'd like the route to display below

    -   ### RoutePlugin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,java.lang.String,android.graphics.drawable.Drawable,android.graphics.drawable.Drawable,android.graphics.drawable.Drawable,int\))

        public RoutePlugin(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayer, @Nullable android.graphics.drawable.Drawable stopStartIconDrawable, @Nullable android.graphics.drawable.Drawable stopEndIconDrawable, @Nullable android.graphics.drawable.Drawable stopIconDrawable, @ColorInt int stopIconTextColor)

        Create a route plugin.

        **Parameters:**

        `mapView` - the MapView to apply the route plugin to

        `trimbleMapsMap` - the TrimbleMapsMap to apply route plugin with

        `belowLayer` - the layer id where you'd like the route to display below

        `stopStartIconDrawable` - custom Drawable to use for the first stop (origin)

        `stopEndIconDrawable` - custom Drawable to use for the last stop (destination)

        `stopIconDrawable` - custom Drawable to use for the intermediate stops

        `stopIconTextColor` - custom color to use for the stop numbers on the intermediate stop icons

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-detail)

    -   ### setClusteringEnabled [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#setClusteringEnabled\(boolean\))

        public void setClusteringEnabled(boolean enable)

    -   ### getClusteringEnabled [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#getClusteringEnabled\(\))

        public boolean getClusteringEnabled()

    -   ### setShowRouteBubble [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#setShowRouteBubble\(boolean\))

        public void setShowRouteBubble(boolean show)

    -   ### getShowRouteBubble [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#getShowRouteBubble\(\))

        public boolean getShowRouteBubble()

    -   ### setNightMode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#setNightMode\(boolean\))

        public void setNightMode(boolean isNightMode)

    -   ### getNightMode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#getNightMode\(\))

        public boolean getNightMode()

    -   ### updateReadablesTable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#updateReadablesTable\(java.util.HashMap\))

        public void updateReadablesTable([HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang"),[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\]> readablesTable)

    -   ### addRoute [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#addRoute\(com.trimblemaps.mapsdk.plugins.route.Route\))

        public void addRoute([Route](./Route.md "class in com.trimblemaps.mapsdk.plugins.route") route)

    -   ### onMapClick [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#onMapClick\(com.trimblemaps.mapsdk.geometry.LatLng\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> onMapClick(com.trimblemaps.mapsdk.geometry.LatLng latLng)

    -   ### onMapClick [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#onMapClick\(android.graphics.PointF\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> onMapClick(android.graphics.PointF screenPoint)

    -   ### getClusterChildren [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#getClusterChildren\(com.trimblemaps.geojson.Feature\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> getClusterChildren(com.trimblemaps.geojson.Feature feature)

    -   ### getClusterChildren [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#getClusterChildren\(java.util.List\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> getClusterChildren([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> features)

    -   ### addRouteSelectedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#addRouteSelectedListener\(com.trimblemaps.mapsdk.plugins.route.RouteSelectedListener\))

        public void addRouteSelectedListener([RouteSelectedListener](./RouteSelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.route") routeSelectedListener)

    -   ### frameRoute [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoute\(java.lang.String\))

        public void frameRoute([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)

    -   ### frameRoute [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoute\(java.lang.String,int\))

        public void frameRoute([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, int padding)

    -   ### frameRoute [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoute\(java.lang.String,int,int,int,int\))

        public void frameRoute([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, int paddingLeft, int paddingTop, int paddingRight, int paddingBottom)

    -   ### frameRoutes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoutes\(\))

        public void frameRoutes()

    -   ### frameRoutes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoutes\(int\))

        public void frameRoutes(int padding)

    -   ### frameRoutes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoutes\(int,int,int,int\))

        public void frameRoutes(int paddingLeft, int paddingTop, int paddingRight, int paddingBottom)

    -   ### frameRoutes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoutes\(java.lang.String[]\))

        public void frameRoutes([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] ids)

    -   ### frameRoutes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoutes\(java.lang.String[],int\))

        public void frameRoutes([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] ids, int padding)

    -   ### frameRoutes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#frameRoutes\(java.lang.String[],int,int,int,int\))

        public void frameRoutes([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] ids, int paddingLeft, int paddingTop, int paddingRight, int paddingBottom)

    -   ### clearRoutes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#clearRoutes\(\))

        public void clearRoutes()

    -   ### removeBubble [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#removeBubble\(\))

        public void removeBubble()

    -   ### removeRoute [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#removeRoute\(java.lang.String\))

        public void removeRoute([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)

    -   ### getRoute [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#getRoute\(java.lang.String\))

        public [Route](./Route.md "class in com.trimblemaps.mapsdk.plugins.route") getRoute([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)

    -   ### isVisible [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#isVisible\(\))

        public boolean isVisible()

        Returns true if the route plugin is currently enabled.

        **Returns:**

        true if enabled, false otherwise

    -   ### setVisibility [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#setVisibility\(boolean\))

        public void setVisibility(boolean visible)

        Toggles the visibility of the route layers.

        **Parameters:**

        `visible` - true for visible, false for none
