---
title: "Class PoisOnRouteAutocompleteFragment"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/com/trimblemaps/navigation/plugins/poisonroute/autocomplete/ui/PoisOnRouteAutocompleteFragment.html"
fetched_at: "2026-11-04T00:03:24.304Z"
---

Package [com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui](./package-summary.md)

# Class PoisOnRouteAutocompleteFragment

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.fragment.app.Fragment

com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment

com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui.PoisOnRouteAutocompleteFragment

**All Implemented Interfaces:**

`android.content.ComponentCallbacks`, `android.view.View.OnCreateContextMenuListener`, `android.view.ViewTreeObserver.OnScrollChangedListener`, `androidx.activity.result.ActivityResultCaller`, `androidx.lifecycle.HasDefaultViewModelProviderFactory`, `androidx.lifecycle.LifecycleOwner`, `androidx.lifecycle.ViewModelStoreOwner`, `androidx.savedstate.SavedStateRegistryOwner`, `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryView.CategoryListVisibilityListener`, `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryView.CategorySelectedListener`, `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.ResultClickCallback`, `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchView.BackButtonListener`, `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchView.FocusListener`, `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchView.QueryListener`

* * *

public class PoisOnRouteAutocompleteFragment extends com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-class-summary)

    ## Nested classes/interfaces inherited from class com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-classes-inherited-from-class-com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment)

    `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.OnLoadedListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.PoiCategorySelectedListener`

    ## Nested classes/interfaces inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-classes-inherited-from-class-androidx.fragment.app.Fragment)

    `androidx.fragment.app.Fragment.InstantiationException, androidx.fragment.app.Fragment.SavedState`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[TAG](#TAG)`

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment)

    `categoryListView, categorySelectedDrawable, categorySelectedId, categorySelectedName, features, isPoiOnRouteActive, noResultsFoundView, offlineImageView, offlineResultView, placeSelectionListener, poiClusterListBottomSheet, poiListBottomSheet, poisResponseListener, query, rootView, searchHistoryView, searchResultView, searchView, viewModel`

    ### Fields inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#fields-inherited-from-class-androidx.fragment.app.Fragment)

    `mPreviousWho`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[PoisOnRouteAutocompleteFragment](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[hidePoiListBottomSheet](#hidePoiListBottomSheet\(\))()`

    `void`

    `[hidePoiTitle](#hidePoiTitle\(\))()`

    `protected void`

    `[initializeViewModel](#initializeViewModel\(\))()`

    `static [PoisOnRouteAutocompleteFragment](./PoisOnRouteAutocompleteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui")`

    `[newInstance](#newInstance\(\))()`

    `static [PoisOnRouteAutocompleteFragment](./PoisOnRouteAutocompleteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui")`

    `[newInstance](#newInstance\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))([PoisOnRouteOptions](../../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") poisOnRouteOptions)`

    `void`

    `[onActivityCreated](#onActivityCreated\(android.os.Bundle\))(android.os.Bundle savedInstanceState)`

    `android.view.View`

    `[onCreateView](#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))(android.view.LayoutInflater inflater, android.view.ViewGroup container, android.os.Bundle savedInstanceState)`

    `void`

    `[resetCategorySelected](#resetCategorySelected\(\))()`

    `void`

    `[resetPoiCategoriesPoisBuilder](#resetPoiCategoriesPoisBuilder\(\))()`

    `void`

    `[setPoisOnRouteCallback](#setPoisOnRouteCallback\(com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteCallback\))([PoisOnRouteCallback](../../ui/PoisOnRouteCallback.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui") poisOnRouteCallback)`

    `void`

    `[setPoisOnRouteOptions](#setPoisOnRouteOptions\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))([PoisOnRouteOptions](../../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") poisOnRouteOptions)`

    `protected void`

    `[subscribe](#subscribe\(\))()`

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment)

    `bindClickListeners, bindViews, findCategoryById, getBottomSheetHeight, getCategoryId, getCategorySelectedName, getHistoryCount, getSearchQuery, getToolbarHeight, handleRecentsList, hideCategoryListView, hideCategoryView, hideSearchingMessage, isCategoryListViewVisible, isMenuIconVisible, newInstance, onBackButtonPress, onCategorySelected, onClick, onDestroyView, onFocusChange, onHideCategoryList, onQueryChange, onResume, onSaveInstanceState, onScrollChanged, onShowCategoryList, onViewCreated, resetQueryTimer, setCenter, setFocusListener, setOnAdditionalInfoShownListener, setOnLoadedListenerListener, setOnMenuIconClickListener, setOnPlaceSelectedListener, setOnSettingsClickListener, setPlaceOptions, setPoiCategorySelectedListener, setPoisResponseListener, showCategoryListView, showCategoryView, showNoResultsFound, showOfflineMessage, showRequestError, showRequestException, showRequestTimeout, showSearchingMessage, styleView, updateCategoryView, updateClusterList, updateFavoritePlacesView`

    ### Methods inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-androidx.fragment.app.Fragment)

    `dump, equals, getActivity, getAllowEnterTransitionOverlap, getAllowReturnTransitionOverlap, getArguments, getChildFragmentManager, getContext, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getEnterTransition, getExitTransition, getFragmentManager, getHost, getId, getLayoutInflater, getLayoutInflater, getLifecycle, getLoaderManager, getParentFragment, getParentFragmentManager, getReenterTransition, getResources, getRetainInstance, getReturnTransition, getSavedStateRegistry, getSharedElementEnterTransition, getSharedElementReturnTransition, getString, getString, getTag, getTargetFragment, getTargetRequestCode, getText, getUserVisibleHint, getView, getViewLifecycleOwner, getViewLifecycleOwnerLiveData, getViewModelStore, hashCode, hasOptionsMenu, instantiate, instantiate, isAdded, isDetached, isHidden, isInLayout, isMenuVisible, isRemoving, isResumed, isStateSaved, isVisible, onActivityResult, onAttach, onAttach, onAttachFragment, onConfigurationChanged, onContextItemSelected, onCreate, onCreateAnimation, onCreateAnimator, onCreateContextMenu, onCreateOptionsMenu, onDestroy, onDestroyOptionsMenu, onDetach, onGetLayoutInflater, onHiddenChanged, onInflate, onInflate, onLowMemory, onMultiWindowModeChanged, onOptionsItemSelected, onOptionsMenuClosed, onPause, onPictureInPictureModeChanged, onPrepareOptionsMenu, onPrimaryNavigationFragmentChanged, onRequestPermissionsResult, onStart, onStop, onViewStateRestored, postponeEnterTransition, postponeEnterTransition, registerForActivityResult, registerForActivityResult, registerForContextMenu, requestPermissions, requireActivity, requireArguments, requireContext, requireFragmentManager, requireHost, requireParentFragment, requireView, setAllowEnterTransitionOverlap, setAllowReturnTransitionOverlap, setArguments, setEnterSharedElementCallback, setEnterTransition, setExitSharedElementCallback, setExitTransition, setHasOptionsMenu, setInitialSavedState, setMenuVisibility, setReenterTransition, setRetainInstance, setReturnTransition, setSharedElementEnterTransition, setSharedElementReturnTransition, setTargetFragment, setUserVisibleHint, shouldShowRequestPermissionRationale, startActivity, startActivity, startActivityForResult, startActivityForResult, startIntentSenderForResult, startPostponedEnterTransition, toString, unregisterForContextMenu`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#field-detail)

    -   ### TAG [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#TAG)

        public static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") TAG

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui.PoisOnRouteAutocompleteFragment.TAG)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#constructor-detail)

    -   ### PoisOnRouteAutocompleteFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#\<init\>\(\))

        public PoisOnRouteAutocompleteFragment()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-detail)

    -   ### newInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#newInstance\(\))

        public static [PoisOnRouteAutocompleteFragment](./PoisOnRouteAutocompleteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui") newInstance()

    -   ### newInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#newInstance\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))

        public static [PoisOnRouteAutocompleteFragment](./PoisOnRouteAutocompleteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui") newInstance(@Nullable [PoisOnRouteOptions](../../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") poisOnRouteOptions)

    -   ### onCreateView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))

        @Nullable public android.view.View onCreateView(android.view.LayoutInflater inflater, @Nullable android.view.ViewGroup container, @Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onCreateView` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment`

    -   ### setPoisOnRouteOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#setPoisOnRouteOptions\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))

        public void setPoisOnRouteOptions([PoisOnRouteOptions](../../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") poisOnRouteOptions)

    -   ### onActivityCreated [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#onActivityCreated\(android.os.Bundle\))

        public void onActivityCreated(@Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onActivityCreated` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment`

    -   ### initializeViewModel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#initializeViewModel\(\))

        protected void initializeViewModel()

        **Overrides:**

        `initializeViewModel` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment`

    -   ### resetCategorySelected [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#resetCategorySelected\(\))

        public void resetCategorySelected()

        **Overrides:**

        `resetCategorySelected` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment`

    -   ### resetPoiCategoriesPoisBuilder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#resetPoiCategoriesPoisBuilder\(\))

        public void resetPoiCategoriesPoisBuilder()

    -   ### hidePoiTitle [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#hidePoiTitle\(\))

        public void hidePoiTitle()

    -   ### hidePoiListBottomSheet [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#hidePoiListBottomSheet\(\))

        public void hidePoiListBottomSheet()

    -   ### setPoisOnRouteCallback [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#setPoisOnRouteCallback\(com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteCallback\))

        public void setPoisOnRouteCallback([PoisOnRouteCallback](../../ui/PoisOnRouteCallback.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui") poisOnRouteCallback)

    -   ### subscribe [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#subscribe\(\))

        protected void subscribe()

        **Overrides:**

        `subscribe` in class `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment`
