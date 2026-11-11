---
title: "Class SupportMapFragment"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/SupportMapFragment.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:07.499Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class SupportMapFragment

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

androidx.fragment.app.Fragment

com.trimblemaps.mapsdk.maps.SupportMapFragment

-   **All Implemented Interfaces:** `android.content.ComponentCallbacks`, `android.view.View.OnCreateContextMenuListener`, `androidx.activity.result.ActivityResultCaller`, `androidx.lifecycle.HasDefaultViewModelProviderFactory`, `androidx.lifecycle.LifecycleOwner`, `androidx.lifecycle.ViewModelStoreOwner`, `androidx.savedstate.SavedStateRegistryOwner`, `[OnMapReadyCallback](../OnMapReadyCallback/index.md)`

* * *

public class SupportMapFragment extends androidx.fragment.app.Fragment implements [OnMapReadyCallback](../OnMapReadyCallback/index.md)

Support Fragment wrapper around a map view.

A Map component in an app. This fragment is the simplest way to place a map in an application. It's a wrapper around a view of a map to automatically handle the necessary life cycle needs. Being a fragment, this component can be added to an activity's layout or can dynamically be added using a FragmentManager.

To get a reference to the MapView, use [`getMapAsync(OnMapReadyCallback)`](./index.md#getMapAsync\(com.trimblemaps.mapsdk.maps.OnMapReadyCallback\))}

-   **See Also:**
    -   [`getMapAsync(OnMapReadyCallback)`](./index.md#getMapAsync\(com.trimblemaps.mapsdk.maps.OnMapReadyCallback\))

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from class androidx.fragment.app.Fragment

    `androidx.fragment.app.Fragment.InstantiationException, androidx.fragment.app.Fragment.SavedState`

-   ## Field Summary

    ### Fields inherited from class androidx.fragment.app.Fragment

    `mPreviousWho`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[SupportMapFragment](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[getMapAsync](./index.md#getMapAsync\(com.trimblemaps.mapsdk.maps.OnMapReadyCallback\))([OnMapReadyCallback](../OnMapReadyCallback/index.md) onMapReadyCallback)` |
    Sets a callback object which will be triggered when the TrimbleMapsMap instance is ready to be used.

     |
    | `static [SupportMapFragment](./index.md)` | `[newInstance](./index.md#newInstance\(\))()` |

    Creates a default MapFragment instance

     |
    | `static [SupportMapFragment](./index.md)` | `[newInstance](./index.md#newInstance\(com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions\))([TrimbleMapsMapOptions](../TrimbleMapsMapOptions/index.md) trimbleMapsMapOptions)` |

    Creates a MapFragment instance

     |
    | `void` | `[onAttach](./index.md#onAttach\(android.content.Context\))(android.content.Context context)` |

    Called when the context attaches to this fragment.

     |
    | `android.view.View` | `[onCreateView](./index.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))(android.view.LayoutInflater inflater, android.view.ViewGroup container, android.os.Bundle savedInstanceState)` |

    Creates the fragment view hierarchy.

     |
    | `void` | `[onDestroy](./index.md#onDestroy\(\))()` |

    Called when the fragment is destroyed.

     |
    | `void` | `[onDestroyView](./index.md#onDestroyView\(\))()` |

    Called when the fragment is view hierarchy is being destroyed.

     |
    | `void` | `[onInflate](./index.md#onInflate\(android.content.Context,android.util.AttributeSet,android.os.Bundle\))(android.content.Context context, android.util.AttributeSet attrs, android.os.Bundle savedInstanceState)` |

    Called when this fragment is inflated, parses XML tag attributes.

     |
    | `void` | `[onLowMemory](./index.md#onLowMemory\(\))()` |

    Called when the fragment receives onLowMemory call from the hosting Activity.

     |
    | `void` | `[onMapReady](./index.md#onMapReady\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))([TrimbleMapsMap](../TrimbleMapsMap/index.md) trimbleMapsMap)` |

    Called when the map is ready to be used.

     |
    | `void` | `[onPause](./index.md#onPause\(\))()` |

    Called when the fragment is pausing.

     |
    | `void` | `[onResume](./index.md#onResume\(\))()` |

    Called when the fragment is ready to be interacted with.

     |
    | `void` | `[onSaveInstanceState](./index.md#onSaveInstanceState\(android.os.Bundle\))(android.os.Bundle outState)` |

    Called when the fragment state needs to be saved.

     |
    | `void` | `[onStart](./index.md#onStart\(\))()` |

    Called when the fragment is visible for the users.

     |
    | `void` | `[onStop](./index.md#onStop\(\))()` |

    Called when the fragment is no longer visible for the user.

     |
    | `void` | `[onViewCreated](./index.md#onViewCreated\(android.view.View,android.os.Bundle\))(android.view.View view, android.os.Bundle savedInstanceState)` |

    Called when the fragment view hierarchy is created.

     |

    ### Methods inherited from class androidx.fragment.app.Fragment

    `dump, equals, getActivity, getAllowEnterTransitionOverlap, getAllowReturnTransitionOverlap, getArguments, getChildFragmentManager, getContext, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getEnterTransition, getExitTransition, getFragmentManager, getHost, getId, getLayoutInflater, getLayoutInflater, getLifecycle, getLoaderManager, getParentFragment, getParentFragmentManager, getReenterTransition, getResources, getRetainInstance, getReturnTransition, getSavedStateRegistry, getSharedElementEnterTransition, getSharedElementReturnTransition, getString, getString, getTag, getTargetFragment, getTargetRequestCode, getText, getUserVisibleHint, getView, getViewLifecycleOwner, getViewLifecycleOwnerLiveData, getViewModelStore, hashCode, hasOptionsMenu, instantiate, instantiate, isAdded, isDetached, isHidden, isInLayout, isMenuVisible, isRemoving, isResumed, isStateSaved, isVisible, onActivityCreated, onActivityResult, onAttach, onAttachFragment, onConfigurationChanged, onContextItemSelected, onCreate, onCreateAnimation, onCreateAnimator, onCreateContextMenu, onCreateOptionsMenu, onDestroyOptionsMenu, onDetach, onGetLayoutInflater, onHiddenChanged, onInflate, onMultiWindowModeChanged, onOptionsItemSelected, onOptionsMenuClosed, onPictureInPictureModeChanged, onPrepareOptionsMenu, onPrimaryNavigationFragmentChanged, onRequestPermissionsResult, onViewStateRestored, postponeEnterTransition, postponeEnterTransition, registerForActivityResult, registerForActivityResult, registerForContextMenu, requestPermissions, requireActivity, requireArguments, requireContext, requireFragmentManager, requireHost, requireParentFragment, requireView, setAllowEnterTransitionOverlap, setAllowReturnTransitionOverlap, setArguments, setEnterSharedElementCallback, setEnterTransition, setExitSharedElementCallback, setExitTransition, setHasOptionsMenu, setInitialSavedState, setMenuVisibility, setReenterTransition, setRetainInstance, setReturnTransition, setSharedElementEnterTransition, setSharedElementReturnTransition, setTargetFragment, setUserVisibleHint, shouldShowRequestPermissionRationale, startActivity, startActivity, startActivityForResult, startActivityForResult, startIntentSenderForResult, startPostponedEnterTransition, toString, unregisterForContextMenu`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### SupportMapFragment

        ```
        public SupportMapFragment()
        ```

-   ## Method Details

    -   ### newInstance

        ```
        public static SupportMapFragment newInstance()
        ```

        Creates a default MapFragment instance

        -   **Returns:** MapFragment created

    -   ### newInstance

        ```
        @NonNull public static SupportMapFragment newInstance(@Nullable TrimbleMapsMapOptions trimbleMapsMapOptions)
        ```

        Creates a MapFragment instance

        -   **Parameters:** `trimbleMapsMapOptions` - The configuration options to be used.
        -   **Returns:** MapFragment created.

    -   ### onAttach

        ```
        public void onAttach(android.content.Context context)
        ```

        Called when the context attaches to this fragment.

        -   **Overrides:** `onAttach` in class `androidx.fragment.app.Fragment`
        -   **Parameters:** `context` - the context attaching

    -   ### onInflate

        ```
        public void onInflate(@NonNull android.content.Context context, android.util.AttributeSet attrs, android.os.Bundle savedInstanceState)
        ```

        Called when this fragment is inflated, parses XML tag attributes.

        -   **Overrides:** `onInflate` in class `androidx.fragment.app.Fragment`
        -   **Parameters:** `context` - The context inflating this fragment.

    -   ### onCreateView

        ```
        public android.view.View onCreateView(android.view.LayoutInflater inflater, android.view.ViewGroup container, android.os.Bundle savedInstanceState)
        ```

        Creates the fragment view hierarchy.

        -   **Overrides:** `onCreateView` in class `androidx.fragment.app.Fragment`
        -   **Parameters:** `inflater` - Inflater used to inflate content.
        -   **Returns:** The view created

    -   ### onViewCreated

        ```
        public void onViewCreated(android.view.View view, android.os.Bundle savedInstanceState)
        ```

        Called when the fragment view hierarchy is created.

        -   **Overrides:** `onViewCreated` in class `androidx.fragment.app.Fragment`
        -   **Parameters:** `view` - The content view of the fragment

    -   ### onMapReady

        ```
        public void onMapReady(@NonNull TrimbleMapsMap trimbleMapsMap)
        ```

        Description copied from interface: `[OnMapReadyCallback](../OnMapReadyCallback/index.md#onMapReady\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))`

        Called when the map is ready to be used.

        -   **Specified by:** `[onMapReady](../OnMapReadyCallback/index.md#onMapReady\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))` in interface `[OnMapReadyCallback](../OnMapReadyCallback/index.md)`
        -   **Parameters:** `trimbleMapsMap` - An instance of TrimbleMapsMap associated with the [`MapFragment`](../MapFragment/index.md) or [`MapView`](../MapView/index.md) that defines the callback.

    -   ### onStart

        ```
        public void onStart()
        ```

        Called when the fragment is visible for the users.

        -   **Overrides:** `onStart` in class `androidx.fragment.app.Fragment`

    -   ### onResume

        ```
        public void onResume()
        ```

        Called when the fragment is ready to be interacted with.

        -   **Overrides:** `onResume` in class `androidx.fragment.app.Fragment`

    -   ### onPause

        ```
        public void onPause()
        ```

        Called when the fragment is pausing.

        -   **Overrides:** `onPause` in class `androidx.fragment.app.Fragment`

    -   ### onSaveInstanceState

        ```
        public void onSaveInstanceState(@NonNull android.os.Bundle outState)
        ```

        Called when the fragment state needs to be saved.

        -   **Overrides:** `onSaveInstanceState` in class `androidx.fragment.app.Fragment`
        -   **Parameters:** `outState` - The saved state

    -   ### onStop

        ```
        public void onStop()
        ```

        Called when the fragment is no longer visible for the user.

        -   **Overrides:** `onStop` in class `androidx.fragment.app.Fragment`

    -   ### onLowMemory

        ```
        public void onLowMemory()
        ```

        Called when the fragment receives onLowMemory call from the hosting Activity.

        -   **Specified by:** `onLowMemory` in interface `android.content.ComponentCallbacks`
        -   **Overrides:** `onLowMemory` in class `androidx.fragment.app.Fragment`

    -   ### onDestroyView

        ```
        public void onDestroyView()
        ```

        Called when the fragment is view hierarchy is being destroyed.

        -   **Overrides:** `onDestroyView` in class `androidx.fragment.app.Fragment`

    -   ### onDestroy

        ```
        public void onDestroy()
        ```

        Called when the fragment is destroyed.

        -   **Overrides:** `onDestroy` in class `androidx.fragment.app.Fragment`

    -   ### getMapAsync

        ```
        public void getMapAsync(@NonNull OnMapReadyCallback onMapReadyCallback)
        ```

        Sets a callback object which will be triggered when the TrimbleMapsMap instance is ready to be used.

        -   **Parameters:** `onMapReadyCallback` - The callback to be invoked.
