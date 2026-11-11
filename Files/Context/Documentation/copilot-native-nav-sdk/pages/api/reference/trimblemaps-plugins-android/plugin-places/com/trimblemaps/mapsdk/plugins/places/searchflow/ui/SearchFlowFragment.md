---
title: "Class SearchFlowFragment"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/searchflow/ui/SearchFlowFragment.html"
fetched_at: "2026-11-04T00:02:16.738Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.searchflow.ui](./package-summary.md)

# Class SearchFlowFragment

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.fragment.app.Fragment

com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment

**All Implemented Interfaces:**

`android.content.ComponentCallbacks`, `android.view.View.OnCreateContextMenuListener`, `androidx.activity.result.ActivityResultCaller`, `androidx.lifecycle.HasDefaultViewModelProviderFactory`, `androidx.lifecycle.LifecycleOwner`, `androidx.lifecycle.ViewModelStoreOwner`, `androidx.savedstate.SavedStateRegistryOwner`, `[PlaceAutocompleteFragment.PoiCategorySelectedListener](../../autocomplete/ui/PlaceAutocompleteFragment.PoiCategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`, `[PoisResponseListener](../../autocomplete/ui/PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`, `[DwellTimeListener](./DwellTimeListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`, `[FacilityDetailsListener](./FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`, `[FacilityDetailsPhoneCallListener](./FacilityDetailsPhoneCallListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

* * *

public class SearchFlowFragment extends androidx.fragment.app.Fragment implements [PoisResponseListener](../../autocomplete/ui/PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), [FacilityDetailsListener](./FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui"), [FacilityDetailsPhoneCallListener](./FacilityDetailsPhoneCallListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui"), [DwellTimeListener](./DwellTimeListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui"), [PlaceAutocompleteFragment.PoiCategorySelectedListener](../../autocomplete/ui/PlaceAutocompleteFragment.PoiCategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static interface`

    `[SearchFlowFragment.OnLoadedListener](./SearchFlowFragment.OnLoadedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

    `protected static class`

    `[SearchFlowFragment.StopDetailsData](./SearchFlowFragment.StopDetailsData.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

    ## Nested classes/interfaces inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-androidx.fragment.app.Fragment)

    `androidx.fragment.app.Fragment.InstantiationException, androidx.fragment.app.Fragment.SavedState`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `protected [CurrentPlaceSelectionBottomSheet.OnPlaceChosenListener](../../picker/ui/CurrentPlaceSelectionBottomSheet.OnPlaceChosenListener.md "interface in com.trimblemaps.mapsdk.plugins.places.picker.ui")`

    `[addStopOnClickListener](#addStopOnClickListener)`

    `protected [CurrentPlaceSelectionBottomSheet](../../picker/ui/CurrentPlaceSelectionBottomSheet.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui")`

    `[bottomSheet](#bottomSheet)`

    `protected boolean`

    `[bottomSheetShowing](#bottomSheetShowing)`

    `protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[CALLOUT_LAYER_ID](#CALLOUT_LAYER_ID)`

    Setup a layer with Android SDK call-outs

    `protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[CLUSTER_ICON_ID](#CLUSTER_ICON_ID)`

    `protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[CLUSTER_ICON_NUMBER_ID](#CLUSTER_ICON_NUMBER_ID)`

    `protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[CLUSTER_LAYER_CIRCLE_ID](#CLUSTER_LAYER_CIRCLE_ID)`

    `protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[CLUSTER_LAYER_ID](#CLUSTER_LAYER_ID)`

    `protected com.trimblemaps.geojson.FeatureCollection`

    `[featureCollection](#featureCollection)`

    `protected android.graphics.drawable.Drawable`

    `[featureCollectionDrawable](#featureCollectionDrawable)`

    `protected [PlaceAutocompleteFragment](../../autocomplete/ui/PlaceAutocompleteFragment.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[fragment](#fragment)`

    `protected [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap>`

    `[imagesMap](#imagesMap)`

    `protected [PlaceDetailsListener](./PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

    `[internalPlaceDetailsListener](#internalPlaceDetailsListener)`

    `protected [PlaceSelectionListener](../../autocomplete/ui/PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[internalPlaceSelectionListener](#internalPlaceSelectionListener)`

    `protected com.trimblemaps.mapsdk.maps.MapView`

    `[mapView](#mapView)`

    `protected com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMapClickListener`

    `[onMapClickListener](#onMapClickListener)`

    `protected com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMoveListener`

    `[onMapMoveListener](#onMapMoveListener)`

    `protected com.trimblemaps.mapsdk.maps.OnMapReadyCallback`

    `[onMapReadyCallback](#onMapReadyCallback)`

    `protected com.trimblemaps.mapsdk.maps.Style.OnStyleLoaded`

    `[onStyleLoadedListener](#onStyleLoadedListener)`

    `protected [PlaceDetailsListener](./PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

    `[placeDetailsListener](#placeDetailsListener)`

    `protected [PlaceSelectionListener](../../autocomplete/ui/PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    `[placeSelectionListener](#placeSelectionListener)`

    `static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[POIS_SOURCE_ID](#POIS_SOURCE_ID)`

    `protected com.trimblemaps.mapsdk.style.sources.GeoJsonSource`

    `[poisSource](#poisSource)`

    `protected [CurrentPlaceSelectionBottomSheet.OnRecenterClickListener](../../picker/ui/CurrentPlaceSelectionBottomSheet.OnRecenterClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.picker.ui")`

    `[recenterClickListener](#recenterClickListener)`

    `protected android.view.View`

    `[rootView](#rootView)`

    `protected com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation`

    `[selectedLocation](#selectedLocation)`

    `protected [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point>`

    `[selectedLocationPoints](#selectedLocationPoints)`

    `protected boolean`

    `[shouldShowBottomSheet](#shouldShowBottomSheet)`

    `static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[TAG](#TAG)`

    `protected com.trimblemaps.mapsdk.maps.TrimbleMapsMap`

    `[trimbleMap](#trimbleMap)`

    `protected [TrimblePlacesPlugin](../TrimblePlacesPlugin.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow")`

    `[trimblePlacesPlugin](#trimblePlacesPlugin)`

    ### Fields inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-androidx.fragment.app.Fragment)

    `mPreviousWho`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[SearchFlowFragment](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `protected void`

    `[addCustomDataToBubble](#addCustomDataToBubble\(com.trimblemaps.geojson.Feature,com.trimblemaps.mapsdk.annotations.BubbleLayout\))(com.trimblemaps.geojson.Feature feature, com.trimblemaps.mapsdk.annotations.BubbleLayout bubbleLayout)`

    `protected void`

    `[bindFragment](#bindFragment\(android.os.Bundle\))(android.os.Bundle savedInstanceState)`

    `protected void`

    `[bindListeners](#bindListeners\(\))()`

    `protected void`

    `[bindViews](#bindViews\(\))()`

    `void`

    `[callPhoneNumber](#callPhoneNumber\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") phoneNumber)`

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature>`

    `[getClusterChildren](#getClusterChildren\(com.trimblemaps.geojson.Feature\))(com.trimblemaps.geojson.Feature feature)`

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature>`

    `[getClusterChildren](#getClusterChildren\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> features)`

    `com.trimblemaps.mapsdk.maps.TrimbleMapsMap`

    `[getMap](#getMap\(\))()`

    `boolean`

    `[handleBackPressed](#handleBackPressed\(\))()`

    `protected boolean`

    `[handleClickIcon](#handleClickIcon\(android.graphics.PointF\))(android.graphics.PointF screenPoint)`

    `static [SearchFlowFragment](./SearchFlowFragment.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

    `[newInstance](#newInstance\(\))()`

    `static [SearchFlowFragment](./SearchFlowFragment.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

    `[newInstance](#newInstance\(com.trimblemaps.mapsdk.plugins.places.searchflow.model.SearchFlowOptions\))([SearchFlowOptions](../model/SearchFlowOptions.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") options)`

    `void`

    `[onActivityCreated](#onActivityCreated\(android.os.Bundle\))(android.os.Bundle savedInstanceState)`

    `android.view.View`

    `[onCreateView](#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))(android.view.LayoutInflater inflater, android.view.ViewGroup container, android.os.Bundle savedInstanceState)`

    `void`

    `[onDestroy](#onDestroy\(\))()`

    `void`

    `[onDestroyView](#onDestroyView\(\))()`

    `void`

    `[onDwellTimesFetched](#onDwellTimesFetched\(com.trimblemaps.api.dwelltime.v1.models.DwellTimeResponse\))(com.trimblemaps.api.dwelltime.v1.models.DwellTimeResponse dwellTimes)`

    `void`

    `[onFacilityDetailsFetched](#onFacilityDetailsFetched\(com.trimblemaps.mapsdk.plugins.places.searchflow.model.FacilityDetails\))([FacilityDetails](../model/FacilityDetails.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") facilityDetails)`

    `void`

    `[onLowMemory](#onLowMemory\(\))()`

    `void`

    `[onPause](#onPause\(\))()`

    `void`

    `[onResume](#onResume\(\))()`

    `void`

    `[onSaveInstanceState](#onSaveInstanceState\(android.os.Bundle\))(android.os.Bundle outState)`

    `void`

    `[onStart](#onStart\(\))()`

    `void`

    `[onStop](#onStop\(\))()`

    `protected void`

    `[onStyleLoaded](#onStyleLoaded\(com.trimblemaps.mapsdk.maps.Style\))(com.trimblemaps.mapsdk.maps.Style style)`

    `void`

    `[onViewCreated](#onViewCreated\(android.view.View,android.os.Bundle\))(android.view.View view, android.os.Bundle savedInstanceState)`

    `protected void`

    `[refreshSource](#refreshSource\(\))()`

    Updates the display of data on the map after the FeatureCollection has been modified

    `void`

    `[removeOnBackPressedCallback](#removeOnBackPressedCallback\(\))()`

    `void`

    `[removePoiBubbles](#removePoiBubbles\(\))()`

    `void`

    `[setCenter](#setCenter\(com.trimblemaps.geojson.Point\))(com.trimblemaps.geojson.Point center)`

    `void`

    `[setOnLoadedListenerListener](#setOnLoadedListenerListener\(com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.OnLoadedListener\))([SearchFlowFragment.OnLoadedListener](./SearchFlowFragment.OnLoadedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") listener)`

    `void`

    `[setOnPlaceDetailsFetchedListener](#setOnPlaceDetailsFetchedListener\(com.trimblemaps.mapsdk.plugins.places.searchflow.ui.PlaceDetailsListener\))([PlaceDetailsListener](./PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") listener)`

    `void`

    `[setOnPlaceSelectedListener](#setOnPlaceSelectedListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceSelectionListener\))([PlaceSelectionListener](../../autocomplete/ui/PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setOnSettingsClickListener](#setOnSettingsClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SettingsClickListener\))([SettingsClickListener](../../autocomplete/ui/SettingsClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)`

    `void`

    `[setOnStyleLoadedListener](#setOnStyleLoadedListener\(com.trimblemaps.mapsdk.maps.Style.OnStyleLoaded\))(com.trimblemaps.mapsdk.maps.Style.OnStyleLoaded listener)`

    `void`

    `[setPlaceChosenButtonText](#setPlaceChosenButtonText\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") placeChosenButtonText)`

    Override the default text on the "choose place" button in the bottom sheet

    `void`

    `[setPlaceOptions](#setPlaceOptions\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))([PlaceOptions](../../autocomplete/model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)`

    `void`

    `[setUpData](#setUpData\(com.trimblemaps.geojson.FeatureCollection,android.graphics.drawable.Drawable\))(com.trimblemaps.geojson.FeatureCollection collection, android.graphics.drawable.Drawable drawable)`

    Sets up all of the sources and layers needed for this example

    `protected void`

    `[setUpInfoWindowLayer](#setUpInfoWindowLayer\(com.trimblemaps.mapsdk.maps.Style\))(com.trimblemaps.mapsdk.maps.Style loadedStyle)`

    `void`

    `[zoomOutCameraOnCategorySelected](#zoomOutCameraOnCategorySelected\(\))()`

    ### Methods inherited from class androidx.fragment.app.Fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.fragment.app.Fragment)

    `dump, equals, getActivity, getAllowEnterTransitionOverlap, getAllowReturnTransitionOverlap, getArguments, getChildFragmentManager, getContext, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getEnterTransition, getExitTransition, getFragmentManager, getHost, getId, getLayoutInflater, getLayoutInflater, getLifecycle, getLoaderManager, getParentFragment, getParentFragmentManager, getReenterTransition, getResources, getRetainInstance, getReturnTransition, getSavedStateRegistry, getSharedElementEnterTransition, getSharedElementReturnTransition, getString, getString, getTag, getTargetFragment, getTargetRequestCode, getText, getUserVisibleHint, getView, getViewLifecycleOwner, getViewLifecycleOwnerLiveData, getViewModelStore, hashCode, hasOptionsMenu, instantiate, instantiate, isAdded, isDetached, isHidden, isInLayout, isMenuVisible, isRemoving, isResumed, isStateSaved, isVisible, onActivityResult, onAttach, onAttach, onAttachFragment, onConfigurationChanged, onContextItemSelected, onCreate, onCreateAnimation, onCreateAnimator, onCreateContextMenu, onCreateOptionsMenu, onDestroyOptionsMenu, onDetach, onGetLayoutInflater, onHiddenChanged, onInflate, onInflate, onMultiWindowModeChanged, onOptionsItemSelected, onOptionsMenuClosed, onPictureInPictureModeChanged, onPrepareOptionsMenu, onPrimaryNavigationFragmentChanged, onRequestPermissionsResult, onViewStateRestored, postponeEnterTransition, postponeEnterTransition, registerForActivityResult, registerForActivityResult, registerForContextMenu, requestPermissions, requireActivity, requireArguments, requireContext, requireFragmentManager, requireHost, requireParentFragment, requireView, setAllowEnterTransitionOverlap, setAllowReturnTransitionOverlap, setArguments, setEnterSharedElementCallback, setEnterTransition, setExitSharedElementCallback, setExitTransition, setHasOptionsMenu, setInitialSavedState, setMenuVisibility, setReenterTransition, setRetainInstance, setReturnTransition, setSharedElementEnterTransition, setSharedElementReturnTransition, setTargetFragment, setUserVisibleHint, shouldShowRequestPermissionRationale, startActivity, startActivity, startActivityForResult, startActivityForResult, startIntentSenderForResult, startPostponedEnterTransition, toString, unregisterForContextMenu`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-detail)

    -   ### TAG [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#TAG)

        public static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") TAG

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.TAG)

    -   ### POIS\_SOURCE\_ID [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#POIS_SOURCE_ID)

        public static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") POIS\_SOURCE\_ID

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.POIS_SOURCE_ID)

    -   ### placeSelectionListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#placeSelectionListener)

        protected [PlaceSelectionListener](../../autocomplete/ui/PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") placeSelectionListener

    -   ### placeDetailsListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#placeDetailsListener)

        protected [PlaceDetailsListener](./PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") placeDetailsListener

    -   ### onStyleLoadedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onStyleLoadedListener)

        protected com.trimblemaps.mapsdk.maps.Style.OnStyleLoaded onStyleLoadedListener

    -   ### rootView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#rootView)

        protected android.view.View rootView

    -   ### mapView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#mapView)

        protected com.trimblemaps.mapsdk.maps.MapView mapView

    -   ### fragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fragment)

        protected [PlaceAutocompleteFragment](../../autocomplete/ui/PlaceAutocompleteFragment.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") fragment

    -   ### bottomSheet [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#bottomSheet)

        protected [CurrentPlaceSelectionBottomSheet](../../picker/ui/CurrentPlaceSelectionBottomSheet.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui") bottomSheet

    -   ### trimbleMap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#trimbleMap)

        protected com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMap

    -   ### selectedLocation [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#selectedLocation)

        protected com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation selectedLocation

    -   ### selectedLocationPoints [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#selectedLocationPoints)

        protected [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point> selectedLocationPoints

    -   ### trimblePlacesPlugin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#trimblePlacesPlugin)

        protected [TrimblePlacesPlugin](../TrimblePlacesPlugin.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow") trimblePlacesPlugin

    -   ### poisSource [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#poisSource)

        protected com.trimblemaps.mapsdk.style.sources.GeoJsonSource poisSource

    -   ### bottomSheetShowing [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#bottomSheetShowing)

        protected boolean bottomSheetShowing

    -   ### shouldShowBottomSheet [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#shouldShowBottomSheet)

        protected boolean shouldShowBottomSheet

    -   ### onMapReadyCallback [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onMapReadyCallback)

        protected com.trimblemaps.mapsdk.maps.OnMapReadyCallback onMapReadyCallback

    -   ### onMapMoveListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onMapMoveListener)

        protected com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMoveListener onMapMoveListener

    -   ### internalPlaceSelectionListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#internalPlaceSelectionListener)

        protected [PlaceSelectionListener](../../autocomplete/ui/PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") internalPlaceSelectionListener

    -   ### internalPlaceDetailsListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#internalPlaceDetailsListener)

        protected [PlaceDetailsListener](./PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") internalPlaceDetailsListener

    -   ### addStopOnClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#addStopOnClickListener)

        protected [CurrentPlaceSelectionBottomSheet.OnPlaceChosenListener](../../picker/ui/CurrentPlaceSelectionBottomSheet.OnPlaceChosenListener.md "interface in com.trimblemaps.mapsdk.plugins.places.picker.ui") addStopOnClickListener

    -   ### recenterClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#recenterClickListener)

        protected [CurrentPlaceSelectionBottomSheet.OnRecenterClickListener](../../picker/ui/CurrentPlaceSelectionBottomSheet.OnRecenterClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.picker.ui") recenterClickListener

    -   ### featureCollection [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#featureCollection)

        protected com.trimblemaps.geojson.FeatureCollection featureCollection

    -   ### featureCollectionDrawable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#featureCollectionDrawable)

        protected android.graphics.drawable.Drawable featureCollectionDrawable

    -   ### onMapClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onMapClickListener)

        protected com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnMapClickListener onMapClickListener

    -   ### imagesMap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#imagesMap)

        protected [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> imagesMap

    -   ### CALLOUT\_LAYER\_ID [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#CALLOUT_LAYER_ID)

        protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") CALLOUT\_LAYER\_ID

        Setup a layer with Android SDK call-outs

        name of the feature is used as key for the iconImage

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.CALLOUT_LAYER_ID)

    -   ### CLUSTER\_LAYER\_ID [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#CLUSTER_LAYER_ID)

        protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") CLUSTER\_LAYER\_ID

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.CLUSTER_LAYER_ID)

    -   ### CLUSTER\_LAYER\_CIRCLE\_ID [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#CLUSTER_LAYER_CIRCLE_ID)

        protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") CLUSTER\_LAYER\_CIRCLE\_ID

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.CLUSTER_LAYER_CIRCLE_ID)

    -   ### CLUSTER\_ICON\_ID [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#CLUSTER_ICON_ID)

        protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") CLUSTER\_ICON\_ID

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.CLUSTER_ICON_ID)

    -   ### CLUSTER\_ICON\_NUMBER\_ID [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#CLUSTER_ICON_NUMBER_ID)

        protected static final [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") CLUSTER\_ICON\_NUMBER\_ID

        **See Also:**

        -   [Constant Field Values](../../../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.CLUSTER_ICON_NUMBER_ID)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### SearchFlowFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public SearchFlowFragment()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### newInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#newInstance\(\))

        public static [SearchFlowFragment](./SearchFlowFragment.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") newInstance()

    -   ### newInstance [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#newInstance\(com.trimblemaps.mapsdk.plugins.places.searchflow.model.SearchFlowOptions\))

        public static [SearchFlowFragment](./SearchFlowFragment.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") newInstance(@Nullable [SearchFlowOptions](../model/SearchFlowOptions.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") options)

    -   ### onCreateView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))

        @Nullable public android.view.View onCreateView(android.view.LayoutInflater inflater, @Nullable android.view.ViewGroup container, @Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onCreateView` in class `androidx.fragment.app.Fragment`

    -   ### onViewCreated [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onViewCreated\(android.view.View,android.os.Bundle\))

        public void onViewCreated(android.view.View view, @Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onViewCreated` in class `androidx.fragment.app.Fragment`

    -   ### onActivityCreated [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onActivityCreated\(android.os.Bundle\))

        public void onActivityCreated(@Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onActivityCreated` in class `androidx.fragment.app.Fragment`

    -   ### onDestroyView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onDestroyView\(\))

        public void onDestroyView()

        **Overrides:**

        `onDestroyView` in class `androidx.fragment.app.Fragment`

    -   ### onStart [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onStart\(\))

        public void onStart()

        **Overrides:**

        `onStart` in class `androidx.fragment.app.Fragment`

    -   ### onPause [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onPause\(\))

        public void onPause()

        **Overrides:**

        `onPause` in class `androidx.fragment.app.Fragment`

    -   ### onResume [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onResume\(\))

        public void onResume()

        **Overrides:**

        `onResume` in class `androidx.fragment.app.Fragment`

    -   ### onStop [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onStop\(\))

        public void onStop()

        **Overrides:**

        `onStop` in class `androidx.fragment.app.Fragment`

    -   ### onDestroy [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onDestroy\(\))

        public void onDestroy()

        **Overrides:**

        `onDestroy` in class `androidx.fragment.app.Fragment`

    -   ### onSaveInstanceState [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onSaveInstanceState\(android.os.Bundle\))

        public void onSaveInstanceState(@NonNull android.os.Bundle outState)

        **Overrides:**

        `onSaveInstanceState` in class `androidx.fragment.app.Fragment`

    -   ### onLowMemory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onLowMemory\(\))

        public void onLowMemory()

        **Specified by:**

        `onLowMemory` in interface `android.content.ComponentCallbacks`

        **Overrides:**

        `onLowMemory` in class `androidx.fragment.app.Fragment`

    -   ### setOnSettingsClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnSettingsClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SettingsClickListener\))

        public void setOnSettingsClickListener([SettingsClickListener](../../autocomplete/ui/SettingsClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### setOnPlaceSelectedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnPlaceSelectedListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceSelectionListener\))

        public void setOnPlaceSelectedListener([PlaceSelectionListener](../../autocomplete/ui/PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") listener)

    -   ### setOnPlaceDetailsFetchedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnPlaceDetailsFetchedListener\(com.trimblemaps.mapsdk.plugins.places.searchflow.ui.PlaceDetailsListener\))

        public void setOnPlaceDetailsFetchedListener([PlaceDetailsListener](./PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") listener)

    -   ### setOnStyleLoadedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnStyleLoadedListener\(com.trimblemaps.mapsdk.maps.Style.OnStyleLoaded\))

        public void setOnStyleLoadedListener(com.trimblemaps.mapsdk.maps.Style.OnStyleLoaded listener)

    -   ### setOnLoadedListenerListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setOnLoadedListenerListener\(com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment.OnLoadedListener\))

        public void setOnLoadedListenerListener([SearchFlowFragment.OnLoadedListener](./SearchFlowFragment.OnLoadedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") listener)

    -   ### setPlaceChosenButtonText [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setPlaceChosenButtonText\(java.lang.String\))

        public void setPlaceChosenButtonText([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") placeChosenButtonText)

        Override the default text on the "choose place" button in the bottom sheet

        **Parameters:**

        `placeChosenButtonText` -

    -   ### setPlaceOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setPlaceOptions\(com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions\))

        public void setPlaceOptions([PlaceOptions](../../autocomplete/model/PlaceOptions.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.model") placeOptions)

    -   ### setCenter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setCenter\(com.trimblemaps.geojson.Point\))

        public void setCenter(com.trimblemaps.geojson.Point center)

    -   ### getMap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getMap\(\))

        public com.trimblemaps.mapsdk.maps.TrimbleMapsMap getMap()

    -   ### bindListeners [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#bindListeners\(\))

        protected void bindListeners()

    -   ### bindViews [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#bindViews\(\))

        protected void bindViews()

    -   ### bindFragment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#bindFragment\(android.os.Bundle\))

        protected void bindFragment(@Nullable android.os.Bundle savedInstanceState)

    -   ### zoomOutCameraOnCategorySelected [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#zoomOutCameraOnCategorySelected\(\))

        public void zoomOutCameraOnCategorySelected()

        **Specified by:**

        `[zoomOutCameraOnCategorySelected](../../autocomplete/ui/PlaceAutocompleteFragment.PoiCategorySelectedListener.md#zoomOutCameraOnCategorySelected\(\))` in interface `[PlaceAutocompleteFragment.PoiCategorySelectedListener](../../autocomplete/ui/PlaceAutocompleteFragment.PoiCategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### onStyleLoaded [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onStyleLoaded\(com.trimblemaps.mapsdk.maps.Style\))

        protected void onStyleLoaded(@NonNull com.trimblemaps.mapsdk.maps.Style style)

    -   ### handleBackPressed [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#handleBackPressed\(\))

        public boolean handleBackPressed()

    -   ### removeOnBackPressedCallback [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#removeOnBackPressedCallback\(\))

        public void removeOnBackPressedCallback()

    -   ### setUpData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setUpData\(com.trimblemaps.geojson.FeatureCollection,android.graphics.drawable.Drawable\))

        public void setUpData(com.trimblemaps.geojson.FeatureCollection collection, android.graphics.drawable.Drawable drawable)

        Sets up all of the sources and layers needed for this example

        **Specified by:**

        `[setUpData](../../autocomplete/ui/PoisResponseListener.md#setUpData\(com.trimblemaps.geojson.FeatureCollection,android.graphics.drawable.Drawable\))` in interface `[PoisResponseListener](../../autocomplete/ui/PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

        **Parameters:**

        `collection` - the FeatureCollection to set equal to the globally-declared FeatureCollection

    -   ### removePoiBubbles [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#removePoiBubbles\(\))

        public void removePoiBubbles()

        **Specified by:**

        `[removePoiBubbles](../../autocomplete/ui/PoisResponseListener.md#removePoiBubbles\(\))` in interface `[PoisResponseListener](../../autocomplete/ui/PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`

    -   ### handleClickIcon [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#handleClickIcon\(android.graphics.PointF\))

        protected boolean handleClickIcon(android.graphics.PointF screenPoint)

    -   ### getClusterChildren [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getClusterChildren\(com.trimblemaps.geojson.Feature\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> getClusterChildren(com.trimblemaps.geojson.Feature feature)

    -   ### getClusterChildren [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getClusterChildren\(java.util.List\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> getClusterChildren([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Feature> features)

    -   ### addCustomDataToBubble [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#addCustomDataToBubble\(com.trimblemaps.geojson.Feature,com.trimblemaps.mapsdk.annotations.BubbleLayout\))

        protected void addCustomDataToBubble(com.trimblemaps.geojson.Feature feature, com.trimblemaps.mapsdk.annotations.BubbleLayout bubbleLayout)

    -   ### refreshSource [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#refreshSource\(\))

        protected void refreshSource()

        Updates the display of data on the map after the FeatureCollection has been modified

    -   ### setUpInfoWindowLayer [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#setUpInfoWindowLayer\(com.trimblemaps.mapsdk.maps.Style\))

        protected void setUpInfoWindowLayer(@NonNull com.trimblemaps.mapsdk.maps.Style loadedStyle)

    -   ### onFacilityDetailsFetched [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onFacilityDetailsFetched\(com.trimblemaps.mapsdk.plugins.places.searchflow.model.FacilityDetails\))

        public void onFacilityDetailsFetched([FacilityDetails](../model/FacilityDetails.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.model") facilityDetails)

        **Specified by:**

        `[onFacilityDetailsFetched](./FacilityDetailsListener.md#onFacilityDetailsFetched\(com.trimblemaps.mapsdk.plugins.places.searchflow.model.FacilityDetails\))` in interface `[FacilityDetailsListener](./FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

    -   ### callPhoneNumber [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#callPhoneNumber\(java.lang.String\))

        public void callPhoneNumber([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") phoneNumber)

        **Specified by:**

        `[callPhoneNumber](./FacilityDetailsPhoneCallListener.md#callPhoneNumber\(java.lang.String\))` in interface `[FacilityDetailsPhoneCallListener](./FacilityDetailsPhoneCallListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

    -   ### onDwellTimesFetched [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onDwellTimesFetched\(com.trimblemaps.api.dwelltime.v1.models.DwellTimeResponse\))

        public void onDwellTimesFetched(com.trimblemaps.api.dwelltime.v1.models.DwellTimeResponse dwellTimes)

        **Specified by:**

        `[onDwellTimesFetched](./DwellTimeListener.md#onDwellTimesFetched\(com.trimblemaps.api.dwelltime.v1.models.DwellTimeResponse\))` in interface `[DwellTimeListener](./DwellTimeListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`
