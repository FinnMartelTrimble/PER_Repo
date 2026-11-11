---
title: "Interface PoisOnRouteCallback"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/com/trimblemaps/navigation/plugins/poisonroute/ui/PoisOnRouteCallback.html"
fetched_at: "2026-11-04T00:03:31.906Z"
---

Package [com.trimblemaps.navigation.plugins.poisonroute.ui](./package-summary.md)

# Interface PoisOnRouteCallback

* * *

public interface PoisOnRouteCallback

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract Methods

    Modifier and Type

    Method

    Description

    `void`

    `[onFailure](#onFailure\(java.lang.Throwable\))([Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable)`

    `void`

    `[onResponse](#onResponse\(com.trimblemaps.api.poi.v1.models.PoisResponse\))(com.trimblemaps.api.poi.v1.models.PoisResponse response)`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-detail)

    -   ### onResponse [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#onResponse\(com.trimblemaps.api.poi.v1.models.PoisResponse\))

        void onResponse(com.trimblemaps.api.poi.v1.models.PoisResponse response)

    -   ### onFailure [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#onFailure\(java.lang.Throwable\))

        void onFailure([Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable)
