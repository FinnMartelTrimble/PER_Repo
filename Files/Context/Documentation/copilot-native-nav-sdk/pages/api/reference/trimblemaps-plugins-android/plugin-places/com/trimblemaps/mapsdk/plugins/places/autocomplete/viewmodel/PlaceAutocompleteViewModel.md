---
title: "Class PlaceAutocompleteViewModel"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/viewmodel/PlaceAutocompleteViewModel.html"
fetched_at: "2026-11-04T00:03:02.108Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel](./package-summary.md)

# Class PlaceAutocompleteViewModel

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.lifecycle.ViewModel

androidx.lifecycle.AndroidViewModel

com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel

**All Implemented Interfaces:**

`retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>`

* * *

public class PlaceAutocompleteViewModel extends androidx.lifecycle.AndroidViewModel implements retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[PlaceAutocompleteViewModel.Factory](./PlaceAutocompleteViewModel.Factory.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel")`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `protected com.trimblemaps.api.geocoding.v1.TrimbleMapsGeocoding.Builder`

    `[geocoderBuilder](#geocoderBuilder)`

    `final androidx.lifecycle.MutableLiveData<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>`

    `[geocodingLiveData](#geocodingLiveData)`

    `final androidx.lifecycle.MutableLiveData<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")>`

    `[geocodingResponseCode](#geocodingResponseCode)`

    `final androidx.lifecycle.MutableLiveData<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>`

    `[geocodingResponseMessage](#geocodingResponseMessage)`

    `final androidx.lifecycle.MutableLiveData<[Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")>`

    `[geocodingResponseThrowable](#geocodingResponseThrowable)`

    `protected final int`

    `[minimumSearchLength](#minimumSearchLength)`

    `protected [PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[placeOptions](#placeOptions)`

    `final androidx.lifecycle.MutableLiveData<com.trimblemaps.api.poi.v1.models.PoiTypesResponse>`

    `[poiTypesLiveData](#poiTypesLiveData)`

    `protected final int`

    `[searchDelayInMilliseconds](#searchDelayInMilliseconds)`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Modifier

    Constructor

    Description

    `protected`

    `[PlaceAutocompleteViewModel](#%3Cinit%3E\(android.app.Application,com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))(android.app.Application application, [PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[fetchPoiTypes](#fetchPoiTypes\(\))()`

    `[SearchHistoryDatabase](../data/SearchHistoryDatabase.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.data")`

    `[getDatabase](#getDatabase\(\))()`

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation>`

    `[getFavoritePlaces](#getFavoritePlaces\(\))()`

    `boolean`

    `[isActiveSearch](#isActiveSearch\(\))()`

    `void`

    `[onFailure](#onFailure\(retrofit2.Call,java.lang.Throwable\))(retrofit2.Call<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> call, [Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable)`

    `void`

    `[onQueryChange](#onQueryChange\(java.lang.CharSequence\))([CharSequence](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html "class or interface in java.lang") sequence)`

    `void`

    `[onResponse](#onResponse\(retrofit2.Call,retrofit2.Response\))(retrofit2.Call<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> call, retrofit2.Response<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> response)`

    `void`

    `[resetActiveSearch](#resetActiveSearch\(\))()`

    `void`

    `[resetIncludeOnlyAndPoiCategoriesGeocoderBuilder](#resetIncludeOnlyAndPoiCategoriesGeocoderBuilder\(\))()`

    `void`

    `[resetQueryTimer](#resetQueryTimer\(\))()`

    `void`

    `[saveTrimbleMapsLocationToDatabase](#saveTrimbleMapsLocationToDatabase\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation feature)`

    `void`

    `[search](#search\(com.trimblemaps.api.poi.v1.models.PoiType\))(com.trimblemaps.api.poi.v1.models.PoiType category)`

    `void`

    `[search](#search\(com.trimblemaps.api.poi.v1.models.PoiType,java.lang.String\))(com.trimblemaps.api.poi.v1.models.PoiType category, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") query)`

    `void`

    `[setPlaceOptions](#setPlaceOptions\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))([PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)`

    ### Methods inherited from class androidx.lifecycle.AndroidViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.lifecycle.AndroidViewModel)

    `getApplication`

    ### Methods inherited from class androidx.lifecycle.ViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.lifecycle.ViewModel)

    `addCloseable, onCleared`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-detail)

    -   ### geocodingLiveData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#geocodingLiveData)

        public final androidx.lifecycle.MutableLiveData<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> geocodingLiveData

    -   ### geocodingResponseMessage [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#geocodingResponseMessage)

        public final androidx.lifecycle.MutableLiveData<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\> geocodingResponseMessage

    -   ### geocodingResponseCode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#geocodingResponseCode)

        public final androidx.lifecycle.MutableLiveData<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")\> geocodingResponseCode

    -   ### geocodingResponseThrowable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#geocodingResponseThrowable)

        public final androidx.lifecycle.MutableLiveData<[Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")\> geocodingResponseThrowable

    -   ### poiTypesLiveData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#poiTypesLiveData)

        public final androidx.lifecycle.MutableLiveData<com.trimblemaps.api.poi.v1.models.PoiTypesResponse> poiTypesLiveData

    -   ### geocoderBuilder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#geocoderBuilder)

        protected com.trimblemaps.api.geocoding.v1.TrimbleMapsGeocoding.Builder geocoderBuilder

    -   ### placeOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#placeOptions)

        protected [PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions

    -   ### searchDelayInMilliseconds [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#searchDelayInMilliseconds)

        protected final int searchDelayInMilliseconds

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel.searchDelayInMilliseconds)

    -   ### minimumSearchLength [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#minimumSearchLength)

        protected final int minimumSearchLength

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel.minimumSearchLength)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### PlaceAutocompleteViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(android.app.Application,com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))

        protected PlaceAutocompleteViewModel(@NonNull android.app.Application application, @NonNull [PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### setPlaceOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setPlaceOptions\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))

        public void setPlaceOptions([PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)

    -   ### fetchPoiTypes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fetchPoiTypes\(\))

        public void fetchPoiTypes()

    -   ### search [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#search\(com.trimblemaps.api.poi.v1.models.PoiType\))

        public void search(@NonNull com.trimblemaps.api.poi.v1.models.PoiType category)

    -   ### search [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#search\(com.trimblemaps.api.poi.v1.models.PoiType,java.lang.String\))

        public void search(@NonNull com.trimblemaps.api.poi.v1.models.PoiType category, @NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") query)

    -   ### resetIncludeOnlyAndPoiCategoriesGeocoderBuilder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#resetIncludeOnlyAndPoiCategoriesGeocoderBuilder\(\))

        public void resetIncludeOnlyAndPoiCategoriesGeocoderBuilder()

    -   ### onQueryChange [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onQueryChange\(java.lang.CharSequence\))

        public void onQueryChange([CharSequence](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html "class or interface in java.lang") sequence)

    -   ### resetQueryTimer [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#resetQueryTimer\(\))

        public void resetQueryTimer()

    -   ### getFavoritePlaces [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getFavoritePlaces\(\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation> getFavoritePlaces()

    -   ### onResponse [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onResponse\(retrofit2.Call,retrofit2.Response\))

        public void onResponse(@NonNull retrofit2.Call<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> call, @NonNull retrofit2.Response<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> response)

        **Specified by:**

        `onResponse` in interface `retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>`

    -   ### onFailure [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onFailure\(retrofit2.Call,java.lang.Throwable\))

        public void onFailure(@NonNull retrofit2.Call<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> call, @NonNull [Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable)

        **Specified by:**

        `onFailure` in interface `retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>`

    -   ### getDatabase [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getDatabase\(\))

        public [SearchHistoryDatabase](../data/SearchHistoryDatabase.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.data") getDatabase()

    -   ### saveTrimbleMapsLocationToDatabase [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#saveTrimbleMapsLocationToDatabase\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))

        public void saveTrimbleMapsLocationToDatabase(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation feature)

    -   ### resetActiveSearch [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#resetActiveSearch\(\))

        public void resetActiveSearch()

    -   ### isActiveSearch [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#isActiveSearch\(\))

        public boolean isActiveSearch()
