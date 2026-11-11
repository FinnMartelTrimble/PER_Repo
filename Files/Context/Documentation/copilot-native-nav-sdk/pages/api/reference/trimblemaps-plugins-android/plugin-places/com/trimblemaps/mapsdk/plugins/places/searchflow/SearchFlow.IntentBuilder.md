---
title: "Class SearchFlow.IntentBuilder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/searchflow/SearchFlow.IntentBuilder.html"
fetched_at: "2026-11-04T00:02:43.492Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.searchflow](./package-summary.md)

# Class SearchFlow.IntentBuilder

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.searchflow.SearchFlow.IntentBuilder

**Enclosing class:**

`[SearchFlow](./SearchFlow.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow")`

* * *

public static class SearchFlow.IntentBuilder extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Builder for the Place Autocomplete launch intent.

After setting the required and optional parameters, call [`PlaceAutocomplete.IntentBuilder.build(Activity)`](../autocomplete/PlaceAutocomplete.IntentBuilder.md#build\(android.app.Activity\)) and pass the intent to `Activity.startActivityForResult(Intent, int)`.

**Since:**

0.1.0

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[IntentBuilder](#%3Cinit%3E\(\))()`

    Creates a new builder that creates an intent to launch the autocomplete activity.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `android.content.Intent`

    `[build](#build\(android.app.Activity\))(android.app.Activity activity)`

    Retrieves the current Intent as configured by the Builder.

    `[SearchFlow.IntentBuilder](./SearchFlow.IntentBuilder.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow")`

    `[searchflowOptions](#searchflowOptions\(com.trimblemaps.mapsdk.plugins.places.searchflow.model.SearchFlowOptions\))([SearchFlowOptions](./model/SearchFlowOptions.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") placeOptions)`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### IntentBuilder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public IntentBuilder()

        Creates a new builder that creates an intent to launch the autocomplete activity.

        **Since:**

        0.1.0

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### searchflowOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#searchflowOptions\(com.trimblemaps.mapsdk.plugins.places.searchflow.model.SearchFlowOptions\))

        public [SearchFlow.IntentBuilder](./SearchFlow.IntentBuilder.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow") searchflowOptions([SearchFlowOptions](./model/SearchFlowOptions.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") placeOptions)

    -   ### build [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#build\(android.app.Activity\))

        public android.content.Intent build(android.app.Activity activity)

        Retrieves the current Intent as configured by the Builder.

        **Parameters:**

        `activity` - the current activity which you are launching the autocomplete activity from

        **Returns:**

        the current Intent configured by this builder

        **Since:**

        0.1.0
