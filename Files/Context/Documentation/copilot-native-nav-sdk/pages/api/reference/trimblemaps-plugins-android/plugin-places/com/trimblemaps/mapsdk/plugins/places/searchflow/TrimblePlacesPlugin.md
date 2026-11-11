---
title: "Class TrimblePlacesPlugin"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/searchflow/TrimblePlacesPlugin.html"
fetched_at: "2026-11-04T00:02:50.104Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.searchflow](./package-summary.md)

# Class TrimblePlacesPlugin

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.searchflow.TrimblePlacesPlugin

* * *

public class TrimblePlacesPlugin extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[TrimblePlacesPlugin.PlacesData](./TrimblePlacesPlugin.PlacesData.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow")`

    `static class`

    `[TrimblePlacesPlugin.PlacesGatesData](./TrimblePlacesPlugin.PlacesGatesData.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow")`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[TrimblePlacesPlugin](#%3Cinit%3E\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(android.content.Context context, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap)`

    Constructor without listeners

    `[TrimblePlacesPlugin](#%3Cinit%3E\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsListener,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.PlaceDetailsListener\))(android.content.Context context, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap, [FacilityDetailsListener](./ui/FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") facilityDetailsListener, [PlaceDetailsListener](./ui/PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") placeDetailsListener)`

    Constructor without dwell time listener

    `[TrimblePlacesPlugin](#%3Cinit%3E\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsListener,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.PlaceDetailsListener,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.DwellTimeListener\))(android.content.Context context, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap, [FacilityDetailsListener](./ui/FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") facilityDetailsListener, [PlaceDetailsListener](./ui/PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") placeDetailsListener, [DwellTimeListener](./ui/DwellTimeListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") dwellTimeListener)`

    Constructor with all listeners

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[addPolygonAndGatesLayer](#addPolygonAndGatesLayer\(\))()`

    `void`

    `[addTrimblePlaceToMap](#addTrimblePlaceToMap\(com.trimblemaps.api.places.v1.models.PlacesResponse\))(com.trimblemaps.api.places.v1.models.PlacesResponse placesResponseBody)`

    `void`

    `[cleanup](#cleanup\(\))()`

    `void`

    `[fetchDwellTimes](#fetchDwellTimes\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") trimblePlaceId)`

    `void`

    `[fetchTrimblePlace](#fetchTrimblePlace\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") trimblePlaceId)`

    `void`

    `[removeBubble](#removeBubble\(\))()`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### TrimblePlacesPlugin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))

        public TrimblePlacesPlugin(android.content.Context context, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap)

        Constructor without listeners

        **Parameters:**

        `context` -

        `trimbleMap` -

    -   ### TrimblePlacesPlugin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsListener,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.PlaceDetailsListener\))

        public TrimblePlacesPlugin(android.content.Context context, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap, [FacilityDetailsListener](./ui/FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") facilityDetailsListener, [PlaceDetailsListener](./ui/PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") placeDetailsListener)

        Constructor without dwell time listener

        **Parameters:**

        `context` -

        `trimbleMap` -

        `facilityDetailsListener` -

        `placeDetailsListener` -

    -   ### TrimblePlacesPlugin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsListener,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.PlaceDetailsListener,com.trimblemaps.mapsdk.plugins.places.searchflow.ui.DwellTimeListener\))

        public TrimblePlacesPlugin(android.content.Context context, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap, [FacilityDetailsListener](./ui/FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") facilityDetailsListener, [PlaceDetailsListener](./ui/PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") placeDetailsListener, [DwellTimeListener](./ui/DwellTimeListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") dwellTimeListener)

        Constructor with all listeners

        **Parameters:**

        `context` -

        `trimbleMap` -

        `facilityDetailsListener` -

        `placeDetailsListener` -

        `dwellTimeListener` -

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### addPolygonAndGatesLayer [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#addPolygonAndGatesLayer\(\))

        public void addPolygonAndGatesLayer()

    -   ### addTrimblePlaceToMap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#addTrimblePlaceToMap\(com.trimblemaps.api.places.v1.models.PlacesResponse\))

        public void addTrimblePlaceToMap(@NonNull com.trimblemaps.api.places.v1.models.PlacesResponse placesResponseBody)

    -   ### fetchTrimblePlace [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fetchTrimblePlace\(java.lang.String\))

        public void fetchTrimblePlace([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") trimblePlaceId)

    -   ### fetchDwellTimes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fetchDwellTimes\(java.lang.String\))

        public void fetchDwellTimes([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") trimblePlaceId)

    -   ### cleanup [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#cleanup\(\))

        public void cleanup()

    -   ### removeBubble [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#removeBubble\(\))

        public void removeBubble()
