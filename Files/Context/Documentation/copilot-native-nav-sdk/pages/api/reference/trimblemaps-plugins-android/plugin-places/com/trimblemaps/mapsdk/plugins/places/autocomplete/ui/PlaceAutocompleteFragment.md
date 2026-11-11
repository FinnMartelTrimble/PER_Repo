---
title: "Class PlaceAutocompleteFragment"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/ui/PlaceAutocompleteFragment.html"
fetched_at: "2026-11-04T00:02:09.055Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.ui](./package-summary.md)

# Class PlaceAutocompleteFragment

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.fragment.app.Fragment

com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment

**All Implemented Interfaces:**

`android.content.ComponentCallbacks`, `android.view.View.OnCreateContextMenuListener`, `android.view.ViewTreeObserver.OnScrollChangedListener`, `androidx.activity.result.ActivityResultCaller`, `androidx.lifecycle.HasDefaultViewModelProviderFactory`, `androidx.lifecycle.LifecycleOwner`, `androidx.lifecycle.ViewModelStoreOwner`, `androidx.savedstate.SavedStateRegistryOwner`, `[CategoryView.CategoryListVisibilityListener](./CategoryView.CategoryListVisibilityListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`, `[CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`, `[ResultClickCallback](./ResultClickCallback.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`, `[SearchView.BackButtonListener](./SearchView.BackButtonListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`, `[SearchView.FocusListener](./SearchView.FocusListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`, `[SearchView.QueryListener](./SearchView.QueryListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

* * *

public class PlaceAutocompleteFragment extends androidx.fragment.app.Fragment implements [ResultClickCallback](./ResultClickCallback.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), [SearchView.QueryListener](./SearchView.QueryListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), [SearchView.BackButtonListener](./SearchView.BackButtonListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), [SearchView.FocusListener](./SearchView.FocusListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), [CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), [CategoryView.CategoryListVisibilityListener](./CategoryView.CategoryListVisibilityListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), android.view.ViewTreeObserver.OnScrollChangedListener

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static interface`

    `[PlaceAutocompleteFragment.OnLoadedListener](./PlaceAutocompleteFragment.OnLoadedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `static interface`

    `[PlaceAutocompleteFragment.PoiCategorySelectedListener](./PlaceAutocompleteFragment.PoiCategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    ## Nested classes/interfaces inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-androidx.fragment.app.Fragment)

    `androidx.fragment.app.Fragment.InstantiationException, androidx.fragment.app.Fragment.SavedState`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `protected [CategoryListView](./CategoryListView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[categoryListView](#categoryListView)`

    `protected android.graphics.drawable.Drawable`

    `[categorySelectedDrawable](#categorySelectedDrawable)`

    `protected int`

    `[categorySelectedId](#categorySelectedId)`

    `protected [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[categorySelectedName](#categorySelectedName)`

    `protected final [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature>`

    `[features](#features)`

    List of features representing the search results for a specific POI category

    `protected boolean`

    `[isPoiOnRouteActive](#isPoiOnRouteActive)`

    `protected android.widget.TextView`

    `[noResultsFoundView](#noResultsFoundView)`

    `protected android.widget.ImageView`

    `[offlineImageView](#offlineImageView)`

    `protected android.view.View`

    `[offlineResultView](#offlineResultView)`

    `protected [PlaceSelectionListener](./PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[placeSelectionListener](#placeSelectionListener)`

    `protected [PoiListBottomSheet](./PoiListBottomSheet.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[poiClusterListBottomSheet](#poiClusterListBottomSheet)`

    `protected [PoiListBottomSheet](./PoiListBottomSheet.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[poiListBottomSheet](#poiListBottomSheet)`

    `protected [PoisResponseListener](./PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[poisResponseListener](#poisResponseListener)`

    `protected [CharSequence](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html "class or interface in java.lang")`

    `[query](#query)`

    Search string

    `protected android.view.View`

    `[rootView](#rootView)`

    `protected [ResultView](./ResultView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[searchHistoryView](#searchHistoryView)`

    `protected [ResultView](./ResultView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[searchResultView](#searchResultView)`

    `protected [SearchView](./SearchView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[searchView](#searchView)`

    `static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[TAG](#TAG)`

    `protected [PlaceAutocompleteViewModel](../viewmodel/PlaceAutocompleteViewModel.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel")`

    `[viewModel](#viewModel)`

    ### Fields inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-androidx.fragment.app.Fragment)

    `mPreviousWho`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[PlaceAutocompleteFragment](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `protected void`

    `[bindClickListeners](#bindClickListeners\(\))()`

    `protected void`

    `[bindViews](#bindViews\(\))()`

    `protected com.trimblemaps.api.poi.v1.models.PoiType`

    `[findCategoryById](#findCategoryById\(int\))(int categoryId)`

    Return a POI category by ID

    `int`

    `[getBottomSheetHeight](#getBottomSheetHeight\(\))()`

    Returns the height of the bottom sheet in pixels

    `int`

    `[getCategoryId](#getCategoryId\(\))()`

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getCategorySelectedName](#getCategorySelectedName\(\))()`

    `[Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")`

    `[getHistoryCount](#getHistoryCount\(\))()`

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getSearchQuery](#getSearchQuery\(\))()`

    `int`

    `[getToolbarHeight](#getToolbarHeight\(\))()`

    Returns the height of the toolbar

    `void`

    `[handleRecentsList](#handleRecentsList\(\))()`

    `protected void`

    `[hideCategoryListView](#hideCategoryListView\(\))()`

    `protected void`

    `[hideCategoryView](#hideCategoryView\(\))()`

    `protected void`

    `[hideSearchingMessage](#hideSearchingMessage\(\))()`

    `protected void`

    `[initializeViewModel](#initializeViewModel\(\))()`

    `boolean`

    `[isCategoryListViewVisible](#isCategoryListViewVisible\(\))()`

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[isMenuIconVisible](#isMenuIconVisible\(\))()`

    `static [PlaceAutocompleteFragment](./PlaceAutocompleteFragment.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[newInstance](#newInstance\(\))()`

    `static [PlaceAutocompleteFragment](./PlaceAutocompleteFragment.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[newInstance](#newInstance\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))([PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)`

    `void`

    `[onActivityCreated](#onActivityCreated\(android.os.Bundle\))(android.os.Bundle savedInstanceState)`

    `void`

    `[onBackButtonPress](#onBackButtonPress\(\))()`

    `void`

    `[onCategorySelected](#onCategorySelected\(com.trimblemaps.api.poi.v1.models.PoiType\))(com.trimblemaps.api.poi.v1.models.PoiType category)`

    `void`

    `[onClick](#onClick\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation carmenFeature)`

    `android.view.View`

    `[onCreateView](#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))(android.view.LayoutInflater inflater, android.view.ViewGroup container, android.os.Bundle savedInstanceState)`

    `void`

    `[onDestroyView](#onDestroyView\(\))()`

    `void`

    `[onFocusChange](#onFocusChange\(boolean\))(boolean hasFocus)`

    `void`

    `[onHideCategoryList](#onHideCategoryList\(\))()`

    `void`

    `[onQueryChange](#onQueryChange\(java.lang.CharSequence\))([CharSequence](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html "class or interface in java.lang") charSequence)`

    `void`

    `[onResume](#onResume\(\))()`

    `void`

    `[onSaveInstanceState](#onSaveInstanceState\(android.os.Bundle\))(@NotNull android.os.Bundle outState)`

    `void`

    `[onScrollChanged](#onScrollChanged\(\))()`

    `void`

    `[onShowCategoryList](#onShowCategoryList\(\))()`

    `void`

    `[onViewCreated](#onViewCreated\(android.view.View,android.os.Bundle\))(android.view.View view, android.os.Bundle savedInstanceState)`

    `void`

    `[resetCategorySelected](#resetCategorySelected\(\))()`

    Reset the category selected This method should be called to clear/reset the category ID selected (on back pressed or similar)

    `void`

    `[resetQueryTimer](#resetQueryTimer\(\))()`

    `void`

    `[setCenter](#setCenter\(com.trimblemaps.geojson.Point\))(com.trimblemaps.geojson.Point center)`

    Set the center point for all result views

    `void`

    `[setFocusListener](#setFocusListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchView.FocusListener\))([SearchView.FocusListener](./SearchView.FocusListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setOnAdditionalInfoShownListener](#setOnAdditionalInfoShownListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.AdditionalInfoShownListener\))([AdditionalInfoShownListener](./AdditionalInfoShownListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setOnLoadedListenerListener](#setOnLoadedListenerListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.OnLoadedListener\))([PlaceAutocompleteFragment.OnLoadedListener](./PlaceAutocompleteFragment.OnLoadedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setOnMenuIconClickListener](#setOnMenuIconClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.MenuIconClickListener\))([MenuIconClickListener](./MenuIconClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setOnPlaceSelectedListener](#setOnPlaceSelectedListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceSelectionListener\))([PlaceSelectionListener](./PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setOnSettingsClickListener](#setOnSettingsClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SettingsClickListener\))([SettingsClickListener](./SettingsClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setPlaceOptions](#setPlaceOptions\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))([PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)`

    `void`

    `[setPoiCategorySelectedListener](#setPoiCategorySelectedListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.PoiCategorySelectedListener\))([PlaceAutocompleteFragment.PoiCategorySelectedListener](./PlaceAutocompleteFragment.PoiCategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setPoisResponseListener](#setPoisResponseListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PoisResponseListener\))([PoisResponseListener](./PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `protected void`

    `[showCategoryListView](#showCategoryListView\(\))()`

    `void`

    `[showCategoryView](#showCategoryView\(\))()`

    `protected void`

    `[showNoResultsFound](#showNoResultsFound\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") message)`

    `protected void`

    `[showOfflineMessage](#showOfflineMessage\(\))()`

    `protected void`

    `[showRequestError](#showRequestError\(\))()`

    `protected void`

    `[showRequestException](#showRequestException\(\))()`

    `protected void`

    `[showRequestTimeout](#showRequestTimeout\(\))()`

    `protected void`

    `[showSearchingMessage](#showSearchingMessage\(\))()`

    `protected void`

    `[styleView](#styleView\(\))()`

    `protected void`

    `[subscribe](#subscribe\(\))()`

    `protected void`

    `[updateCategoryView](#updateCategoryView\(com.trimblemaps.api.poi.v1.models.PoiTypesResponse\))(com.trimblemaps.api.poi.v1.models.PoiTypesResponse response)`

    `void`

    `[updateClusterList](#updateClusterList\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation> locations)`

    `protected void`

    `[updateFavoritePlacesView](#updateFavoritePlacesView\(\))()`

    ### Methods inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.fragment.app.Fragment)

    `dump, equals, getActivity, getAllowEnterTransitionOverlap, getAllowReturnTransitionOverlap, getArguments, getChildFragmentManager, getContext, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getEnterTransition, getExitTransition, getFragmentManager, getHost, getId, getLayoutInflater, getLayoutInflater, getLifecycle, getLoaderManager, getParentFragment, getParentFragmentManager, getReenterTransition, getResources, getRetainInstance, getReturnTransition, getSavedStateRegistry, getSharedElementEnterTransition, getSharedElementReturnTransition, getString, getString, getTag, getTargetFragment, getTargetRequestCode, getText, getUserVisibleHint, getView, getViewLifecycleOwner, getViewLifecycleOwnerLiveData, getViewModelStore, hashCode, hasOptionsMenu, instantiate, instantiate, isAdded, isDetached, isHidden, isInLayout, isMenuVisible, isRemoving, isResumed, isStateSaved, isVisible, onActivityResult, onAttach, onAttach, onAttachFragment, onConfigurationChanged, onContextItemSelected, onCreate, onCreateAnimation, onCreateAnimator, onCreateContextMenu, onCreateOptionsMenu, onDestroy, onDestroyOptionsMenu, onDetach, onGetLayoutInflater, onHiddenChanged, onInflate, onInflate, onLowMemory, onMultiWindowModeChanged, onOptionsItemSelected, onOptionsMenuClosed, onPause, onPictureInPictureModeChanged, onPrepareOptionsMenu, onPrimaryNavigationFragmentChanged, onRequestPermissionsResult, onStart, onStop, onViewStateRestored, postponeEnterTransition, postponeEnterTransition, registerForActivityResult, registerForActivityResult, registerForContextMenu, requestPermissions, requireActivity, requireArguments, requireContext, requireFragmentManager, requireHost, requireParentFragment, requireView, setAllowEnterTransitionOverlap, setAllowReturnTransitionOverlap, setArguments, setEnterSharedElementCallback, setEnterTransition, setExitSharedElementCallback, setExitTransition, setHasOptionsMenu, setInitialSavedState, setMenuVisibility, setReenterTransition, setRetainInstance, setReturnTransition, setSharedElementEnterTransition, setSharedElementReturnTransition, setTargetFragment, setUserVisibleHint, shouldShowRequestPermissionRationale, startActivity, startActivity, startActivityForResult, startActivityForResult, startIntentSenderForResult, startPostponedEnterTransition, toString, unregisterForContextMenu`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-detail)

    -   ### TAG [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#TAG)

        public static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") TAG

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.TAG)

    -   ### placeSelectionListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#placeSelectionListener)

        protected [PlaceSelectionListener](./PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") placeSelectionListener

    -   ### poisResponseListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#poisResponseListener)

        protected [PoisResponseListener](./PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") poisResponseListener

    -   ### viewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#viewModel)

        protected [PlaceAutocompleteViewModel](../viewmodel/PlaceAutocompleteViewModel.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel") viewModel

    -   ### searchHistoryView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#searchHistoryView)

        protected [ResultView](./ResultView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") searchHistoryView

    -   ### searchResultView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#searchResultView)

        protected [ResultView](./ResultView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") searchResultView

    -   ### offlineResultView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#offlineResultView)

        protected android.view.View offlineResultView

    -   ### noResultsFoundView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#noResultsFoundView)

        protected android.widget.TextView noResultsFoundView

    -   ### offlineImageView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#offlineImageView)

        protected android.widget.ImageView offlineImageView

    -   ### categoryListView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#categoryListView)

        protected [CategoryListView](./CategoryListView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") categoryListView

    -   ### searchView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#searchView)

        protected [SearchView](./SearchView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") searchView

    -   ### rootView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#rootView)

        protected android.view.View rootView

    -   ### poiListBottomSheet [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#poiListBottomSheet)

        protected [PoiListBottomSheet](./PoiListBottomSheet.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") poiListBottomSheet

    -   ### poiClusterListBottomSheet [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#poiClusterListBottomSheet)

        protected [PoiListBottomSheet](./PoiListBottomSheet.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") poiClusterListBottomSheet

    -   ### categorySelectedId [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#categorySelectedId)

        protected int categorySelectedId

    -   ### categorySelectedName [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#categorySelectedName)

        protected [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") categorySelectedName

    -   ### categorySelectedDrawable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#categorySelectedDrawable)

        protected android.graphics.drawable.Drawable categorySelectedDrawable

    -   ### query [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#query)

        protected [CharSequence](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html "class or interface in java.lang") query

        Search string

    -   ### features [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#features)

        protected final [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> features

        List of features representing the search results for a specific POI category

    -   ### isPoiOnRouteActive [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#isPoiOnRouteActive)

        protected boolean isPoiOnRouteActive

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### PlaceAutocompleteFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public PlaceAutocompleteFragment()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### newInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#newInstance\(\))

        public static [PlaceAutocompleteFragment](./PlaceAutocompleteFragment.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") newInstance()

    -   ### newInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#newInstance\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))

        public static [PlaceAutocompleteFragment](./PlaceAutocompleteFragment.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") newInstance(@Nullable [PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)

    -   ### onCreateView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))

        @Nullable public android.view.View onCreateView(android.view.LayoutInflater inflater, @Nullable android.view.ViewGroup container, @Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onCreateView` in class `androidx.fragment.app.Fragment`

    -   ### onViewCreated [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onViewCreated\(android.view.View,android.os.Bundle\))

        public void onViewCreated(android.view.View view, @Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onViewCreated` in class `androidx.fragment.app.Fragment`

    -   ### onSaveInstanceState [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onSaveInstanceState\(android.os.Bundle\))

        public void onSaveInstanceState(@NonNull @NotNull @NotNull android.os.Bundle outState)

        **Overrides:**

        `onSaveInstanceState` in class `androidx.fragment.app.Fragment`

    -   ### setPlaceOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setPlaceOptions\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))

        public void setPlaceOptions([PlaceOptions](../model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)

    -   ### setCenter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setCenter\(com.trimblemaps.geojson.Point\))

        public void setCenter(com.trimblemaps.geojson.Point center)

        Set the center point for all result views

    -   ### hideCategoryView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#hideCategoryView\(\))

        protected void hideCategoryView()

    -   ### showCategoryView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showCategoryView\(\))

        public void showCategoryView()

    -   ### hideCategoryListView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#hideCategoryListView\(\))

        protected void hideCategoryListView()

    -   ### showCategoryListView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showCategoryListView\(\))

        protected void showCategoryListView()

    -   ### isCategoryListViewVisible [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#isCategoryListViewVisible\(\))

        public boolean isCategoryListViewVisible()

    -   ### styleView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#styleView\(\))

        protected void styleView()

    -   ### onActivityCreated [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onActivityCreated\(android.os.Bundle\))

        public void onActivityCreated(@Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onActivityCreated` in class `androidx.fragment.app.Fragment`

    -   ### initializeViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#initializeViewModel\(\))

        protected void initializeViewModel()

    -   ### onResume [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onResume\(\))

        public void onResume()

        **Overrides:**

        `onResume` in class `androidx.fragment.app.Fragment`

    -   ### onScrollChanged [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onScrollChanged\(\))

        public void onScrollChanged()

        **Specified by:**

        `onScrollChanged` in interface `android.view.ViewTreeObserver.OnScrollChangedListener`

    -   ### onQueryChange [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onQueryChange\(java.lang.CharSequence\))

        public void onQueryChange([CharSequence](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/CharSequence.html "class or interface in java.lang") charSequence)

        **Specified by:**

        `[onQueryChange](./SearchView.QueryListener.md#onQueryChange\(java.lang.CharSequence\))` in interface `[SearchView.QueryListener](./SearchView.QueryListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### resetQueryTimer [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#resetQueryTimer\(\))

        public void resetQueryTimer()

        **Specified by:**

        `[resetQueryTimer](./SearchView.QueryListener.md#resetQueryTimer\(\))` in interface `[SearchView.QueryListener](./SearchView.QueryListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### onFocusChange [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onFocusChange\(boolean\))

        public void onFocusChange(boolean hasFocus)

        **Specified by:**

        `[onFocusChange](./SearchView.FocusListener.md#onFocusChange\(boolean\))` in interface `[SearchView.FocusListener](./SearchView.FocusListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### onClick [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onClick\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))

        public void onClick(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation carmenFeature)

        **Specified by:**

        `[onClick](./ResultClickCallback.md#onClick\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))` in interface `[ResultClickCallback](./ResultClickCallback.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### onCategorySelected [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCategorySelected\(com.trimblemaps.api.poi.v1.models.PoiType\))

        public void onCategorySelected(com.trimblemaps.api.poi.v1.models.PoiType category)

        **Specified by:**

        `[onCategorySelected](./CategoryView.CategorySelectedListener.md#onCategorySelected\(com.trimblemaps.api.poi.v1.models.PoiType\))` in interface `[CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### onShowCategoryList [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onShowCategoryList\(\))

        public void onShowCategoryList()

        **Specified by:**

        `[onShowCategoryList](./CategoryView.CategoryListVisibilityListener.md#onShowCategoryList\(\))` in interface `[CategoryView.CategoryListVisibilityListener](./CategoryView.CategoryListVisibilityListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### onHideCategoryList [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onHideCategoryList\(\))

        public void onHideCategoryList()

        **Specified by:**

        `[onHideCategoryList](./CategoryView.CategoryListVisibilityListener.md#onHideCategoryList\(\))` in interface `[CategoryView.CategoryListVisibilityListener](./CategoryView.CategoryListVisibilityListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### onDestroyView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onDestroyView\(\))

        public void onDestroyView()

        **Overrides:**

        `onDestroyView` in class `androidx.fragment.app.Fragment`

    -   ### onBackButtonPress [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onBackButtonPress\(\))

        public void onBackButtonPress()

        **Specified by:**

        `[onBackButtonPress](./SearchView.BackButtonListener.md#onBackButtonPress\(\))` in interface `[SearchView.BackButtonListener](./SearchView.BackButtonListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### getCategoryId [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getCategoryId\(\))

        public int getCategoryId()

    -   ### getCategorySelectedName [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getCategorySelectedName\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getCategorySelectedName()

    -   ### getSearchQuery [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getSearchQuery\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getSearchQuery()

    -   ### setOnSettingsClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnSettingsClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SettingsClickListener\))

        public void setOnSettingsClickListener([SettingsClickListener](./SettingsClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### setOnPlaceSelectedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnPlaceSelectedListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceSelectionListener\))

        public void setOnPlaceSelectedListener([PlaceSelectionListener](./PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### setOnLoadedListenerListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnLoadedListenerListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.OnLoadedListener\))

        public void setOnLoadedListenerListener([PlaceAutocompleteFragment.OnLoadedListener](./PlaceAutocompleteFragment.OnLoadedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### setOnMenuIconClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnMenuIconClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.MenuIconClickListener\))

        public void setOnMenuIconClickListener([MenuIconClickListener](./MenuIconClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### setOnAdditionalInfoShownListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnAdditionalInfoShownListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.AdditionalInfoShownListener\))

        public void setOnAdditionalInfoShownListener([AdditionalInfoShownListener](./AdditionalInfoShownListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### resetCategorySelected [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#resetCategorySelected\(\))

        public void resetCategorySelected()

        Reset the category selected This method should be called to clear/reset the category ID selected (on back pressed or similar)

    -   ### setPoiCategorySelectedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setPoiCategorySelectedListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.PoiCategorySelectedListener\))

        public void setPoiCategorySelectedListener([PlaceAutocompleteFragment.PoiCategorySelectedListener](./PlaceAutocompleteFragment.PoiCategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### setFocusListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setFocusListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchView.FocusListener\))

        public void setFocusListener([SearchView.FocusListener](./SearchView.FocusListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### bindClickListeners [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#bindClickListeners\(\))

        protected void bindClickListeners()

    -   ### bindViews [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#bindViews\(\))

        protected void bindViews()

    -   ### updateClusterList [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#updateClusterList\(java.util.List\))

        public void updateClusterList([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation> locations)

    -   ### updateCategoryView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#updateCategoryView\(com.trimblemaps.api.poi.v1.models.PoiTypesResponse\))

        protected void updateCategoryView(@Nullable com.trimblemaps.api.poi.v1.models.PoiTypesResponse response)

    -   ### setPoisResponseListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setPoisResponseListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PoisResponseListener\))

        public void setPoisResponseListener([PoisResponseListener](./PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### updateFavoritePlacesView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#updateFavoritePlacesView\(\))

        protected void updateFavoritePlacesView()

    -   ### showNoResultsFound [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showNoResultsFound\(java.lang.String\))

        protected void showNoResultsFound([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") message)

    -   ### showRequestTimeout [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showRequestTimeout\(\))

        protected void showRequestTimeout()

    -   ### showRequestError [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showRequestError\(\))

        protected void showRequestError()

    -   ### showRequestException [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showRequestException\(\))

        protected void showRequestException()

    -   ### showOfflineMessage [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showOfflineMessage\(\))

        protected void showOfflineMessage()

    -   ### showSearchingMessage [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#showSearchingMessage\(\))

        protected void showSearchingMessage()

    -   ### hideSearchingMessage [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#hideSearchingMessage\(\))

        protected void hideSearchingMessage()

    -   ### subscribe [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#subscribe\(\))

        protected void subscribe()

    -   ### findCategoryById [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#findCategoryById\(int\))

        protected com.trimblemaps.api.poi.v1.models.PoiType findCategoryById(int categoryId)

        Return a POI category by ID

        **Parameters:**

        `categoryId` - specified ID

        **Returns:**

        category or null if not found

    -   ### handleRecentsList [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#handleRecentsList\(\))

        public void handleRecentsList()

    -   ### getHistoryCount [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getHistoryCount\(\))

        public [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") getHistoryCount()

    -   ### getToolbarHeight [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getToolbarHeight\(\))

        public int getToolbarHeight()

        Returns the height of the toolbar

        **Returns:**

        height of the toolbar in pixels

    -   ### getBottomSheetHeight [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getBottomSheetHeight\(\))

        public int getBottomSheetHeight()

        Returns the height of the bottom sheet in pixels

        **Returns:**

    -   ### isMenuIconVisible [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#isMenuIconVisible\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") isMenuIconVisible()
