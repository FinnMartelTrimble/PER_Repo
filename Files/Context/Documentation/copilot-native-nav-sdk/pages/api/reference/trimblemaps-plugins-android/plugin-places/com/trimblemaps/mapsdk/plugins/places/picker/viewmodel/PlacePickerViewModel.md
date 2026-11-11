---
title: "Class PlacePickerViewModel"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/picker/viewmodel/PlacePickerViewModel.html"
fetched_at: "2026-11-04T00:03:03.265Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.picker.viewmodel](./package-summary.md)

# Class PlacePickerViewModel

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.lifecycle.ViewModel

androidx.lifecycle.AndroidViewModel

com.trimblemaps.mapsdk.plugins.places.picker.viewmodel.PlacePickerViewModel

**All Implemented Interfaces:**

`retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>`

* * *

public class PlacePickerViewModel extends androidx.lifecycle.AndroidViewModel implements retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[PlacePickerViewModel](#%3Cinit%3E\(android.app.Application\))(android.app.Application application)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `androidx.lifecycle.MutableLiveData<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation>`

    `[getResults](#getResults\(\))()`

    `void`

    `[onFailure](#onFailure\(retrofit2.Call,java.lang.Throwable\))(retrofit2.Call<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> call, [Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable)`

    `void`

    `[onResponse](#onResponse\(retrofit2.Call,retrofit2.Response\))(retrofit2.Call<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> call, retrofit2.Response<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> response)`

    `void`

    `[reverseGeocode](#reverseGeocode\(com.trimblemaps.geojson.Point,com.trimblemaps.mapsdk.plugins.places.picker.model.PlacePickerOptions\))(com.trimblemaps.geojson.Point point, [PlacePickerOptions](../model/PlacePickerOptions.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") options)`

    ### Methods inherited from class androidx.lifecycle.AndroidViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.lifecycle.AndroidViewModel)

    `getApplication`

    ### Methods inherited from class androidx.lifecycle.ViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.lifecycle.ViewModel)

    `addCloseable, onCleared`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### PlacePickerViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(android.app.Application\))

        public PlacePickerViewModel(@NonNull android.app.Application application)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### reverseGeocode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#reverseGeocode\(com.trimblemaps.geojson.Point,com.trimblemaps.mapsdk.plugins.places.picker.model.PlacePickerOptions\))

        public void reverseGeocode(com.trimblemaps.geojson.Point point, [PlacePickerOptions](../model/PlacePickerOptions.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") options)

    -   ### onResponse [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onResponse\(retrofit2.Call,retrofit2.Response\))

        public void onResponse(@NonNull retrofit2.Call<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> call, @NonNull retrofit2.Response<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> response)

        **Specified by:**

        `onResponse` in interface `retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>`

    -   ### onFailure [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onFailure\(retrofit2.Call,java.lang.Throwable\))

        public void onFailure(@NonNull retrofit2.Call<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse> call, [Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") throwable)

        **Specified by:**

        `onFailure` in interface `retrofit2.Callback<com.trimblemaps.api.geocoding.v1.models.GeocodingResponse>`

    -   ### getResults [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getResults\(\))

        public androidx.lifecycle.MutableLiveData<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation> getResults()
