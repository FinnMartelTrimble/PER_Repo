---
title: "Class RouteBubble"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/com/trimblemaps/mapsdk/plugins/route/RouteBubble.html"
fetched_at: "2026-11-03T23:41:34.619Z"
---

Package [com.trimblemaps.mapsdk.plugins.route](./package-summary.md)

# Class RouteBubble

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.route.RouteBubble

* * *

public class RouteBubble extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[RouteBubble.BubbleData](./RouteBubble.BubbleData.md "class in com.trimblemaps.mapsdk.plugins.route")`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[RouteBubble](#%3Cinit%3E\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(android.content.Context context, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[addLayer](#addLayer\(\))()`

    `void`

    `[addRouteSelectedListener](#addRouteSelectedListener\(com.trimblemaps.mapsdk.plugins.route.RouteSelectedListener\))([RouteSelectedListener](./RouteSelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.route") routeSelectedListener)`

    `void`

    `[removeBubble](#removeBubble\(\))()`

    `void`

    `[updateSource](#updateSource\(com.trimblemaps.geojson.FeatureCollection\))(com.trimblemaps.geojson.FeatureCollection featureCollection)`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#constructor-detail)

    -   ### RouteBubble [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#\<init\>\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))

        public RouteBubble(android.content.Context context, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-detail)

    -   ### addRouteSelectedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#addRouteSelectedListener\(com.trimblemaps.mapsdk.plugins.route.RouteSelectedListener\))

        public void addRouteSelectedListener([RouteSelectedListener](./RouteSelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.route") routeSelectedListener)

    -   ### addLayer [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#addLayer\(\))

        public void addLayer()

    -   ### updateSource [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#updateSource\(com.trimblemaps.geojson.FeatureCollection\))

        public void updateSource(com.trimblemaps.geojson.FeatureCollection featureCollection)

    -   ### removeBubble [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#removeBubble\(\))

        public void removeBubble()
