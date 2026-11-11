---
title: "Class SearchFlowOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/searchflow/model/SearchFlowOptions.html"
fetched_at: "2026-11-04T00:02:45.670Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.searchflow.model](./package-summary.md)

# Class SearchFlowOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.searchflow.model.SearchFlowOptions

**All Implemented Interfaces:**

`android.os.Parcelable`

* * *

public abstract class SearchFlowOptions extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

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

    `[SearchFlowOptions.Builder](./SearchFlowOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model")`

    Build a new instance of the [`PlaceOptions`](../../autocomplete/model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using this inner builder class.

    ## Nested classes/interfaces inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-android.os.Parcelable)

    `android.os.Parcelable.ClassLoaderCreator<T>, android.os.Parcelable.Creator<T>`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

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

    `[SearchFlowOptions](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `static [SearchFlowOptions.Builder](./SearchFlowOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model")`

    `[builder](#builder\(\))()`

    Build a new instance of the [`PlaceOptions`](../../autocomplete/model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using this method.

    `abstract [PlaceOptions](../../autocomplete/model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model")`

    `[placeOptions](#placeOptions\(\))()`

    Limit the number of results returned.

    `abstract int`

    `[viewMode](#viewMode\(\))()`

    Set the autocomplete's layout view mode to [`MODE_FULLSCREEN`](#MODE_FULLSCREEN), or @link #MODE\_FLOATING} which determines which layout you'd like to use for your autocomplete view.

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

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.model.SearchFlowOptions.MODE_FULLSCREEN)

    -   ### MODE\_FLOATING [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#MODE_FLOATING)

        public static final int MODE\_FLOATING

        Mode for launching the autocomplete view as a floating overlay

        **Since:**

        0.1.0

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.model.SearchFlowOptions.MODE_FLOATING)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### SearchFlowOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public SearchFlowOptions()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### placeOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#placeOptions\(\))

        @Nullable public abstract [PlaceOptions](../../autocomplete/model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions()

        Limit the number of results returned. The default is the maximum number of historical searches already saved by the Places plugin.

        **Returns:**

        the number of past search results returned by the geocoder

        **Since:**

        0.9.0

    -   ### viewMode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#viewMode\(\))

        public abstract int viewMode()

        Set the autocomplete's layout view mode to [`MODE_FULLSCREEN`](#MODE_FULLSCREEN), or @link #MODE\_FLOATING} which determines which layout you'd like to use for your autocomplete view.

        **Returns:**

        an integer representing either the [`MODE_FULLSCREEN`](#MODE_FULLSCREEN) mode

        **Since:**

        0.1.0

    -   ### builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#builder\(\))

        public static [SearchFlowOptions.Builder](./SearchFlowOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") builder()

        Build a new instance of the [`PlaceOptions`](../../autocomplete/model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") class using this method. It will return the [`SearchFlowOptions.Builder`](./SearchFlowOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") which can be used to customize the users experience.

        **Returns:**

        an instance of [`SearchFlowOptions.Builder`](./SearchFlowOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") used to create a new [`PlaceOptions`](../../autocomplete/model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") instance

        **Since:**

        0.1.0
