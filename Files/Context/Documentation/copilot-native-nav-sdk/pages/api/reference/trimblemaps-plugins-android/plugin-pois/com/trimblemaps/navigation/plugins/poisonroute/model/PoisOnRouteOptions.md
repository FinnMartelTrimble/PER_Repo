---
title: "Class PoisOnRouteOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/com/trimblemaps/navigation/plugins/poisonroute/model/PoisOnRouteOptions.html"
fetched_at: "2026-11-04T00:03:26.239Z"
---

Package [com.trimblemaps.navigation.plugins.poisonroute.model](./package-summary.md)

# Class PoisOnRouteOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions

**All Implemented Interfaces:**

`android.os.Parcelable`

* * *

public abstract class PoisOnRouteOptions extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

Create a PlaceOptions object which can be used to customize the autocomplete geocoder results and the UI component. There are two modes to further change the autocomplete UI to fit your app better.

-   **Full screen mode**: will place all the search history, results, and injected places into a view which has a width equal to the app width.
-   **Card view mode**: the place search history, results, and injected places in into a `CardView`

**Since:**

0.1.0

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    Build a new instance of the [`PoisOnRouteOptions`](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") class using this inner builder class.

    ## Nested classes/interfaces inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-classes-inherited-from-class-android.os.Parcelable)

    `android.os.Parcelable.ClassLoaderCreator<T>, android.os.Parcelable.Creator<T>`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `static final int`

    `[DEFAULT_TIMEOUT](#DEFAULT_TIMEOUT)`

    Default timeout in milliseconds for the request to find POIs along the route

    `static final int`

    `[MODE_FLOATING](#MODE_FLOATING)`

    Mode for launching the autocomplete view as a floating overlay

    `static final int`

    `[MODE_FULLSCREEN](#MODE_FULLSCREEN)`

    Mode for launching the autocomplete view in fullscreen.

    ### Fields inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#fields-inherited-from-class-android.os.Parcelable)

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[PoisOnRouteOptions](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `static [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")`

    `[builder](#builder\(\))()`

    Build a new instance of the [`PoisOnRouteOptions`](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") class using this method.

    `com.trimblemaps.api.poi.v1.TrimbleMapsPois.Builder`

    `[buildPoiSearch](#buildPoiSearch\(\))()`

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point>`

    `[coordinates](#coordinates\(\))()`

    Coordinates describing the route (origin, destination and any intermediate stops)

    `abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.directions.v1.models.DirectionsRoute>`

    `[directions](#directions\(\))()`

    The list of directions, to be used to draw the route on the map

    `abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")`

    `[geometryIndex](#geometryIndex\(\))()`

    `abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")`

    `[legIndex](#legIndex\(\))()`

    `abstract [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang")`

    `[maxDistanceAhead](#maxDistanceAhead\(\))()`

    The maximum distance (in meters) to look ahead on the route for POIs

    `abstract com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions`

    `[placeOptions](#placeOptions\(\))()`

    PlaceOptions contains a number of options to control the UI and search

    `abstract com.trimblemaps.api.directions.v1.models.RouteOptions`

    `[routeOptions](#routeOptions\(\))()`

    The RouteOptions that should be used when finding POIs along the route (contains the coordinates of the route, the routing profile, etc.)

    `abstract int`

    `[timeout](#timeout\(\))()`

    The timeout in milliseconds for the request to find POIs along the route

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[tripId](#tripId\(\))()`

    `abstract int`

    `[viewMode](#viewMode\(\))()`

    Set the autocomplete's layout view mode to [`MODE_FULLSCREEN`](#MODE_FULLSCREEN), or @link #MODE\_FLOATING} which determines which layout you'd like to use for your autocomplete view.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

    ### Methods inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-android.os.Parcelable)

    `describeContents, writeToParcel`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#field-detail)

    -   ### MODE\_FULLSCREEN [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#MODE_FULLSCREEN)

        public static final int MODE\_FULLSCREEN

        Mode for launching the autocomplete view in fullscreen.

        **Since:**

        0.1.0

        **See Also:**

        -   [Constant Field Values](../../../../../../constant-values.md#com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions.MODE_FULLSCREEN)

    -   ### MODE\_FLOATING [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#MODE_FLOATING)

        public static final int MODE\_FLOATING

        Mode for launching the autocomplete view as a floating overlay

        **Since:**

        0.1.0

        **See Also:**

        -   [Constant Field Values](../../../../../../constant-values.md#com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions.MODE_FLOATING)

    -   ### DEFAULT\_TIMEOUT [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#DEFAULT_TIMEOUT)

        public static final int DEFAULT\_TIMEOUT

        Default timeout in milliseconds for the request to find POIs along the route

        **See Also:**

        -   [Constant Field Values](../../../../../../constant-values.md#com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions.DEFAULT_TIMEOUT)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#constructor-detail)

    -   ### PoisOnRouteOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#\<init\>\(\))

        public PoisOnRouteOptions()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-detail)

    -   ### placeOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#placeOptions\(\))

        @Nullable public abstract com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions placeOptions()

        PlaceOptions contains a number of options to control the UI and search

        **Returns:**

        the number of past search results returned by the geocoder

    -   ### routeOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#routeOptions\(\))

        @NonNull public abstract com.trimblemaps.api.directions.v1.models.RouteOptions routeOptions()

        The RouteOptions that should be used when finding POIs along the route (contains the coordinates of the route, the routing profile, etc.)

        **Returns:**

        the route options used

    -   ### tripId [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#tripId\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tripId()

    -   ### legIndex [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#legIndex\(\))

        @Nullable public abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") legIndex()

    -   ### geometryIndex [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#geometryIndex\(\))

        @Nullable public abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") geometryIndex()

    -   ### coordinates [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#coordinates\(\))

        @NonNull public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point> coordinates()

        Coordinates describing the route (origin, destination and any intermediate stops)

        **Returns:**

        the list of coordinates describing the route

    -   ### maxDistanceAhead [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#maxDistanceAhead\(\))

        @Nullable public abstract [Double](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Double.html "class or interface in java.lang") maxDistanceAhead()

        The maximum distance (in meters) to look ahead on the route for POIs

        **Returns:**

        maximum distance in meters

    -   ### viewMode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#viewMode\(\))

        public abstract int viewMode()

        Set the autocomplete's layout view mode to [`MODE_FULLSCREEN`](#MODE_FULLSCREEN), or @link #MODE\_FLOATING} which determines which layout you'd like to use for your autocomplete view.

        **Returns:**

        an integer representing either the [`MODE_FULLSCREEN`](#MODE_FULLSCREEN) mode

        **Since:**

        0.1.0

    -   ### timeout [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#timeout\(\))

        public abstract int timeout()

        The timeout in milliseconds for the request to find POIs along the route

        **Returns:**

        an integer representing the timeout in milliseconds

    -   ### directions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#directions\(\))

        @Nullable public abstract [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.directions.v1.models.DirectionsRoute> directions()

        The list of directions, to be used to draw the route on the map

        **Returns:**

    -   ### buildPoiSearch [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#buildPoiSearch\(\))

        public com.trimblemaps.api.poi.v1.TrimbleMapsPois.Builder buildPoiSearch()

    -   ### builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#builder\(\))

        public static [PoisOnRouteOptions.Builder](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") builder()

        Build a new instance of the [`PoisOnRouteOptions`](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") class using this method. It will return the [`PoisOnRouteOptions.Builder`](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") which can be used to customize the users experience.

        **Returns:**

        an instance of [`PoisOnRouteOptions.Builder`](./PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") used to create a new [`PoisOnRouteOptions`](./PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") instance

        **Since:**

        0.1.0
