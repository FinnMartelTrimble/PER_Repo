---
title: "Class Route"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/com/trimblemaps/mapsdk/plugins/route/Route.html"
fetched_at: "2026-11-03T23:41:32.559Z"
---

Package [com.trimblemaps.mapsdk.plugins.route](./package-summary.md)

# Class Route

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.route.Route

* * *

public abstract class Route extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[Route](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `abstract com.trimblemaps.mapsdk.geometry.LatLngBounds`

    `[boundingBox](#boundingBox\(\))()`

    `static [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[builder](#builder\(\))()`

    `abstract int`

    `[color](#color\(\))()`

    `abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")>`

    `[distance](#distance\(\))()`

    `abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")>`

    `[duration](#duration\(\))()`

    `abstract int`

    `[firstStopNumber](#firstStopNumber\(\))()`

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[id](#id\(\))()`

    `abstract [RouteRequestCallback](./RouteRequestCallback.md "interface in com.trimblemaps.mapsdk.plugins.route")`

    `[requestCallback](#requestCallback\(\))()`

    `com.trimblemaps.geojson.LineString`

    `[routeLine](#routeLine\(\))()`

    `abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.LineString>`

    `[routeLines](#routeLines\(\))()`

    `abstract com.trimblemaps.api.directions.v1.models.RouteOptions`

    `[routeOptions](#routeOptions\(\))()`

    `abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.google.gson.JsonObject>`

    `[stopProperties](#stopProperties\(\))()`

    `abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point>`

    `[stops](#stops\(\))()`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[toBuilder](#toBuilder\(\))()`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#constructor-detail)

    -   ### Route [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#\<init\>\(\))

        public Route()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-detail)

    -   ### id [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#id\(\))

        @NonNull public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id()

    -   ### color [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#color\(\))

        @ColorInt public abstract int color()

    -   ### firstStopNumber [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#firstStopNumber\(\))

        public abstract int firstStopNumber()

    -   ### duration [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#duration\(\))

        public abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")\> duration()

    -   ### distance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#distance\(\))

        public abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")\> distance()

    -   ### stopProperties [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#stopProperties\(\))

        @Nullable public abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.google.gson.JsonObject> stopProperties()

    -   ### routeOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#routeOptions\(\))

        @Nullable public abstract com.trimblemaps.api.directions.v1.models.RouteOptions routeOptions()

    -   ### requestCallback [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#requestCallback\(\))

        @Nullable public abstract [RouteRequestCallback](./RouteRequestCallback.md "interface in com.trimblemaps.mapsdk.plugins.route") requestCallback()

    -   ### routeLines [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#routeLines\(\))

        @Nullable public abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.LineString> routeLines()

    -   ### routeLine [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#routeLine\(\))

        @Nullable public com.trimblemaps.geojson.LineString routeLine()

    -   ### stops [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#stops\(\))

        @Nullable public abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point> stops()

    -   ### boundingBox [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#boundingBox\(\))

        @Nullable public abstract com.trimblemaps.mapsdk.geometry.LatLngBounds boundingBox()

    -   ### builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#builder\(\))

        public static [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") builder()

    -   ### toBuilder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#toBuilder\(\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") toBuilder()
