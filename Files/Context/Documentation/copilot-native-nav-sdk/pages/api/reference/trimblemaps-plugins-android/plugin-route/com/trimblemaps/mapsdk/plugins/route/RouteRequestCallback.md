---
title: "Interface RouteRequestCallback"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/com/trimblemaps/mapsdk/plugins/route/RouteRequestCallback.html"
fetched_at: "2026-11-03T23:41:39.089Z"
---

Package [com.trimblemaps.mapsdk.plugins.route](./package-summary.md)

# Interface RouteRequestCallback

* * *

public interface RouteRequestCallback

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract Methods

    Modifier and Type

    Method

    Description

    `void`

    `[onRequestFailure](#onRequestFailure\(java.lang.Throwable,com.trimblemaps.api.directions.v1.models.RouteOptions\))([Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable, com.trimblemaps.api.directions.v1.models.RouteOptions routeOptions)`

    `void`

    `[onRouteReady](#onRouteReady\(com.trimblemaps.api.directions.v1.models.DirectionsResponse\))(com.trimblemaps.api.directions.v1.models.DirectionsResponse route)`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#method-detail)

    -   ### onRouteReady [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#onRouteReady\(com.trimblemaps.api.directions.v1.models.DirectionsResponse\))

        void onRouteReady(com.trimblemaps.api.directions.v1.models.DirectionsResponse route)

    -   ### onRequestFailure [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-route/link.svg)](#onRequestFailure\(java.lang.Throwable,com.trimblemaps.api.directions.v1.models.RouteOptions\))

        void onRequestFailure([Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable, com.trimblemaps.api.directions.v1.models.RouteOptions routeOptions)
