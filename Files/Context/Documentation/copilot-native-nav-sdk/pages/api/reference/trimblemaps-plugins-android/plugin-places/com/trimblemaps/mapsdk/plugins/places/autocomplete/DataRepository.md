---
title: "Class DataRepository"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/DataRepository.html"
fetched_at: "2026-11-04T00:02:06.940Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete](./package-summary.md)

# Class DataRepository

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.autocomplete.DataRepository

* * *

public final class DataRepository extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Used internally for the autocomplete view

Singleton class used for exchanging information between the data classes and the views.

**Since:**

0.1.0

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[addSearchHistoryEntity](#addSearchHistoryEntity\(com.trimblemaps.mapsdk.plugins.places.autocomplete.data.entity.SearchHistoryEntity\))([SearchHistoryEntity](./data/entity/SearchHistoryEntity.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.data.entity") searchHistory)`

    `static [DataRepository](./DataRepository.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete")`

    `[getInstance](#getInstance\(com.trimblemaps.mapsdk.plugins.places.autocomplete.data.SearchHistoryDatabase\))([SearchHistoryDatabase](./data/SearchHistoryDatabase.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.data") database)`

    `androidx.lifecycle.LiveData<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[SearchHistoryEntity](./data/entity/SearchHistoryEntity.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.data.entity")>>`

    `[getSearchHistory](#getSearchHistory\(\))()`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### getInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getInstance\(com.trimblemaps.mapsdk.plugins.places.autocomplete.data.SearchHistoryDatabase\))

        public static [DataRepository](./DataRepository.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete") getInstance([SearchHistoryDatabase](./data/SearchHistoryDatabase.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.data") database)

    -   ### getSearchHistory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getSearchHistory\(\))

        public androidx.lifecycle.LiveData<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[SearchHistoryEntity](./data/entity/SearchHistoryEntity.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.data.entity")\>> getSearchHistory()

    -   ### addSearchHistoryEntity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#addSearchHistoryEntity\(com.trimblemaps.mapsdk.plugins.places.autocomplete.data.entity.SearchHistoryEntity\))

        public void addSearchHistoryEntity([SearchHistoryEntity](./data/entity/SearchHistoryEntity.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.data.entity") searchHistory)
