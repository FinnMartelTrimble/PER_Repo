---
title: "Hierarchy For Package com.trimblemaps.mapsdk.plugins.places.picker.ui"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/picker/ui/package-tree.html"
fetched_at: "2026-11-04T00:01:52.816Z"
---

# Hierarchy For Package com.trimblemaps.mapsdk.plugins.places.picker.ui

Package Hierarchies:

-   [All Packages](../../../../../../../overview-tree.md)

## Class Hierarchy

-   java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")
    -   com.trimblemaps.mapsdk.plugins.places.picker.ui.[Amenity](./Amenity.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui")
    -   android.widget.BaseAdapter (implements android.widget.ListAdapter, android.widget.SpinnerAdapter)
        -   com.trimblemaps.mapsdk.plugins.places.picker.ui.[AmenitiesAdapter](./AmenitiesAdapter.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui")
    -   android.content.Context
        -   android.content.ContextWrapper
            -   android.view.ContextThemeWrapper
                -   android.app.Activity (implements android.content.ComponentCallbacks2, android.view.KeyEvent.Callback, android.view.LayoutInflater.Factory2, android.view.View.OnCreateContextMenuListener, android.view.Window.Callback)
                    -   androidx.core.app.ComponentActivity (implements androidx.core.view.KeyEventDispatcher.Component, androidx.lifecycle.LifecycleOwner)
                        -   androidx.activity.ComponentActivity (implements androidx.activity.result.ActivityResultCaller, androidx.activity.result.ActivityResultRegistryOwner, androidx.activity.contextaware.ContextAware, androidx.activity.FullyDrawnReporterOwner, androidx.lifecycle.HasDefaultViewModelProviderFactory, androidx.lifecycle.LifecycleOwner, androidx.core.view.MenuHost, androidx.activity.OnBackPressedDispatcherOwner, androidx.core.content.OnConfigurationChangedProvider, androidx.core.app.OnMultiWindowModeChangedProvider, androidx.core.app.OnNewIntentProvider, androidx.core.app.OnPictureInPictureModeChangedProvider, androidx.core.content.OnTrimMemoryProvider, androidx.savedstate.SavedStateRegistryOwner, androidx.lifecycle.ViewModelStoreOwner)
                            -   androidx.fragment.app.FragmentActivity (implements androidx.core.app.ActivityCompat.OnRequestPermissionsResultCallback, androidx.core.app.ActivityCompat.RequestPermissionsRequestCodeValidator)
                                -   androidx.appcompat.app.AppCompatActivity (implements androidx.appcompat.app.ActionBarDrawerToggle.DelegateProvider, androidx.appcompat.app.AppCompatCallback, androidx.core.app.TaskStackBuilder.SupportParentable)
                                    -   com.trimblemaps.mapsdk.plugins.places.picker.ui.[PlacePickerActivity](./PlacePickerActivity.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui") (implements androidx.lifecycle.Observer<T>, com.trimblemaps.mapsdk.maps.OnMapReadyCallback, com.trimblemaps.android.core.permissions.PermissionsListener, com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraIdleListener, com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener)
    -   android.view.View (implements android.view.accessibility.AccessibilityEventSource, android.graphics.drawable.Drawable.Callback, android.view.KeyEvent.Callback)
        -   android.view.ViewGroup (implements android.view.ViewManager, android.view.ViewParent)
            -   android.widget.AdapterView<T>
                -   android.widget.AbsListView (implements android.widget.Filter.FilterListener, android.text.TextWatcher, android.view.ViewTreeObserver.OnGlobalLayoutListener, android.view.ViewTreeObserver.OnTouchModeChangeListener)
                    -   android.widget.GridView
                        -   com.trimblemaps.mapsdk.plugins.places.picker.ui.[CustomGridView](./CustomGridView.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui")
            -   androidx.coordinatorlayout.widget.CoordinatorLayout (implements androidx.core.view.NestedScrollingParent2, androidx.core.view.NestedScrollingParent3)
                -   com.trimblemaps.mapsdk.plugins.places.picker.ui.[CurrentPlaceSelectionBottomSheet](./CurrentPlaceSelectionBottomSheet.md "class in com.trimblemaps.mapsdk.plugins.places.picker.ui")

## Interface Hierarchy

-   com.trimblemaps.mapsdk.plugins.places.picker.ui.[CurrentPlaceSelectionBottomSheet.OnBackClickListener](./CurrentPlaceSelectionBottomSheet.OnBackClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.picker.ui")
-   com.trimblemaps.mapsdk.plugins.places.picker.ui.[CurrentPlaceSelectionBottomSheet.OnPlaceChosenListener](./CurrentPlaceSelectionBottomSheet.OnPlaceChosenListener.md "interface in com.trimblemaps.mapsdk.plugins.places.picker.ui")
-   com.trimblemaps.mapsdk.plugins.places.picker.ui.[CurrentPlaceSelectionBottomSheet.OnRecenterClickListener](./CurrentPlaceSelectionBottomSheet.OnRecenterClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.picker.ui")
-   com.trimblemaps.mapsdk.plugins.places.picker.ui.[CurrentPlaceSelectionBottomSheet.OnSatelliteBtnClickListener](./CurrentPlaceSelectionBottomSheet.OnSatelliteBtnClickListener.md "interface in com.trimblemaps.mapsdk.plugins.places.picker.ui")
