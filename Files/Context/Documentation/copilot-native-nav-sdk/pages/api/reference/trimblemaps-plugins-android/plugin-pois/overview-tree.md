---
title: "Hierarchy For All Packages"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-pois/overview-tree.html"
fetched_at: "2026-11-03T23:41:19.710Z"
---

# Hierarchy For All Packages

Package Hierarchies:

-   [com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui](./com/trimblemaps/navigation/plugins/poisonroute/autocomplete/ui/package-tree.md),
-   [com.trimblemaps.navigation.plugins.poisonroute.autocomplete.viewmodel](./com/trimblemaps/navigation/plugins/poisonroute/autocomplete/viewmodel/package-tree.md),
-   [com.trimblemaps.navigation.plugins.poisonroute.model](./com/trimblemaps/navigation/plugins/poisonroute/model/package-tree.md),
-   [com.trimblemaps.navigation.plugins.poisonroute.ui](./com/trimblemaps/navigation/plugins/poisonroute/ui/package-tree.md),
-   [com.trimblemaps.navigation.plugins.poisonroute.viewmodel](./com/trimblemaps/navigation/plugins/poisonroute/viewmodel/package-tree.md)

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
                                    -   com.trimblemaps.navigation.plugins.poisonroute.ui.[PoisOnRouteActivity](./com/trimblemaps/navigation/plugins/poisonroute/ui/PoisOnRouteActivity.md "class in com.trimblemaps.navigation.plugins.poisonroute.ui") (implements com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceSelectionListener)
    -   androidx.fragment.app.Fragment (implements androidx.activity.result.ActivityResultCaller, android.content.ComponentCallbacks, androidx.lifecycle.HasDefaultViewModelProviderFactory, androidx.lifecycle.LifecycleOwner, androidx.savedstate.SavedStateRegistryOwner, android.view.View.OnCreateContextMenuListener, androidx.lifecycle.ViewModelStoreOwner)
        -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment (implements com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryView.CategoryListVisibilityListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.CategoryView.CategorySelectedListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.ResultClickCallback, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchView.BackButtonListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchView.FocusListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SearchView.QueryListener, android.view.ViewTreeObserver.OnScrollChangedListener)
            -   com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui.[PoisOnRouteAutocompleteFragment](./com/trimblemaps/navigation/plugins/poisonroute/autocomplete/ui/PoisOnRouteAutocompleteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.autocomplete.ui")
        -   com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment (implements com.trimblemaps.mapsdk.plugins.places.searchflow.ui.DwellTimeListener, com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsListener, com.trimblemaps.mapsdk.plugins.places.searchflow.ui.FacilityDetailsPhoneCallListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceAutocompleteFragment.PoiCategorySelectedListener, com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PoisResponseListener)
            -   com.trimblemaps.navigation.plugins.poisonroute.ui.[PoisOnRouteFragment](./com/trimblemaps/navigation/plugins/poisonroute/ui/PoisOnRouteFragment.md "class in com.trimblemaps.navigation.plugins.poisonroute.ui")
    -   com.trimblemaps.navigation.plugins.poisonroute.model.[PoisOnRouteOptions](./com/trimblemaps/navigation/plugins/poisonroute/model/PoisOnRouteOptions.md "class in com.trimblemaps.navigation.plugins.poisonroute.model") (implements android.os.Parcelable)
    -   com.trimblemaps.navigation.plugins.poisonroute.model.[PoisOnRouteOptions.Builder](./com/trimblemaps/navigation/plugins/poisonroute/model/PoisOnRouteOptions.Builder.md "class in com.trimblemaps.navigation.plugins.poisonroute.model")
    -   androidx.lifecycle.ViewModel
        -   androidx.lifecycle.AndroidViewModel
            -   com.trimblemaps.mapsdk.plugins.places.autocomplete.viewmodel.PlaceAutocompleteViewModel (implements retrofit2.Callback<T>)
                -   com.trimblemaps.navigation.plugins.poisonroute.autocomplete.viewmodel.[PoisOnRouteAutocompleteViewModel](./com/trimblemaps/navigation/plugins/poisonroute/autocomplete/viewmodel/PoisOnRouteAutocompleteViewModel.md "class in com.trimblemaps.navigation.plugins.poisonroute.autocomplete.viewmodel")
            -   com.trimblemaps.navigation.plugins.poisonroute.viewmodel.[PoisOnRouteViewModel](./com/trimblemaps/navigation/plugins/poisonroute/viewmodel/PoisOnRouteViewModel.md "class in com.trimblemaps.navigation.plugins.poisonroute.viewmodel")
    -   androidx.lifecycle.ViewModelProvider.NewInstanceFactory (implements androidx.lifecycle.ViewModelProvider.Factory)
        -   com.trimblemaps.navigation.plugins.poisonroute.autocomplete.viewmodel.[PoisOnRouteAutocompleteViewModel.Factory](./com/trimblemaps/navigation/plugins/poisonroute/autocomplete/viewmodel/PoisOnRouteAutocompleteViewModel.Factory.md "class in com.trimblemaps.navigation.plugins.poisonroute.autocomplete.viewmodel")
        -   com.trimblemaps.navigation.plugins.poisonroute.viewmodel.[PoisOnRouteViewModel.Factory](./com/trimblemaps/navigation/plugins/poisonroute/viewmodel/PoisOnRouteViewModel.Factory.md "class in com.trimblemaps.navigation.plugins.poisonroute.viewmodel")

## Interface Hierarchy

-   com.trimblemaps.navigation.plugins.poisonroute.ui.[PoisOnRouteCallback](./com/trimblemaps/navigation/plugins/poisonroute/ui/PoisOnRouteCallback.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui")
-   com.trimblemaps.navigation.plugins.poisonroute.ui.[PoisResponseListener](./com/trimblemaps/navigation/plugins/poisonroute/ui/PoisResponseListener.md "interface in com.trimblemaps.navigation.plugins.poisonroute.ui")
