---
title: "Class PoisOnRouteAutocompleteViewModel"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/com/trimblemaps/navigation/plugins/poisonroute/autocomplete/viewmodel/PoisOnRouteAutocompleteViewModel.html"
fetched_at: "2026-11-04T00:03:28.244Z"
---

Package [com.trimblemaps.navigation.plugins.poisonroute.autocomplete.viewmodel](./package-summary.md)

# Class PoisOnRouteAutocompleteViewModel

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.lifecycle.ViewModel

androidx.lifecycle.AndroidViewModel

com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel

com.trimblemaps.navigation.plugins.poisonroute.autocomplete.viewmodel.PoisOnRouteAutocompleteViewModel

**All Implemented Interfaces:**

`retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>`

* * *

public class PoisOnRouteAutocompleteViewModel extends com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[PoisOnRouteAutocompleteViewModel.Factory](./PoisOnRouteAutocompleteViewModel.Factory.md "class in com.trimblemaps.navigation.plugins.poisonroute.autocomplete.viewmodel")`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `final androidx.lifecycle.MutableLiveData<com.trimblemaps.api.poi.v1.models.PoisResponse>`

    `[poisLiveData](#poisLiveData)`

    `final androidx.lifecycle.MutableLiveData<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")>`

    `[poisResponseCode](#poisResponseCode)`

    `final androidx.lifecycle.MutableLiveData<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>`

    `[poisResponseMessage](#poisResponseMessage)`

    `final androidx.lifecycle.MutableLiveData<[Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")>`

    `[poisResponseThrowable](#poisResponseThrowable)`

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel)

    `geocoderBuilder, geocodingLiveData, geocodingResponseCode, geocodingResponseMessage, geocodingResponseThrowable, minimumSearchLength, placeOptions, poiTypesLiveData, searchDelayInMilliseconds`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `boolean`

    `[isActivePlaceSearch](#isActivePlaceSearch\(\))()`

    `boolean`

    `[isActiveSearch](#isActiveSearch\(\))()`

    `void`

    `[onQueryChange](#onQueryChange\(java.lang.CharSequence\))([CharSequence](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html "class or interface in java.lang") sequence)`

    `void`

    `[resetActivePlaceSearch](#resetActivePlaceSearch\(\))()`

    `void`

    `[resetActiveSearch](#resetActiveSearch\(\))()`

    `void`

    `[resetPoiCategoriesPoisBuilder](#resetPoiCategoriesPoisBuilder\(\))()`

    `void`

    `[resetQueryTimer](#resetQueryTimer\(\))()`

    `void`

    `[search](#search\(com.trimblemaps.api.poi.v1.models.PoiType,java.lang.String\))(com.trimblemaps.api.poi.v1.models.PoiType category, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") query)`

    Override the search() method from the superclass, as this is called when a category is selected TODO This should be refactored as well

    `void`

    `[search](#search\(java.util.List,java.lang.String\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")> poiCategories, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") query)`

    `void`

    `[setPoisOnRouteCallback](#setPoisOnRouteCallback\(com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteCallback\))([PoisOnRouteCallback](../../ui/PoisOnRouteCallback.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui") poisOnRouteCallback)`

    `void`

    `[setPoisOnRouteOptions](#setPoisOnRouteOptions\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))([PoisOnRouteOptions](../../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") poisOnRouteOptions)`

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel)

    `fetchPoiTypes, getDatabase, getFavoritePlaces, onFailure, onResponse, resetIncludeOnlyAndPoiCategoriesGeocoderBuilder, saveTrimbleMapsLocationToDatabase, search, setPlaceOptions`

    ### Methods inherited from class androidx.lifecycle.AndroidViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-androidx.lifecycle.AndroidViewModel)

    `getApplication`

    ### Methods inherited from class androidx.lifecycle.ViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-androidx.lifecycle.ViewModel)

    `addCloseable, onCleared`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#field-detail)

    -   ### poisLiveData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#poisLiveData)

        public final androidx.lifecycle.MutableLiveData<com.trimblemaps.api.poi.v1.models.PoisResponse> poisLiveData

    -   ### poisResponseMessage [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#poisResponseMessage)

        public final androidx.lifecycle.MutableLiveData<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\> poisResponseMessage

    -   ### poisResponseCode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#poisResponseCode)

        public final androidx.lifecycle.MutableLiveData<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")\> poisResponseCode

    -   ### poisResponseThrowable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#poisResponseThrowable)

        public final androidx.lifecycle.MutableLiveData<[Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")\> poisResponseThrowable

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-detail)

    -   ### setPoisOnRouteOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#setPoisOnRouteOptions\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))

        public void setPoisOnRouteOptions([PoisOnRouteOptions](../../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") poisOnRouteOptions)

    -   ### search [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#search\(com.trimblemaps.api.poi.v1.models.PoiType,java.lang.String\))

        public void search(@NonNull com.trimblemaps.api.poi.v1.models.PoiType category, @NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") query)

        Override the search() method from the superclass, as this is called when a category is selected TODO This should be refactored as well

        **Overrides:**

        `search` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel`

        **Parameters:**

        `category` -

    -   ### search [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#search\(java.util.List,java.lang.String\))

        public void search(@NonNull [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")\> poiCategories, @NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") query)

    -   ### resetPoiCategoriesPoisBuilder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#resetPoiCategoriesPoisBuilder\(\))

        public void resetPoiCategoriesPoisBuilder()

    -   ### onQueryChange [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#onQueryChange\(java.lang.CharSequence\))

        public void onQueryChange(@NonNull [CharSequence](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html "class or interface in java.lang") sequence)

        **Overrides:**

        `onQueryChange` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel`

    -   ### resetQueryTimer [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#resetQueryTimer\(\))

        public void resetQueryTimer()

        **Overrides:**

        `resetQueryTimer` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel`

    -   ### setPoisOnRouteCallback [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#setPoisOnRouteCallback\(com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteCallback\))

        public void setPoisOnRouteCallback([PoisOnRouteCallback](../../ui/PoisOnRouteCallback.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui") poisOnRouteCallback)

    -   ### resetActiveSearch [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#resetActiveSearch\(\))

        public void resetActiveSearch()

        **Overrides:**

        `resetActiveSearch` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel`

    -   ### isActiveSearch [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#isActiveSearch\(\))

        public boolean isActiveSearch()

        **Overrides:**

        `isActiveSearch` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel`

    -   ### resetActivePlaceSearch [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#resetActivePlaceSearch\(\))

        public void resetActivePlaceSearch()

    -   ### isActivePlaceSearch [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#isActivePlaceSearch\(\))

        public boolean isActivePlaceSearch()
