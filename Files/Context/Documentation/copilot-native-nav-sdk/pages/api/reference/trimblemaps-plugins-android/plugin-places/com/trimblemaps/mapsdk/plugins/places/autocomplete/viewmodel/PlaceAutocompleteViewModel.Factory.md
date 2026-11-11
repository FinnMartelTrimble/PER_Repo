---
title: "Class PlaceAutocompleteViewModel.Factory"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/viewmodel/PlaceAutocompleteViewModel.Factory.html"
fetched_at: "2026-11-04T00:03:04.971Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel](./package-summary.md)

# Class PlaceAutocompleteViewModel.Factory

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.lifecycle.ViewModelProvider.NewInstanceFactory

com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel.Factory

**All Implemented Interfaces:**

`androidx.lifecycle.ViewModelProvider.Factory`

**Enclosing class:**

`[PlaceAutocompleteViewModel](./PlaceAutocompleteViewModel.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel")`

* * *

public static class PlaceAutocompleteViewModel.Factory extends androidx.lifecycle.ViewModelProvider.NewInstanceFactory

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    ## Nested classes/interfaces inherited from class androidx.lifecycle.ViewModelProvider.NewInstanceFactory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-androidx.lifecycle.ViewModelProvider.NewInstanceFactory)

    `androidx.lifecycle.ViewModelProvider.NewInstanceFactory.Companion`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    ### Fields inherited from class androidx.lifecycle.ViewModelProvider.NewInstanceFactory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-androidx.lifecycle.ViewModelProvider.NewInstanceFactory)

    `Companion, VIEW_MODEL_KEY`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[Factory](#%3Cinit%3E\(android.app.Application,com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))(android.app.Application application, [PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `<T extends androidx.lifecycle.ViewModel>   T`

    `[create](#create\(java.lang.Class\))([Class](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Class.html "class or interface in java.lang")<T> modelClass)`

    ### Methods inherited from class androidx.lifecycle.ViewModelProvider.NewInstanceFactory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.lifecycle.ViewModelProvider.NewInstanceFactory)

    `getInstance`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

    ### Methods inherited from interface androidx.lifecycle.ViewModelProvider.Factory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.lifecycle.ViewModelProvider.Factory)

    `create`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### Factory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(android.app.Application,com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))

        public Factory(@NonNull android.app.Application application, @NonNull [PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#create\(java.lang.Class\))

        @NonNull public <T extends androidx.lifecycle.ViewModel> T create(@Nullable [Class](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Class.html "class or interface in java.lang")<T> modelClass)

        **Specified by:**

        `create` in interface `androidx.lifecycle.ViewModelProvider.Factory`

        **Overrides:**

        `create` in class `androidx.lifecycle.ViewModelProvider.NewInstanceFactory`
