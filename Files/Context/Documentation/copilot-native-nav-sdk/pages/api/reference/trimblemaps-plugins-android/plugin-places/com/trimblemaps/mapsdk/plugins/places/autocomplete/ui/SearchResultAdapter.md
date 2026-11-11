---
title: "Class SearchResultAdapter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/ui/SearchResultAdapter.html"
fetched_at: "2026-11-04T00:02:39.198Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.ui](./package-summary.md)

# Class SearchResultAdapter

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder>

com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter

* * *

public class SearchResultAdapter extends androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder>

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[SearchResultAdapter](#%3Cinit%3E\(android.content.Context,java.util.List\))(android.content.Context context, [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[CategoryAwareTrimbleMapsLocation](./CategoryAwareTrimbleMapsLocation.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")> results)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `int`

    `[getItemCount](#getItemCount\(\))()`

    `void`

    `[onBindViewHolder](#onBindViewHolder\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder,int\))(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder holder, int position)`

    `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder`

    `[onCreateViewHolder](#onCreateViewHolder\(android.view.ViewGroup,int\))(android.view.ViewGroup parent, int viewType)`

    `void`

    `[setCategoryDrawables](#setCategoryDrawables\(java.util.Map\))([Map](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang"),android.graphics.drawable.Drawable> categoryDrawables)`

    `void`

    `[setCenter](#setCenter\(com.trimblemaps.geojson.Point\))(com.trimblemaps.geojson.Point center)`

    `void`

    `[setIconOverride](#setIconOverride\(android.graphics.drawable.Drawable\))(android.graphics.drawable.Drawable icon)`

    `void`

    `[setOnItemClickListener](#setOnItemClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.ResultClickCallback\))([ResultClickCallback](./ResultClickCallback.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") resultClickCallback)`

    `void`

    `[sortResultsForHistory](#sortResultsForHistory\(\))()`

    ### Methods inherited from class androidx.recyclerview.widget.RecyclerView.Adapter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.recyclerview.widget.RecyclerView.Adapter)

    `bindViewHolder, createViewHolder, getItemId, getItemViewType, hasObservers, hasStableIds, notifyDataSetChanged, notifyItemChanged, notifyItemChanged, notifyItemInserted, notifyItemMoved, notifyItemRangeChanged, notifyItemRangeChanged, notifyItemRangeInserted, notifyItemRangeRemoved, notifyItemRemoved, onAttachedToRecyclerView, onBindViewHolder, onDetachedFromRecyclerView, onFailedToRecycleView, onViewAttachedToWindow, onViewDetachedFromWindow, onViewRecycled, registerAdapterDataObserver, setHasStableIds, unregisterAdapterDataObserver`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### SearchResultAdapter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(android.content.Context,java.util.List\))

        public SearchResultAdapter(android.content.Context context, [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[CategoryAwareTrimbleMapsLocation](./CategoryAwareTrimbleMapsLocation.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")\> results)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### onCreateViewHolder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCreateViewHolder\(android.view.ViewGroup,int\))

        public com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder onCreateViewHolder(android.view.ViewGroup parent, int viewType)

        **Specified by:**

        `onCreateViewHolder` in class `androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder>`

    -   ### setOnItemClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnItemClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.ResultClickCallback\))

        public void setOnItemClickListener([ResultClickCallback](./ResultClickCallback.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") resultClickCallback)

    -   ### setIconOverride [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setIconOverride\(android.graphics.drawable.Drawable\))

        public void setIconOverride(android.graphics.drawable.Drawable icon)

    -   ### setCenter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setCenter\(com.trimblemaps.geojson.Point\))

        public void setCenter(com.trimblemaps.geojson.Point center)

    -   ### setCategoryDrawables [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setCategoryDrawables\(java.util.Map\))

        public void setCategoryDrawables([Map](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html "class or interface in java.util")<[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang"),android.graphics.drawable.Drawable> categoryDrawables)

    -   ### sortResultsForHistory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#sortResultsForHistory\(\))

        public void sortResultsForHistory()

    -   ### onBindViewHolder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onBindViewHolder\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder,int\))

        public void onBindViewHolder(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder holder, int position)

        **Specified by:**

        `onBindViewHolder` in class `androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder>`

    -   ### getItemCount [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getItemCount\(\))

        public int getItemCount()

        **Specified by:**

        `getItemCount` in class `androidx.recyclerview.widget.RecyclerView.Adapter<com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchResultAdapter.SearchViewHolder>`
