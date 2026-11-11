---
title: "Class Route.Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/com/trimblemaps/mapsdk/plugins/route/Route.Builder.html"
fetched_at: "2026-11-03T23:41:34.087Z"
---

Package [com.trimblemaps.mapsdk.plugins.route](./package-summary.md)

# Class Route.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.route.Route.Builder

**Enclosing class:**

`[Route](./Route.md "class in com.trimblemaps.mapsdk.plugins.route")`

* * *

public abstract static class Route.Builder extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[Builder](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[boundingBox](#boundingBox\(com.trimblemaps.mapsdk.geometry.LatLngBounds\))(com.trimblemaps.mapsdk.geometry.LatLngBounds value)`

    `[Route](./Route.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[build](#build\(\))()`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[color](#color\(int\))(int value)`

    `[Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[directions](#directions\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(com.trimblemaps.api.directions.v1.models.DirectionsRoute route)`

    `[Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[directions](#directions\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.directions.v1.models.DirectionsRoute> routes)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[distance](#distance\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")> value)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[duration](#duration\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")> value)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[firstStopNumber](#firstStopNumber\(int\))(int value)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[id](#id\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[requestCallback](#requestCallback\(com.trimblemaps.mapsdk.plugins.route.RouteRequestCallback\))([RouteRequestCallback](./RouteRequestCallback.md "interface in com.trimblemaps.mapsdk.plugins.route") value)`

    `[Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[routeLine](#routeLine\(com.trimblemaps.geojson.LineString\))(com.trimblemaps.geojson.LineString value)`

    `[Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[routeLine](#routeLine\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") encodedLine, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") geometries)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[routeLines](#routeLines\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.LineString> value)`

    `[Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[routeLines](#routeLines\(java.util.List,java.lang.String\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")> encodedLines, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") geometries)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[routeOptions](#routeOptions\(com.trimblemaps.api.directions.v1.models.RouteOptions\))(com.trimblemaps.api.directions.v1.models.RouteOptions value)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[stopProperties](#stopProperties\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.google.gson.JsonObject> value)`

    `abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[stops](#stops\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point> value)`

    `[Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route")`

    `[stopsFromLatLngs](#stopsFromLatLngs\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> value)`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#constructor-detail)

    -   ### Builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#\<init\>\(\))

        public Builder()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-detail)

    -   ### id [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#id\(java.lang.String\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") id(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

    -   ### color [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#color\(int\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") color(@ColorInt int value)

    -   ### firstStopNumber [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#firstStopNumber\(int\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") firstStopNumber(int value)

    -   ### duration [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#duration\(java.util.List\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") duration([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")\> value)

    -   ### distance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#distance\(java.util.List\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") distance([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")\> value)

    -   ### stopProperties [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#stopProperties\(java.util.List\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") stopProperties(@Nullable [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.google.gson.JsonObject> value)

    -   ### routeOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#routeOptions\(com.trimblemaps.api.directions.v1.models.RouteOptions\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") routeOptions(@NonNull com.trimblemaps.api.directions.v1.models.RouteOptions value)

    -   ### requestCallback [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#requestCallback\(com.trimblemaps.mapsdk.plugins.route.RouteRequestCallback\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") requestCallback(@Nullable [RouteRequestCallback](./RouteRequestCallback.md "interface in com.trimblemaps.mapsdk.plugins.route") value)

    -   ### routeLines [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#routeLines\(java.util.List\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") routeLines([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.LineString> value)

    -   ### routeLine [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#routeLine\(com.trimblemaps.geojson.LineString\))

        public [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") routeLine(com.trimblemaps.geojson.LineString value)

    -   ### routeLines [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#routeLines\(java.util.List,java.lang.String\))

        public [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") routeLines([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\> encodedLines, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") geometries)

    -   ### routeLine [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#routeLine\(java.lang.String,java.lang.String\))

        public [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") routeLine([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") encodedLine, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") geometries)

    -   ### stops [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#stops\(java.util.List\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") stops([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point> value)

    -   ### stopsFromLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#stopsFromLatLngs\(java.util.List\))

        public [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") stopsFromLatLngs([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> value)

    -   ### directions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#directions\(java.util.List\))

        public [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") directions(@NonNull [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.directions.v1.models.DirectionsRoute> routes)

    -   ### directions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#directions\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))

        public [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") directions(com.trimblemaps.api.directions.v1.models.DirectionsRoute route)

    -   ### boundingBox [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#boundingBox\(com.trimblemaps.mapsdk.geometry.LatLngBounds\))

        public abstract [Route.Builder](./Route.Builder.md "class in com.trimblemaps.mapsdk.plugins.route") boundingBox(com.trimblemaps.mapsdk.geometry.LatLngBounds value)

    -   ### build [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#build\(\))

        public [Route](./Route.md "class in com.trimblemaps.mapsdk.plugins.route") build()
