---
title: "Class AmenitiesAdapter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/picker/ui/AmenitiesAdapter.html"
fetched_at: "2026-11-04T00:01:58.958Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.picker.ui](./package-summary.md)

# Class AmenitiesAdapter

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

android.widget.BaseAdapter

com.trimblemaps.mapsdk.plugins.places.picker.ui.AmenitiesAdapter

**All Implemented Interfaces:**

`android.widget.Adapter`, `android.widget.ListAdapter`, `android.widget.SpinnerAdapter`

* * *

public class AmenitiesAdapter extends android.widget.BaseAdapter

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    ### Fields inherited from interface android.widget.Adapter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-android.widget.Adapter)

    `IGNORE_ITEM_VIEW_TYPE, NO_SELECTION`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[AmenitiesAdapter](#%3Cinit%3E\(android.content.Context,java.util.List\))(android.content.Context context, [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Amenity](./Amenity.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui")> amenities)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `int`

    `[getCount](#getCount\(\))()`

    `[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    `[getItem](#getItem\(int\))(int i)`

    `long`

    `[getItemId](#getItemId\(int\))(int i)`

    `android.view.View`

    `[getView](#getView\(int,android.view.View,android.view.ViewGroup\))(int position, android.view.View view, android.view.ViewGroup viewGroup)`

    ### Methods inherited from class android.widget.BaseAdapter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-android.widget.BaseAdapter)

    `areAllItemsEnabled, getAutofillOptions, getDropDownView, getItemViewType, getViewTypeCount, hasStableIds, isEmpty, isEnabled, notifyDataSetChanged, notifyDataSetInvalidated, registerDataSetObserver, setAutofillOptions, unregisterDataSetObserver`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### AmenitiesAdapter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(android.content.Context,java.util.List\))

        public AmenitiesAdapter(android.content.Context context, [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Amenity](./Amenity.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui")\> amenities)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### getCount [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getCount\(\))

        public int getCount()

    -   ### getItem [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getItem\(int\))

        public [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") getItem(int i)

    -   ### getItemId [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getItemId\(int\))

        public long getItemId(int i)

    -   ### getView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getView\(int,android.view.View,android.view.ViewGroup\))

        public android.view.View getView(int position, android.view.View view, android.view.ViewGroup viewGroup)
