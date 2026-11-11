---
title: "Class PlaceAutocomplete"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/PlaceAutocomplete.html"
fetched_at: "2026-11-04T00:02:25.996Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete](./package-summary.md)

# Class PlaceAutocomplete

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.autocomplete.PlaceAutocomplete

* * *

public final class PlaceAutocomplete extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

PlaceAutocomplete provides an activity that allows a user to start typing a place name or an address and see place predictions appear as they type. The activity can also display recent search history, injected places (as a separate list), and more.

If the user exits the autocomplete activity without choosing a place, the calling activity will receive `Activity.RESULT_CANCELED`.

**Since:**

0.1.0

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[PlaceAutocomplete.IntentBuilder](./PlaceAutocomplete.IntentBuilder.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete")`

    Builder for the Place Autocomplete launch intent.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsStatic MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `static void`

    `[clearRecentHistory](#clearRecentHistory\(android.content.Context\))(android.content.Context context)`

    If the search history is being displayed in the search results section you should provide a setting for the user to clear their search history.

    `static com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation`

    `[getPlace](#getPlace\(android.content.Intent\))(android.content.Intent data)`

    Returns the `TrimbleMapsLocation` selected by the user.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### getPlace [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getPlace\(android.content.Intent\))

        public static com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation getPlace(android.content.Intent data)

        Returns the `TrimbleMapsLocation` selected by the user.

        **Parameters:**

        `data` - the result Intent that was provided in `Activity.onActivityResult(int, int, Intent)`

        **Returns:**

        the users selected `TrimbleMapsLocation`

    -   ### clearRecentHistory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#clearRecentHistory\(android.content.Context\))

        public static void clearRecentHistory(android.content.Context context)

        If the search history is being displayed in the search results section you should provide a setting for the user to clear their search history. Calling this method will remove all entries from the database.

        **Parameters:**

        `context` - your application's context

        **Since:**

        0.1.0
