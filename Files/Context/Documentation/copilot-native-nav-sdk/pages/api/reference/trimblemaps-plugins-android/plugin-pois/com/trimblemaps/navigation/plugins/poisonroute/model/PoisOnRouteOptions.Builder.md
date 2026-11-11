---
title: "Class PoisOnRouteOptions.Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/com/trimblemaps/navigation/plugins/poisonroute/model/PoisOnRouteOptions.Builder.html"
fetched_at: "2026-11-04T00:03:26.722Z"
---

Package [com.trimblemaps.navigation.plugins.poisonroute.model](./package-summary.md)

# Class PoisOnRouteOptions.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions.Builder

**Enclosing class:**

`[PoisOnRouteOptions](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

* * *

public abstract static class PoisOnRouteOptions.Builder extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Build a new instance of the [`PoisOnRouteOptions`](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") class using this inner builder class.

**Since:**

0.1.0

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[Builder](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[PoisOnRouteOptions](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[build](#build\(\))()`

    Build a new instance of the [`PoisOnRouteOptions`](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") class using the characteristics set in this [`PoisOnRouteOptions.Builder`](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model").

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[directions](#directions\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.directions.v1.models.DirectionsRoute> routes)`

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[geometryIndex](#geometryIndex\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") geometryIndex)`

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[legIndex](#legIndex\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") legIndex)`

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[maxDistanceAhead](#maxDistanceAhead\(java.lang.Double\))([Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") maxDistanceAhead)`

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[placeOptions](#placeOptions\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions placeOptions)`

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[routeOptions](#routeOptions\(com.trimblemaps.api.directions.v1.models.RouteOptions\))(com.trimblemaps.api.directions.v1.models.RouteOptions routeOptions)`

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[timeout](#timeout\(int\))(int timeout)`

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[tripId](#tripId\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") uuid)`

    `abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[viewMode](#viewMode\(int\))(int mode)`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#constructor-detail)

    -   ### Builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#\<init\>\(\))

        public Builder()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-detail)

    -   ### placeOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#placeOptions\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") placeOptions(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions placeOptions)

    -   ### viewMode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#viewMode\(int\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") viewMode(@IntRange(from=1L,to=3L) int mode)

    -   ### routeOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#routeOptions\(com.trimblemaps.api.directions.v1.models.RouteOptions\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") routeOptions(@Nullable com.trimblemaps.api.directions.v1.models.RouteOptions routeOptions)

    -   ### maxDistanceAhead [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#maxDistanceAhead\(java.lang.Double\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") maxDistanceAhead(@Nullable [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") maxDistanceAhead)

    -   ### tripId [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#tripId\(java.lang.String\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") tripId(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") uuid)

    -   ### legIndex [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#legIndex\(java.lang.Integer\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") legIndex(@Nullable [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") legIndex)

    -   ### geometryIndex [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#geometryIndex\(java.lang.Integer\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") geometryIndex(@Nullable [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") geometryIndex)

    -   ### directions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#directions\(java.util.List\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") directions(@NonNull [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.directions.v1.models.DirectionsRoute> routes)

    -   ### timeout [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#timeout\(int\))

        public abstract [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") timeout(int timeout)

    -   ### build [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#build\(\))

        public [PoisOnRouteOptions](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") build()

        Build a new instance of the [`PoisOnRouteOptions`](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") class using the characteristics set in this [`PoisOnRouteOptions.Builder`](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model").

        **Returns:**

        a new instance of the [`PoisOnRouteOptions`](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") class

        **Since:**

        0.1.0
