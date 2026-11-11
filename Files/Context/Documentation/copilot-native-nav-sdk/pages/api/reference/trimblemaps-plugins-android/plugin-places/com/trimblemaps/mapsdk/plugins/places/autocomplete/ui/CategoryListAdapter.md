---
title: "Class CategoryListAdapter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/ui/CategoryListAdapter.html"
fetched_at: "2026-11-04T00:02:37.165Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.ui](./package-summary.md)

# Class CategoryListAdapter

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder>

com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter

* * *

public class CategoryListAdapter extends androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder>

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[CategoryListAdapter](#%3Cinit%3E\(java.util.List,java.util.Map\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.poi.v1.models.PoiType> categories, [Map](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang"),android.graphics.drawable.Drawable> categoryDrawables)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `int`

    `[getItemCount](#getItemCount\(\))()`

    `void`

    `[onBindViewHolder](#onBindViewHolder\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder,int\))(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder holder, int position)`

    `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder`

    `[onCreateViewHolder](#onCreateViewHolder\(android.view.ViewGroup,int\))(android.view.ViewGroup parent, int viewType)`

    `void`

    `[setOnItemClickListener](#setOnItemClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryView.CategorySelectedListener\))([CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") categorySelectedListener)`

    ### Methods inherited from class androidx.recyclerview.widget.RecyclerView.Adapter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.recyclerview.widget.RecyclerView.Adapter)

    `bindViewHolder, createViewHolder, getItemId, getItemViewType, hasObservers, hasStableIds, notifyDataSetChanged, notifyItemChanged, notifyItemChanged, notifyItemInserted, notifyItemMoved, notifyItemRangeChanged, notifyItemRangeChanged, notifyItemRangeInserted, notifyItemRangeRemoved, notifyItemRemoved, onAttachedToRecyclerView, onBindViewHolder, onDetachedFromRecyclerView, onFailedToRecycleView, onViewAttachedToWindow, onViewDetachedFromWindow, onViewRecycled, registerAdapterDataObserver, setHasStableIds, unregisterAdapterDataObserver`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### CategoryListAdapter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(java.util.List,java.util.Map\))

        public CategoryListAdapter([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.poi.v1.models.PoiType> categories, [Map](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang"),android.graphics.drawable.Drawable> categoryDrawables)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### onCreateViewHolder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCreateViewHolder\(android.view.ViewGroup,int\))

        public com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder onCreateViewHolder(android.view.ViewGroup parent, int viewType)

        **Specified by:**

        `onCreateViewHolder` in class `androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder>`

    -   ### setOnItemClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnItemClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryView.CategorySelectedListener\))

        public void setOnItemClickListener([CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") categorySelectedListener)

    -   ### onBindViewHolder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onBindViewHolder\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder,int\))

        public void onBindViewHolder(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder holder, int position)

        **Specified by:**

        `onBindViewHolder` in class `androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder>`

    -   ### getItemCount [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getItemCount\(\))

        public int getItemCount()

        **Specified by:**

        `getItemCount` in class `androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryListAdapter.CategoryHolder>`
