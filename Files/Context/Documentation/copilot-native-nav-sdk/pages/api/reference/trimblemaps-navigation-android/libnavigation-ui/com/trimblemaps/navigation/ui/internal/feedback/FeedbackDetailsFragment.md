---
title: "FeedbackDetailsFragment 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/feedback/FeedbackDetailsFragment.html"
fetched_at: "2026-11-03T23:57:26.790Z"
---

Package [com.trimblemaps.navigation.ui.internal.feedback](./package-summary.md)

## Class FeedbackDetailsFragment

-   **All Implemented Interfaces:**

    `android.content.ComponentCallbacks` , `android.content.DialogInterface.OnCancelListener` , `android.content.DialogInterface.OnDismissListener` , `android.view.View.OnCreateContextMenuListener` , `androidx.activity.result.ActivityResultCaller` , `androidx.lifecycle.HasDefaultViewModelProviderFactory` , `androidx.lifecycle.LifecycleOwner` , `androidx.lifecycle.ViewModelStoreOwner` , `androidx.savedstate.SavedStateRegistryOwner`

    * * *

    ```
    public final class FeedbackDetailsFragment
    extends DialogFragment

    ```

    This [Fragment](https://developer.android.com/reference/kotlin/androidx/fragment/app/Fragment.html) is responsible for showing UI related to providing more specific information about reported feedback topics.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[mPreviousWho](./FeedbackDetailsFragment.md#mPreviousWho)` |  |
        | `private final [Lifecycle](https://developer.android.com/reference/kotlin/androidx/lifecycle/Lifecycle.html)` | `[lifecycle](./FeedbackDetailsFragment.md#lifecycle)` |  |
        | `private final [ViewModelStore](https://developer.android.com/reference/kotlin/androidx/lifecycle/ViewModelStore.html)` | `[viewModelStore](./FeedbackDetailsFragment.md#viewModelStore)` |  |
        | `private final [CreationExtras](https://developer.android.com/reference/kotlin/androidx/lifecycle/viewmodel/CreationExtras.html)` | `[defaultViewModelCreationExtras](./FeedbackDetailsFragment.md#defaultViewModelCreationExtras)` |  |
        | `private final [ViewModelProvider.Factory](https://developer.android.com/reference/kotlin/androidx/lifecycle/ViewModelProvider.Factory.html)` | `[defaultViewModelProviderFactory](./FeedbackDetailsFragment.md#defaultViewModelProviderFactory)` |  |
        | `private final [SavedStateRegistry](https://developer.android.com/reference/kotlin/androidx/savedstate/SavedStateRegistry.html)` | `[savedStateRegistry](./FeedbackDetailsFragment.md#savedStateRegistry)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[FeedbackDetailsFragment](#FeedbackDetailsFragment\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[View](https://developer.android.com/reference/kotlin/android/view/View.html)` | `[onCreateView](./FeedbackDetailsFragment.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))([LayoutInflater](https://developer.android.com/reference/kotlin/android/view/LayoutInflater.html) inflater, [ViewGroup](https://developer.android.com/reference/kotlin/android/view/ViewGroup.html) container, [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` | Called to have the fragment instantiate its user interface view. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onViewCreated](./FeedbackDetailsFragment.md#onViewCreated\(android.view.View,android.os.Bundle\))([View](https://developer.android.com/reference/kotlin/android/view/View.html) view, [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` | Called immediately after [onCreateView](./FeedbackDetailsFragment.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\)) has returned, but before any saved state has been restored in to the view. |
        | `final static [FeedbackDetailsFragment](./FeedbackDetailsFragment.md)` | `[newInstance](./FeedbackDetailsFragment.md#newInstance\(java.util.List,com.trimblemaps.navigation.ui.internal.feedback.FeedbackFlowListener,java.lang.Boolean\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<CachedNavigationFeedbackEvent> feedbackItemList, [FeedbackFlowListener](./FeedbackFlowListener.md) feedbackFlowListener, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) enableArrivalExperienceFeedback)` | Create a new instance of [FeedbackDetailsFragment](./FeedbackDetailsFragment.md) with given feedback items. |

        -   ### Methods inherited from class androidx.fragment.app.Fragment

            `dump, equals, getActivity, getAllowEnterTransitionOverlap, getAllowReturnTransitionOverlap, getArguments, getChildFragmentManager, getContext, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getEnterTransition, getExitTransition, getFragmentManager, getHost, getId, getLayoutInflater, getLayoutInflater, getLifecycle, getLoaderManager, getParentFragment, getParentFragmentManager, getReenterTransition, getResources, getRetainInstance, getReturnTransition, getSavedStateRegistry, getSharedElementEnterTransition, getSharedElementReturnTransition, getString, getString, getTag, getTargetFragment, getTargetRequestCode, getText, getUserVisibleHint, getView, getViewLifecycleOwner, getViewLifecycleOwnerLiveData, getViewModelStore, hasOptionsMenu, hashCode, isAdded, isDetached, isHidden, isInLayout, isMenuVisible, isRemoving, isResumed, isStateSaved, isVisible, onActivityResult, onAttach, onAttachFragment, onConfigurationChanged, onContextItemSelected, onCreateAnimation, onCreateAnimator, onCreateContextMenu, onCreateOptionsMenu, onDestroy, onDestroyOptionsMenu, onHiddenChanged, onInflate, onInflate, onLowMemory, onMultiWindowModeChanged, onOptionsItemSelected, onOptionsMenuClosed, onPause, onPictureInPictureModeChanged, onPrepareOptionsMenu, onPrimaryNavigationFragmentChanged, onRequestPermissionsResult, onResume, postponeEnterTransition, postponeEnterTransition, registerForActivityResult, registerForActivityResult, registerForContextMenu, requestPermissions, requireActivity, requireArguments, requireContext, requireFragmentManager, requireHost, requireParentFragment, requireView, setAllowEnterTransitionOverlap, setAllowReturnTransitionOverlap, setArguments, setEnterSharedElementCallback, setEnterTransition, setExitSharedElementCallback, setExitTransition, setHasOptionsMenu, setInitialSavedState, setMenuVisibility, setReenterTransition, setRetainInstance, setReturnTransition, setSharedElementEnterTransition, setSharedElementReturnTransition, setTargetFragment, setUserVisibleHint, shouldShowRequestPermissionRationale, startActivity, startActivity, startActivityForResult, startActivityForResult, startIntentSenderForResult, startPostponedEnterTransition, toString, unregisterForContextMenu`
        -   ### Methods inherited from class androidx.fragment.app.DialogFragment

            `dismiss, dismissAllowingStateLoss, dismissNow, getDialog, getShowsDialog, getTheme, isCancelable, onActivityCreated, onAttach, onCancel, onCreate, onCreateDialog, onDestroyView, onDetach, onDismiss, onGetLayoutInflater, onSaveInstanceState, onStart, onStop, onViewStateRestored, requireComponentDialog, requireDialog, setCancelable, setShowsDialog, setStyle, setupDialog, show, show, showNow`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### FeedbackDetailsFragment

            ```
            FeedbackDetailsFragment()
            ```

    -   ### Method Detail

        -   #### onCreateView

            ```
             View onCreateView(LayoutInflater inflater, ViewGroup container, Bundle savedInstanceState)
            ```

            Called to have the fragment instantiate its user interface view.

            **Parameters:**

            `inflater` - The LayoutInflater object that can be used to inflate any views in the fragment,

            `container` - If non-null, this is the parent view that the fragment's UI should be attached to.

            `savedInstanceState` - If non-null, this fragment is being re-constructed from a previous saved state as given here.

        -   #### onViewCreated

            ```
             Unit onViewCreated(View view, Bundle savedInstanceState)
            ```

            Called immediately after [onCreateView](./FeedbackDetailsFragment.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\)) has returned, but before any saved state has been restored in to the view.

            **Parameters:**

            `view` - The View returned by [onCreateView](./FeedbackDetailsFragment.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\)).

            `savedInstanceState` - If non-null, this fragment is being re-constructed from a previous saved state as given here.

        -   #### newInstance

            ```
             final static FeedbackDetailsFragment newInstance(List<CachedNavigationFeedbackEvent> feedbackItemList, FeedbackFlowListener feedbackFlowListener, Boolean enableArrivalExperienceFeedback)
            ```

            Create a new instance of [FeedbackDetailsFragment](./FeedbackDetailsFragment.md) with given feedback items.

            **Parameters:**

            `feedbackItemList` - is a list of CachedNavigationFeedbackEvent which is generated by the user along with the route.

            `feedbackFlowListener` - a listener will be called when the user is done with providing feedback details.

            `enableArrivalExperienceFeedback` - true to display a [FeedbackArrivalFragment](./FeedbackArrivalFragment.md) when the [FeedbackDetailsFragment](./FeedbackDetailsFragment.md) flow is done.
