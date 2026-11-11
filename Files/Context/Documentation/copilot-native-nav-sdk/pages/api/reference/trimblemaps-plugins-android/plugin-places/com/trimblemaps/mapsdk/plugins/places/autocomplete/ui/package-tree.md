---
title: "Hierarchy For Package com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/ui/package-tree.html"
fetched_at: "2026-11-04T00:01:45.814Z"
---

# Hierarchy For Package com.trimblemaps.mapsdk.plugins.places.autocomplete.ui

Package Hierarchies:

-   [All Packages](../../../../../../../overview-tree.md)

## Class Hierarchy

-   java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")
    -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryAwareTrimbleMapsLocation](./CategoryAwareTrimbleMapsLocation.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
    -   android.content.Context
        -   android.content.ContextWrapper
            -   android.view.ContextThemeWrapper
                -   android.app.Activity (implements android.content.ComponentCallbacks2, android.view.KeyEvent.Callback, android.view.LayoutInflater.Factory2, android.view.View.OnCreateContextMenuListener, android.view.Window.Callback)
                    -   androidx.core.app.ComponentActivity (implements androidx.core.view.KeyEventDispatcher.Component, androidx.lifecycle.LifecycleOwner)
                        -   androidx.activity.ComponentActivity (implements androidx.activity.result.ActivityResultCaller, androidx.activity.result.ActivityResultRegistryOwner, androidx.activity.contextaware.ContextAware, androidx.activity.FullyDrawnReporterOwner, androidx.lifecycle.HasDefaultViewModelProviderFactory, androidx.lifecycle.LifecycleOwner, androidx.core.view.MenuHost, androidx.activity.OnBackPressedDispatcherOwner, androidx.core.content.OnConfigurationChangedProvider, androidx.core.app.OnMultiWindowModeChangedProvider, androidx.core.app.OnNewIntentProvider, androidx.core.app.OnPictureInPictureModeChangedProvider, androidx.core.content.OnTrimMemoryProvider, androidx.savedstate.SavedStateRegistryOwner, androidx.lifecycle.ViewModelStoreOwner)
                            -   androidx.fragment.app.FragmentActivity (implements androidx.core.app.ActivityCompat.OnRequestPermissionsResultCallback, androidx.core.app.ActivityCompat.RequestPermissionsRequestCodeValidator)
                                -   androidx.appcompat.app.AppCompatActivity (implements androidx.appcompat.app.ActionBarDrawerToggle.DelegateProvider, androidx.appcompat.app.AppCompatCallback, androidx.core.app.TaskStackBuilder.SupportParentable)
                                    -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceAutocompleteActivity](./PlaceAutocompleteActivity.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") (implements com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceSelectionListener](./PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"))
    -   androidx.fragment.app.Fragment (implements androidx.activity.result.ActivityResultCaller, android.content.ComponentCallbacks, androidx.lifecycle.HasDefaultViewModelProviderFactory, androidx.lifecycle.LifecycleOwner, androidx.savedstate.SavedStateRegistryOwner, android.view.View.OnCreateContextMenuListener, androidx.lifecycle.ViewModelStoreOwner)
        -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceAutocompleteFragment](./PlaceAutocompleteFragment.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") (implements com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryView.CategoryListVisibilityListener](./CategoryView.CategoryListVisibilityListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[ResultClickCallback](./ResultClickCallback.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SearchView.BackButtonListener](./SearchView.BackButtonListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SearchView.FocusListener](./SearchView.FocusListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SearchView.QueryListener](./SearchView.QueryListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), android.view.ViewTreeObserver.OnScrollChangedListener)
    -   androidx.recyclerview.widget.RecyclerView.Adapter<VH>
        -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryListAdapter](./CategoryListAdapter.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
        -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SearchResultAdapter](./SearchResultAdapter.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
    -   androidx.recyclerview.widget.RecyclerView.ItemDecoration
        -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[ResultItemDecoration](./ResultItemDecoration.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
    -   android.view.View (implements android.view.accessibility.AccessibilityEventSource, android.graphics.drawable.Drawable.Callback, android.view.KeyEvent.Callback)
        -   android.view.ViewGroup (implements android.view.ViewManager, android.view.ViewParent)
            -   androidx.constraintlayout.widget.ConstraintLayout
                -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryListMapView](./CategoryListMapView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") (implements com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), androidx.lifecycle.LifecycleObserver)
                -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryListView](./CategoryListView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") (implements com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui"), androidx.lifecycle.LifecycleObserver)
                -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceAutocompleteButton](./PlaceAutocompleteButton.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
            -   androidx.coordinatorlayout.widget.CoordinatorLayout (implements androidx.core.view.NestedScrollingParent2, androidx.core.view.NestedScrollingParent3)
                -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PoiListBottomSheet](./PoiListBottomSheet.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
            -   android.widget.LinearLayout
                -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryView](./CategoryView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") (implements androidx.lifecycle.LifecycleObserver, android.view.View.OnClickListener)
                -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[ResultView](./ResultView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
                    -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[ResultCardView](./ResultCardView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
                -   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SearchView](./SearchView.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui") (implements androidx.lifecycle.LifecycleObserver, android.text.TextWatcher, android.view.View.OnClickListener, android.view.View.OnFocusChangeListener)

## Interface Hierarchy

-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[AdditionalInfoShownListener](./AdditionalInfoShownListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryView.CategoryListVisibilityListener](./CategoryView.CategoryListVisibilityListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[CategoryView.CategorySelectedListener](./CategoryView.CategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[MenuIconClickListener](./MenuIconClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceAutocompleteFragment.OnLoadedListener](./PlaceAutocompleteFragment.OnLoadedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceAutocompleteFragment.PoiCategorySelectedListener](./PlaceAutocompleteFragment.PoiCategorySelectedListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PlaceSelectionListener](./PlaceSelectionListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[PoisResponseListener](./PoisResponseListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[ResultClickCallback](./ResultClickCallback.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SearchView.BackButtonListener](./SearchView.BackButtonListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SearchView.FocusListener](./SearchView.FocusListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SearchView.QueryListener](./SearchView.QueryListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
-   com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.[SettingsClickListener](./SettingsClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")
