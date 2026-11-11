---
title: "Class PoisOnRouteFragment"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/com/trimblemaps/navigation/plugins/poisonroute/ui/PoisOnRouteFragment.html"
fetched_at: "2026-11-04T00:03:24.792Z"
---

Package [com.trimblemaps.navigation.plugins.poisonroute.ui](./package-summary.md)

# Class PoisOnRouteFragment

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.fragment.app.Fragment

com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment

com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteFragment

**All Implemented Interfaces:**

`android.content.ComponentCallbacks`, `android.view.View.OnCreateContextMenuListener`, `androidx.activity.result.ActivityResultCaller`, `androidx.lifecycle.HasDefaultViewModelProviderFactory`, `androidx.lifecycle.LifecycleOwner`, `androidx.lifecycle.ViewModelStoreOwner`, `androidx.savedstate.SavedStateRegistryOwner`, `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.PoiCategorySelectedListener`, `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PoisResponseListener`, `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.DwellTimeListener`, `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsListener`, `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsPhoneCallListener`

* * *

public class PoisOnRouteFragment extends com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-class-summary)

    ## Nested classes/interfaces inherited from class com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-classes-inherited-from-class-com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment)

    `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.OnLoadedListener, com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.StopDetailsData`

    ## Nested classes/interfaces inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#nested-classes-inherited-from-class-androidx.fragment.app.Fragment)

    `androidx.fragment.app.Fragment.InstantiationException, androidx.fragment.app.Fragment.SavedState`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[TAG](#TAG)`

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment)

    `addStopOnClickListener, bottomSheet, bottomSheetShowing, CALLOUT_LAYER_ID, CLUSTER_ICON_ID, CLUSTER_ICON_NUMBER_ID, CLUSTER_LAYER_CIRCLE_ID, CLUSTER_LAYER_ID, featureCollection, featureCollectionDrawable, fragment, imagesMap, internalPlaceDetailsListener, internalPlaceSelectionListener, mapView, onMapClickListener, onMapMoveListener, onMapReadyCallback, onStyleLoadedListener, placeDetailsListener, placeSelectionListener, POIS_SOURCE_ID, poisSource, recenterClickListener, rootView, selectedLocation, selectedLocationPoints, shouldShowBottomSheet, trimbleMap, trimblePlacesPlugin`

    ### Fields inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#fields-inherited-from-class-androidx.fragment.app.Fragment)

    `mPreviousWho`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[PoisOnRouteFragment](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `protected void`

    `[addCustomDataToBubble](#addCustomDataToBubble\(com.trimblemaps.geojson.Feature,com.trimblemaps.mapsdk.annotations.BubbleLayout\))(com.trimblemaps.geojson.Feature feature, com.trimblemaps.mapsdk.annotations.BubbleLayout bubbleLayout)`

    Add additional data (time off route) to the individual POI bubble view

    `protected void`

    `[bindFragment](#bindFragment\(android.os.Bundle\))(android.os.Bundle savedInstanceState)`

    `boolean`

    `[handleBackPressed](#handleBackPressed\(\))()`

    `static [PoisOnRouteFragment](./PoisOnRouteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.ui")`

    `[newInstance](#newInstance\(\))()`

    `static [PoisOnRouteFragment](./PoisOnRouteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.ui")`

    `[newInstance](#newInstance\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))([PoisOnRouteOptions](../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") options)`

    `android.view.View`

    `[onCreateView](#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))(android.view.LayoutInflater inflater, android.view.ViewGroup container, android.os.Bundle savedInstanceState)`

    `protected void`

    `[onStyleLoaded](#onStyleLoaded\(com.trimblemaps.mapsdk.maps.Style\))(com.trimblemaps.mapsdk.maps.Style style)`

    `void`

    `[setPoisOnRouteCallback](#setPoisOnRouteCallback\(com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteCallback\))([PoisOnRouteCallback](./PoisOnRouteCallback.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui") poisOnRouteRequestCallback)`

    `void`

    `[setPoisOnRouteOptions](#setPoisOnRouteOptions\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))([PoisOnRouteOptions](../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") poisOnRouteOptions)`

    `void`

    `[setUpData](#setUpData\(com.trimblemaps.geojson.FeatureCollection,android.graphics.drawable.Drawable\))(com.trimblemaps.geojson.FeatureCollection collection, android.graphics.drawable.Drawable drawable)`

    Sets up all of the sources and layers needed for this example

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment)

    `bindListeners, bindViews, callPhoneNumber, getClusterChildren, getClusterChildren, getMap, handleClickIcon, newInstance, onActivityCreated, onDestroy, onDestroyView, onDwellTimesFetched, onFacilityDetailsFetched, onLowMemory, onPause, onResume, onSaveInstanceState, onStart, onStop, onViewCreated, refreshSource, removeOnBackPressedCallback, removePoiBubbles, setCenter, setOnLoadedListenerListener, setOnPlaceDetailsFetchedListener, setOnPlaceSelectedListener, setOnSettingsClickListener, setOnStyleLoadedListener, setPlaceChosenButtonText, setPlaceOptions, setUpInfoWindowLayer, zoomOutCameraOnCategorySelected`

    ### Methods inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-androidx.fragment.app.Fragment)

    `dump, equals, getActivity, getAllowEnterTransitionOverlap, getAllowReturnTransitionOverlap, getArguments, getChildFragmentManager, getContext, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getEnterTransition, getExitTransition, getFragmentManager, getHost, getId, getLayoutInflater, getLayoutInflater, getLifecycle, getLoaderManager, getParentFragment, getParentFragmentManager, getReenterTransition, getResources, getRetainInstance, getReturnTransition, getSavedStateRegistry, getSharedElementEnterTransition, getSharedElementReturnTransition, getString, getString, getTag, getTargetFragment, getTargetRequestCode, getText, getUserVisibleHint, getView, getViewLifecycleOwner, getViewLifecycleOwnerLiveData, getViewModelStore, hashCode, hasOptionsMenu, instantiate, instantiate, isAdded, isDetached, isHidden, isInLayout, isMenuVisible, isRemoving, isResumed, isStateSaved, isVisible, onActivityResult, onAttach, onAttach, onAttachFragment, onConfigurationChanged, onContextItemSelected, onCreate, onCreateAnimation, onCreateAnimator, onCreateContextMenu, onCreateOptionsMenu, onDestroyOptionsMenu, onDetach, onGetLayoutInflater, onHiddenChanged, onInflate, onInflate, onMultiWindowModeChanged, onOptionsItemSelected, onOptionsMenuClosed, onPictureInPictureModeChanged, onPrepareOptionsMenu, onPrimaryNavigationFragmentChanged, onRequestPermissionsResult, onViewStateRestored, postponeEnterTransition, postponeEnterTransition, registerForActivityResult, registerForActivityResult, registerForContextMenu, requestPermissions, requireActivity, requireArguments, requireContext, requireFragmentManager, requireHost, requireParentFragment, requireView, setAllowEnterTransitionOverlap, setAllowReturnTransitionOverlap, setArguments, setEnterSharedElementCallback, setEnterTransition, setExitSharedElementCallback, setExitTransition, setHasOptionsMenu, setInitialSavedState, setMenuVisibility, setReenterTransition, setRetainInstance, setReturnTransition, setSharedElementEnterTransition, setSharedElementReturnTransition, setTargetFragment, setUserVisibleHint, shouldShowRequestPermissionRationale, startActivity, startActivity, startActivityForResult, startActivityForResult, startIntentSenderForResult, startPostponedEnterTransition, toString, unregisterForContextMenu`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#field-detail)

    -   ### TAG [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#TAG)

        public static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") TAG

        **See Also:**

        -   [Constant Field Values](../../../../../../constant-values.md#com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteFragment.TAG)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#constructor-detail)

    -   ### PoisOnRouteFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#\<init\>\(\))

        public PoisOnRouteFragment()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#method-detail)

    -   ### newInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#newInstance\(\))

        public static [PoisOnRouteFragment](./PoisOnRouteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.ui") newInstance()

    -   ### newInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#newInstance\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))

        public static [PoisOnRouteFragment](./PoisOnRouteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.ui") newInstance(@Nullable [PoisOnRouteOptions](../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") options)

    -   ### onCreateView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))

        @Nullable public android.view.View onCreateView(android.view.LayoutInflater inflater, @Nullable android.view.ViewGroup container, @Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onCreateView` in class `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment`

    -   ### setPoisOnRouteCallback [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#setPoisOnRouteCallback\(com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteCallback\))

        public void setPoisOnRouteCallback([PoisOnRouteCallback](./PoisOnRouteCallback.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui") poisOnRouteRequestCallback)

    -   ### setPoisOnRouteOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#setPoisOnRouteOptions\(com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions\))

        public void setPoisOnRouteOptions([PoisOnRouteOptions](../model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") poisOnRouteOptions)

    -   ### bindFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#bindFragment\(android.os.Bundle\))

        protected void bindFragment(@Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `bindFragment` in class `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment`

    -   ### onStyleLoaded [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#onStyleLoaded\(com.trimblemaps.mapsdk.maps.Style\))

        protected void onStyleLoaded(@NonNull com.trimblemaps.mapsdk.maps.Style style)

        **Overrides:**

        `onStyleLoaded` in class `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment`

    -   ### handleBackPressed [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#handleBackPressed\(\))

        public boolean handleBackPressed()

        **Overrides:**

        `handleBackPressed` in class `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment`

    -   ### setUpData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#setUpData\(com.trimblemaps.geojson.FeatureCollection,android.graphics.drawable.Drawable\))

        public void setUpData(com.trimblemaps.geojson.FeatureCollection collection, android.graphics.drawable.Drawable drawable)

        Sets up all of the sources and layers needed for this example

        **Specified by:**

        `setUpData` in interface `com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PoisResponseListener`

        **Overrides:**

        `setUpData` in class `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment`

        **Parameters:**

        `collection` - the FeatureCollection to set equal to the globally-declared FeatureCollection

    -   ### addCustomDataToBubble [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/link.svg)](#addCustomDataToBubble\(com.trimblemaps.geojson.Feature,com.trimblemaps.mapsdk.annotations.BubbleLayout\))

        protected void addCustomDataToBubble(com.trimblemaps.geojson.Feature feature, com.trimblemaps.mapsdk.annotations.BubbleLayout bubbleLayout)

        Add additional data (time off route) to the individual POI bubble view

        **Overrides:**

        `addCustomDataToBubble` in class `com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment`
