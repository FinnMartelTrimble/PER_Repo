---
title: "Hierarchy For Package com.trimblemaps.navigation.plugins.poisonroute.ui"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/com/trimblemaps/navigation/plugins/poisonroute/ui/package-tree.html"
fetched_at: "2026-11-04T00:03:21.224Z"
---

# Hierarchy For Package com.trimblemaps.navigation.plugins.poisonroute.ui

Package Hierarchies:

-   [All Packages](../../../../../../overview-tree.md)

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
                                    -   com.trimblemaps.navigation.plugins.poisonroute.ui.[PoisOnRouteActivity](./PoisOnRouteActivity.md "class in com.trimblemaps.navigation.plugins.poisonroute.ui") (implements com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceSelectionListener)
    -   androidx.fragment.app.Fragment (implements androidx.activity.result.ActivityResultCaller, android.content.ComponentCallbacks, androidx.lifecycle.HasDefaultViewModelProviderFactory, androidx.lifecycle.LifecycleOwner, androidx.savedstate.SavedStateRegistryOwner, android.view.View.OnCreateContextMenuListener, androidx.lifecycle.ViewModelStoreOwner)
        -   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment (implements com.trimblemaps.mapsdk.plugins.places.searchflow.ui.DwellTimeListener, com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsListener, com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsPhoneCallListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.PoiCategorySelectedListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PoisResponseListener)
            -   com.trimblemaps.navigation.plugins.poisonroute.ui.[PoisOnRouteFragment](./PoisOnRouteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.ui")

## Interface Hierarchy

-   com.trimblemaps.navigation.plugins.poisonroute.ui.[PoisOnRouteCallback](./PoisOnRouteCallback.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui")
-   com.trimblemaps.navigation.plugins.poisonroute.ui.[PoisResponseListener](./PoisResponseListener.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui")
