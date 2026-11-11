---
title: "Class PlaceOptions.Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/model/PlaceOptions.Builder.html"
fetched_at: "2026-11-04T00:02:30.975Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.model](./package-summary.md)

# Class PlaceOptions.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions.Builder

**Enclosing class:**

`[PlaceOptions](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

* * *

public abstract static class PlaceOptions.Builder extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Build a new instance of the [`PlaceOptions`](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using this inner builder class.

**Since:**

0.1.0

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[Builder](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[addInjectedFeature](#addInjectedFeature\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation carmenFeature)`

    Optionally inject `TrimbleMapsLocation`s into the suggestion view so users can access points of interest quickly without typing a single character.

    `[PlaceOptions](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[build](#build\(\))()`

    Build a new instance of the [`PlaceOptions`](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using the characteristics set in this [`PlaceOptions.Builder`](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model").

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[center](#center\(com.trimblemaps.geojson.Point\))(com.trimblemaps.geojson.Point center)`

    The current longitude and latitude, where longitude and latitude are either decimal or integer coordinates.

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[countries](#countries\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") countries)`

    `[PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[countries](#countries\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] countries)`

    `[PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[country](#country\(java.util.Locale\))([Locale](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Locale.html "class or interface in java.util") country)`

    Limit results to one or more countries by passing in a locale.

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[countryType](#countryType\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") countryType)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[customizedCategories](#customizedCategories\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")> customizedCategoryIds)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[excludeResultsFor](#excludeResultsFor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") excludeResultsFor)`

    `[PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[excludeResultsFor](#excludeResultsFor\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] types)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[focusSearchImmediately](#focusSearchImmediately\(boolean\))(boolean focusSearchImmediately)`

    Should focus search bar immediately

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[getAllHouseNumberRanges](#getAllHouseNumberRanges\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getAllHouseNumberRanges)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[heading](#heading\(java.lang.Double\))([Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") heading)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[hideMenuIcon](#hideMenuIcon\(boolean\))(boolean hideMenuIcon)`

    Should hide the menu icon

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[hint](#hint\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") hint)`

    Optionally set the hint string which is shown before the user inputs a search term inside the top edit text.

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[historyCount](#historyCount\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") historyCount)`

    Limit the number of past search results shown.

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[include](#include\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") include)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[includeOnly](#includeOnly\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") includeOnly)`

    `[PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[includeOnly](#includeOnly\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] types)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[includeTrimblePlaceIds](#includeTrimblePlaceIds\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") includeTrimblePlaceIds)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[lang](#lang\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lang)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[matchNamedRoadsOnly](#matchNamedRoadsOnly\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") matchNamedRoadsOnly)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[maxCleanupMiles](#maxCleanupMiles\(java.lang.Double\))([Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") maxCleanupMiles)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[maxResults](#maxResults\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") maxResults)`

    Limits search results by the specified number

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[poiCategories](#poiCategories\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") poiCategories)`

    `[PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[poiCategories](#poiCategories\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] poiCategories)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[separateHouseNumber](#separateHouseNumber\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") separateHouseNumber)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[showDwellTimes](#showDwellTimes\(boolean\))(boolean show)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[showPlaceDetails](#showPlaceDetails\(boolean\))(boolean show)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[showPoiCategories](#showPoiCategories\(boolean\))(boolean showPoiCategories)`

    Should show the POI categories

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[states](#states\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") states)`

    `[PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[states](#states\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] states)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[statusbarColor](#statusbarColor\(int\))(int statusbarColor)`

    Set the autocomplete's layout status bar color.

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[useCustomPlaces](#useCustomPlaces\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") useCustomPlaces)`

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[viewMode](#viewMode\(int\))(int mode)`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### Builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public Builder()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### showPoiCategories [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showPoiCategories\(boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") showPoiCategories(boolean showPoiCategories)

        Should show the POI categories

        **Parameters:**

        `showPoiCategories` - true to show the POI categories, otherwise false

        **Returns:**

        this builder for chaining options together

    -   ### hideMenuIcon [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#hideMenuIcon\(boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") hideMenuIcon(boolean hideMenuIcon)

        Should hide the menu icon

        **Parameters:**

        `hideMenuIcon` - true to hide the menu icon, otherwise false

        **Returns:**

        this builder for chaining options together

    -   ### focusSearchImmediately [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#focusSearchImmediately\(boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") focusSearchImmediately(boolean focusSearchImmediately)

        Should focus search bar immediately

        **Parameters:**

        `focusSearchImmediately` - true to focus immediately, otherwise false

        **Returns:**

        this builder for chaining options together

    -   ### maxResults [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#maxResults\(java.lang.Integer\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") maxResults(@Nullable [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") maxResults)

        Limits search results by the specified number

        **Parameters:**

        `maxResults` - Must be a value between 1 and 100

        **Returns:**

        this builder for chaining options together

    -   ### center [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#center\(com.trimblemaps.geojson.Point\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") center(@Nullable com.trimblemaps.geojson.Point center)

        The current longitude and latitude, where longitude and latitude are either decimal or integer coordinates.

        **Parameters:**

        `center` -

        **Returns:**

        this builder for chaining options together

    -   ### excludeResultsFor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#excludeResultsFor\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") excludeResultsFor(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") excludeResultsFor)

    -   ### excludeResultsFor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#excludeResultsFor\(java.lang.String[]\))

        public [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") excludeResultsFor(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] types)

    -   ### includeOnly [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeOnly\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") includeOnly(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") includeOnly)

    -   ### includeOnly [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeOnly\(java.lang.String[]\))

        public [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") includeOnly(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] types)

    -   ### poiCategories [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#poiCategories\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") poiCategories(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") poiCategories)

    -   ### poiCategories [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#poiCategories\(java.lang.String[]\))

        public [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") poiCategories(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] poiCategories)

    -   ### countries [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#countries\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") countries(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") countries)

    -   ### country [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#country\(java.util.Locale\))

        public [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") country([Locale](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Locale.html "class or interface in java.util") country)

        Limit results to one or more countries by passing in a locale.

        **Parameters:**

        `country` - a locale you are limiting the geocoder responses to

        **Returns:**

        this builder instance for chaining options together

        **Since:**

        0.1.0

    -   ### countries [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#countries\(java.lang.String[]\))

        public [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") countries(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] countries)

    -   ### countryType [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#countryType\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") countryType(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") countryType)

    -   ### states [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#states\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") states(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") states)

    -   ### states [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#states\(java.lang.String[]\))

        public [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") states(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] states)

    -   ### include [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#include\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") include(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") include)

    -   ### useCustomPlaces [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#useCustomPlaces\(java.lang.Boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") useCustomPlaces(@Nullable [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") useCustomPlaces)

    -   ### separateHouseNumber [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#separateHouseNumber\(java.lang.Boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") separateHouseNumber(@Nullable [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") separateHouseNumber)

    -   ### getAllHouseNumberRanges [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getAllHouseNumberRanges\(java.lang.Boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") getAllHouseNumberRanges(@Nullable [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getAllHouseNumberRanges)

    -   ### includeTrimblePlaceIds [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeTrimblePlaceIds\(java.lang.Boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") includeTrimblePlaceIds(@Nullable [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") includeTrimblePlaceIds)

    -   ### lang [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#lang\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") lang(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lang)

    -   ### matchNamedRoadsOnly [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#matchNamedRoadsOnly\(java.lang.Boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") matchNamedRoadsOnly(@Nullable [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") matchNamedRoadsOnly)

    -   ### maxCleanupMiles [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#maxCleanupMiles\(java.lang.Double\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") maxCleanupMiles(@Nullable [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") maxCleanupMiles)

    -   ### heading [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#heading\(java.lang.Double\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") heading(@Nullable [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") heading)

    -   ### addInjectedFeature [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#addInjectedFeature\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))

        public [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") addInjectedFeature(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation carmenFeature)

        Optionally inject `TrimbleMapsLocation`s into the suggestion view so users can access points of interest quickly without typing a single character. Typical places include, the users home, work, or favorite POI.

        **Parameters:**

        `carmenFeature` - a list of serialized `TrimbleMapsLocation`s which show immediately when the autocomplete UI is displayed to the user

        **Returns:**

        this builder instance for chaining options together

        **Since:**

        0.1.0

    -   ### viewMode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#viewMode\(int\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") viewMode(@IntRange(from=1L,to=3L) int mode)

    -   ### showDwellTimes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showDwellTimes\(boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") showDwellTimes(boolean show)

    -   ### showPlaceDetails [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showPlaceDetails\(boolean\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") showPlaceDetails(boolean show)

    -   ### customizedCategories [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#customizedCategories\(java.util.List\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") customizedCategories([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")\> customizedCategoryIds)

    -   ### historyCount [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#historyCount\(java.lang.Integer\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") historyCount(@Nullable @IntRange(from=0L) [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") historyCount)

        Limit the number of past search results shown.

        **Parameters:**

        `historyCount` - the number of past historical searches shown before a search starts.

        **Returns:**

        this builder instance for chaining options together

        **Since:**

        0.9.0

    -   ### statusbarColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#statusbarColor\(int\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") statusbarColor(@ColorInt int statusbarColor)

        Set the autocomplete's layout status bar color. Defaults `Color.BLACK`.

        **Parameters:**

        `statusbarColor` - the views status bar color as a ColorInt

        **Returns:**

        this builder instance for chaining options together

        **Since:**

        0.9.0

    -   ### hint [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#hint\(java.lang.String\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") hint(@Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") hint)

        Optionally set the hint string which is shown before the user inputs a search term inside the top edit text.

        **Parameters:**

        `hint` - the string used inside the edit text to display to the user before they input a character

        **Returns:**

        this builder instance for chaining options together

        **Since:**

        0.1.0

    -   ### build [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#build\(\))

        public [PlaceOptions](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") build()

        Build a new instance of the [`PlaceOptions`](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using the characteristics set in this [`PlaceOptions.Builder`](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model").

        **Returns:**

        a new instance of the [`PlaceOptions`](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class

        **Since:**

        0.1.0
