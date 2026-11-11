---
title: "Hierarchy For Package com.trimblemaps.mapsdk.plugins.places.searchflow.ui"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/searchflow/ui/package-tree.html"
fetched_at: "2026-11-04T00:01:56.604Z"
---

# Hierarchy For Package com.trimblemaps.mapsdk.plugins.places.searchflow.ui

Package Hierarchies:

-   [All Packages](../../../../../../../overview-tree.md)

## Class Hierarchy

-   java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")
    -   android.content.Context
        -   android.content.ContextWrapper
            -   android.view.ContextThemeWrapper
                -   android.app.Activity (implements android.content.ComponentCallbacks2, android.view.KeyEvent.Callback, android.view.LayoutInflater.Factory2, android.view.View.OnCreateContextMenuListener, android.view.Window.Callback)
                    -   androidx.core.app.ComponentActivity (implements androidx.core.view.KeyEventDispatcher.Component, androidx.lifecycle.LifecycleOwner)
                        -   androidx.activity.ComponentActivity (implements androidx.activity.result.ActivityResultCaller, androidx.activity.result.ActivityResultRegistryOwner, androidx.activity.contextaware.ContextAware, androidx.activity.FullyDrawnReporterOwner, androidx.lifecycle.HasDefaultViewModelProviderFactory, androidx.lifecycle.LifecycleOwner, androidx.core.view.MenuHost, androidx.activity.OnBackPressedDispatcherOwner, androidx.core.content.OnConfigurationChangedProvider, androidx.core.app.OnMultiWindowModeChangedProvider, androidx.core.app.OnNewIntentProvider, androidx.core.app.OnPictureInPictureModeChangedProvider, androidx.core.content.OnTrimMemoryProvider, androidx.savedstate.SavedStateRegistryOwner, androidx.lifecycle.ViewModelStoreOwner)
                            -   androidx.fragment.app.FragmentActivity (implements androidx.core.app.ActivityCompat.OnRequestPermissionsResultCallback, androidx.core.app.ActivityCompat.RequestPermissionsRequestCodeValidator)
                                -   androidx.appcompat.app.AppCompatActivity (implements androidx.appcompat.app.ActionBarDrawerToggle.DelegateProvider, androidx.appcompat.app.AppCompatCallback, androidx.core.app.TaskStackBuilder.SupportParentable)
                                    -   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[SearchFlowActivity](./SearchFlowActivity.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") (implements com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceSelectionListener](../../autocomplete/ui/PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"))
    -   androidx.fragment.app.Fragment (implements androidx.activity.result.ActivityResultCaller, android.content.ComponentCallbacks, androidx.lifecycle.HasDefaultViewModelProviderFactory, androidx.lifecycle.LifecycleOwner, androidx.savedstate.SavedStateRegistryOwner, android.view.View.OnCreateContextMenuListener, androidx.lifecycle.ViewModelStoreOwner)
        -   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[SearchFlowFragment](./SearchFlowFragment.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui") (implements com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[DwellTimeListener](./DwellTimeListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui"), com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[FacilityDetailsListener](./FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui"), com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[FacilityDetailsPhoneCallListener](./FacilityDetailsPhoneCallListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui"), com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceAutocompleteFragment.PoiCategorySelectedListener](../../autocomplete/ui/PlaceAutocompleteFragment.PoiCategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PoisResponseListener](../../autocomplete/ui/PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"))
    -   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[SearchFlowFragment.StopDetailsData](./SearchFlowFragment.StopDetailsData.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")

## Interface Hierarchy

-   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[DwellTimeListener](./DwellTimeListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")
-   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[FacilityDetailsListener](./FacilityDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")
-   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[FacilityDetailsPhoneCallListener](./FacilityDetailsPhoneCallListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")
-   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[PlaceDetailsListener](./PlaceDetailsListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")
-   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.[SearchFlowFragment.OnLoadedListener](./SearchFlowFragment.OnLoadedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")
