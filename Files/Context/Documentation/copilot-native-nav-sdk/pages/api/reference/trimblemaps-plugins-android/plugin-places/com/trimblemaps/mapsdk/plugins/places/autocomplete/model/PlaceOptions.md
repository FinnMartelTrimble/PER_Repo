---
title: "Class PlaceOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/model/PlaceOptions.html"
fetched_at: "2026-11-04T00:02:30.173Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.model](./package-summary.md)

# Class PlaceOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions

**All Implemented Interfaces:**

`android.os.Parcelable`

* * *

public abstract class PlaceOptions extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

Create a PlaceOptions object which can be used to customize the autocomplete geocoder results and the UI component. There are two modes to further change the autocomplete UI to fit your app better.

-   **Full screen mode**: will place all the search history, results, and injected places into a view which has a width equal to the app width.
-   **Card view mode**: the place search history, results, and injected places in into a `CardView`

**Since:**

0.1.0

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    Build a new instance of the [`PlaceOptions`](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using this inner builder class.

    ## Nested classes/interfaces inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-android.os.Parcelable)

    `android.os.Parcelable.ClassLoaderCreator<T>, android.os.Parcelable.Creator<T>`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `static final int`

    `[MODE_CARDS](#MODE_CARDS)`

    Mode for launching the autocomplete view using Android cards for the layouts.

    `static final int`

    `[MODE_FLOATING](#MODE_FLOATING)`

    Mode for launching the autocomplete view as a floating overlay

    `static final int`

    `[MODE_FULLSCREEN](#MODE_FULLSCREEN)`

    Mode for launching the autocomplete view in fullscreen.

    ### Fields inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-android.os.Parcelable)

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[PlaceOptions](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `static [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[builder](#builder\(\))()`

    Build a new instance of the [`PlaceOptions`](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using this method.

    `com.trimblemaps.api.geocoding.v1.TrimbleMapsGeocoding.Builder`

    `[buildSearch](#buildSearch\(\))()`

    `abstract com.trimblemaps.geojson.Point`

    `[center](#center\(\))()`

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[countries](#countries\(\))()`

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[countryType](#countryType\(\))()`

    `abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")>`

    `[customizedCategories](#customizedCategories\(\))()`

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[excludeResultsFor](#excludeResultsFor\(\))()`

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.poi.v1.models.PoiType>`

    `[filterCategories](#filterCategories\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.poi.v1.models.PoiType> categories)`

    `abstract boolean`

    `[focusSearchImmediately](#focusSearchImmediately\(\))()`

    Should focus the search bar immediately, without waiting for the user to tap there

    `abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getAllHouseNumberRanges](#getAllHouseNumberRanges\(\))()`

    `abstract [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")`

    `[heading](#heading\(\))()`

    `abstract boolean`

    `[hideMenuIcon](#hideMenuIcon\(\))()`

    Should hide the menu icon in the search bar (only show back arrow)

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[hint](#hint\(\))()`

    Optionally set the hint string which is shown before the user inputs a search term inside the top edit text.

    `abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")`

    `[historyCount](#historyCount\(\))()`

    Limit the number of results returned.

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[include](#include\(\))()`

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[includeOnly](#includeOnly\(\))()`

    `abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[includeTrimblePlaceIds](#includeTrimblePlaceIds\(\))()`

    `abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>`

    `[injectedPlaces](#injectedPlaces\(\))()`

    Optionally inject `TrimbleMapsLocation`s into the suggestion view so users can access points of interest quickly without typing a single character.

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[lang](#lang\(\))()`

    `abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[matchNamedRoadsOnly](#matchNamedRoadsOnly\(\))()`

    `abstract [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")`

    `[maxCleanupMiles](#maxCleanupMiles\(\))()`

    `abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")`

    `[maxResults](#maxResults\(\))()`

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[poiCategories](#poiCategories\(\))()`

    `abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[separateHouseNumber](#separateHouseNumber\(\))()`

    `abstract boolean`

    `[showDwellTimes](#showDwellTimes\(\))()`

    Should the place picker bottom sheet show the dwell times?

    `abstract boolean`

    `[showPlaceDetails](#showPlaceDetails\(\))()`

    Should the place picker bottom sheet show the place details?

    `abstract boolean`

    `[showPoiCategories](#showPoiCategories\(\))()`

    Should show the POI categories

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[states](#states\(\))()`

    `abstract int`

    `[statusbarColor](#statusbarColor\(\))()`

    Set the autocomplete's layout status bar color.

    `abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[toBuilder](#toBuilder\(\))()`

    `abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[useCustomPlaces](#useCustomPlaces\(\))()`

    `abstract int`

    `[viewMode](#viewMode\(\))()`

    Set the autocomplete's layout view mode to [`MODE_CARDS`](#MODE_CARDS), [`MODE_FULLSCREEN`](#MODE_FULLSCREEN), or @link #MODE\_FLOATING} which determines which layout you'd like to use for your autocomplete view.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

    ### Methods inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-android.os.Parcelable)

    `describeContents, writeToParcel`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-detail)

    -   ### MODE\_FULLSCREEN [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#MODE_FULLSCREEN)

        public static final int MODE\_FULLSCREEN

        Mode for launching the autocomplete view in fullscreen.

        **Since:**

        0.1.0

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions.MODE_FULLSCREEN)

    -   ### MODE\_CARDS [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#MODE_CARDS)

        public static final int MODE\_CARDS

        Mode for launching the autocomplete view using Android cards for the layouts.

        **Since:**

        0.1.0

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions.MODE_CARDS)

    -   ### MODE\_FLOATING [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#MODE_FLOATING)

        public static final int MODE\_FLOATING

        Mode for launching the autocomplete view as a floating overlay

        **Since:**

        0.1.0

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions.MODE_FLOATING)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### PlaceOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public PlaceOptions()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### showPoiCategories [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showPoiCategories\(\))

        public abstract boolean showPoiCategories()

        Should show the POI categories

        **Returns:**

        true if the POI categories should be shown, otherwise false

    -   ### hideMenuIcon [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#hideMenuIcon\(\))

        public abstract boolean hideMenuIcon()

        Should hide the menu icon in the search bar (only show back arrow)

        **Returns:**

        true to hide the menu icon, false to show the menu icon

    -   ### focusSearchImmediately [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#focusSearchImmediately\(\))

        public abstract boolean focusSearchImmediately()

        Should focus the search bar immediately, without waiting for the user to tap there

        **Returns:**

        true to focus immediately, otherwise false

    -   ### showDwellTimes [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showDwellTimes\(\))

        public abstract boolean showDwellTimes()

        Should the place picker bottom sheet show the dwell times?

        **Returns:**

        true to show, otherwise false

    -   ### showPlaceDetails [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showPlaceDetails\(\))

        public abstract boolean showPlaceDetails()

        Should the place picker bottom sheet show the place details?

        **Returns:**

        true to show, otherwise false

    -   ### historyCount [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#historyCount\(\))

        @Nullable public abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") historyCount()

        Limit the number of results returned. The default is the maximum number of historical searches already saved by the Places plugin.

        **Returns:**

        the number of past search results returned by the geocoder

        **Since:**

        0.9.0

    -   ### maxResults [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#maxResults\(\))

        @Nullable public abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") maxResults()

    -   ### center [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#center\(\))

        @Nullable public abstract com.trimblemaps.geojson.Point center()

    -   ### excludeResultsFor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#excludeResultsFor\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") excludeResultsFor()

    -   ### includeOnly [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeOnly\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") includeOnly()

    -   ### poiCategories [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#poiCategories\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") poiCategories()

    -   ### countries [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#countries\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") countries()

    -   ### countryType [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#countryType\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") countryType()

    -   ### states [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#states\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") states()

    -   ### include [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#include\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") include()

    -   ### useCustomPlaces [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#useCustomPlaces\(\))

        @Nullable public abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") useCustomPlaces()

    -   ### separateHouseNumber [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#separateHouseNumber\(\))

        @Nullable public abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") separateHouseNumber()

    -   ### getAllHouseNumberRanges [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getAllHouseNumberRanges\(\))

        @Nullable public abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getAllHouseNumberRanges()

    -   ### includeTrimblePlaceIds [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeTrimblePlaceIds\(\))

        @Nullable public abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") includeTrimblePlaceIds()

    -   ### lang [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#lang\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lang()

    -   ### matchNamedRoadsOnly [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#matchNamedRoadsOnly\(\))

        @Nullable public abstract [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") matchNamedRoadsOnly()

    -   ### maxCleanupMiles [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#maxCleanupMiles\(\))

        @Nullable public abstract [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") maxCleanupMiles()

    -   ### heading [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#heading\(\))

        @Nullable public abstract [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") heading()

    -   ### injectedPlaces [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#injectedPlaces\(\))

        @Nullable public abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\> injectedPlaces()

        Optionally inject `TrimbleMapsLocation`s into the suggestion view so users can access points of interest quickly without typing a single character. Typical places include, the users home, work, or favorite POI.

        **Returns:**

        a list of serialized `TrimbleMapsLocation`s which show immediately when the autocomplete UI is displayed to the user

        **Since:**

        0.1.0

    -   ### viewMode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#viewMode\(\))

        public abstract int viewMode()

        Set the autocomplete's layout view mode to [`MODE_CARDS`](#MODE_CARDS), [`MODE_FULLSCREEN`](#MODE_FULLSCREEN), or @link #MODE\_FLOATING} which determines which layout you'd like to use for your autocomplete view.

        **Returns:**

        an integer representing either the [`MODE_CARDS`](#MODE_CARDS) or [`MODE_FULLSCREEN`](#MODE_FULLSCREEN) mode

        **Since:**

        0.1.0

    -   ### statusbarColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#statusbarColor\(\))

        @ColorInt public abstract int statusbarColor()

        Set the autocomplete's layout status bar color. Defaults `Color.BLACK`.

        **Returns:**

        the status bar color as a ColorInt

        **Since:**

        0.9.0

    -   ### hint [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#hint\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") hint()

        Optionally set the hint string which is shown before the user inputs a search term inside the top edit text.

        **Returns:**

        the string used inside the edit text to display to the user before they input a character

        **Since:**

        0.1.0

    -   ### customizedCategories [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#customizedCategories\(\))

        public abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")\> customizedCategories()

    -   ### builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#builder\(\))

        public static [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") builder()

        Build a new instance of the [`PlaceOptions`](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using this method. It will return the [`PlaceOptions.Builder`](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") which can be used to customize the users experience.

        **Returns:**

        an instance of [`PlaceOptions.Builder`](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") used to create a new [`PlaceOptions`](./PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") instance

        **Since:**

        0.1.0

    -   ### buildSearch [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#buildSearch\(\))

        public com.trimblemaps.api.geocoding.v1.TrimbleMapsGeocoding.Builder buildSearch()

    -   ### filterCategories [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#filterCategories\(java.util.List\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.poi.v1.models.PoiType> filterCategories([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.poi.v1.models.PoiType> categories)

    -   ### toBuilder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#toBuilder\(\))

        public abstract [PlaceOptions.Builder](./PlaceOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") toBuilder()
