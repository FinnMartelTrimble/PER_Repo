---
title: "Class CategoryAwareTrimbleMapsLocation"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/ui/CategoryAwareTrimbleMapsLocation.html"
fetched_at: "2026-11-04T00:02:01.129Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.ui](./package-summary.md)

# Class CategoryAwareTrimbleMapsLocation

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryAwareTrimbleMapsLocation

* * *

public class CategoryAwareTrimbleMapsLocation extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

This class wraps a TrimbleMapsLocation and provides an additional list of POI category IDs

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[CategoryAwareTrimbleMapsLocation](#%3Cinit%3E\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location)`

    `[CategoryAwareTrimbleMapsLocation](#%3Cinit%3E\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation,int\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location, int categoryId)`

    `[CategoryAwareTrimbleMapsLocation](#%3Cinit%3E\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation,java.util.List\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location, [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")> categoryIds)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[addCategoryId](#addCategoryId\(int\))(int categoryId)`

    Add a category ID to the list of category IDs for this location

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")>`

    `[getCategoryIds](#getCategoryIds\(\))()`

    `com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation`

    `[getLocation](#getLocation\(\))()`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### CategoryAwareTrimbleMapsLocation [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))

        public CategoryAwareTrimbleMapsLocation(@NonNull com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location)

    -   ### CategoryAwareTrimbleMapsLocation [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation,int\))

        public CategoryAwareTrimbleMapsLocation(@NonNull com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location, int categoryId)

    -   ### CategoryAwareTrimbleMapsLocation [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation,java.util.List\))

        public CategoryAwareTrimbleMapsLocation(@NonNull com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location, @Nullable [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")\> categoryIds)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### getLocation [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getLocation\(\))

        @NonNull public com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation getLocation()

    -   ### getCategoryIds [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getCategoryIds\(\))

        @NonNull public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")\> getCategoryIds()

    -   ### addCategoryId [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#addCategoryId\(int\))

        public void addCategoryId(int categoryId)

        Add a category ID to the list of category IDs for this location

        **Parameters:**

        `categoryId` -
