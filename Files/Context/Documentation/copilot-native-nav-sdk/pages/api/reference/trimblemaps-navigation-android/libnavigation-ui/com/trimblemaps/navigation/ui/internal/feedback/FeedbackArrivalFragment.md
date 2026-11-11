---
title: "FeedbackArrivalFragment 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/feedback/FeedbackArrivalFragment.html"
fetched_at: "2026-11-03T23:59:17.866Z"
---

Package [com.trimblemaps.navigation.ui.internal.feedback](./package-summary.md)

## Class FeedbackArrivalFragment

-   **All Implemented Interfaces:**

    `android.content.ComponentCallbacks` , `android.content.DialogInterface.OnCancelListener` , `android.content.DialogInterface.OnDismissListener` , `android.view.View.OnCreateContextMenuListener` , `androidx.activity.result.ActivityResultCaller` , `androidx.lifecycle.HasDefaultViewModelProviderFactory` , `androidx.lifecycle.LifecycleOwner` , `androidx.lifecycle.ViewModelStoreOwner` , `androidx.savedstate.SavedStateRegistryOwner`

    * * *

    ```
    public final class FeedbackArrivalFragment
    extends DialogFragment

    ```

    This [Fragment](https://developer.android.com/reference/kotlin/androidx/fragment/app/Fragment.html) is responsible for showing UI related to providing information.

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
        | `[FeedbackArrivalFragment](#FeedbackArrivalFragment\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[View](https://developer.android.com/reference/kotlin/android/view/View.html)` | `[onCreateView](./FeedbackArrivalFragment.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))([LayoutInflater](https://developer.android.com/reference/kotlin/android/view/LayoutInflater.html) inflater, [ViewGroup](https://developer.android.com/reference/kotlin/android/view/ViewGroup.html) container, [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` | Called to have the fragment instantiate its user interface view. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onViewCreated](./FeedbackArrivalFragment.md#onViewCreated\(android.view.View,android.os.Bundle\))([View](https://developer.android.com/reference/kotlin/android/view/View.html) view, [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` | Called immediately after [onCreateView](./FeedbackArrivalFragment.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\)) has returned, but before any saved state has been restored in to the view. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[dismiss](./FeedbackArrivalFragment.md#dismiss\(\))()` |  |
        | `final static [FeedbackArrivalFragment](./FeedbackArrivalFragment.md)` | `[newInstance](./FeedbackArrivalFragment.md#newInstance\(com.trimblemaps.navigation.ui.internal.feedback.FeedbackFlowListener\))([FeedbackFlowListener](./FeedbackFlowListener.md) feedbackFlowListener)` | Create a new instance of [FeedbackArrivalFragment](./FeedbackArrivalFragment.md) to submit feedback on arrival. |

        -   ### Methods inherited from class androidx.fragment.app.Fragment

            `dump, equals, getActivity, getAllowEnterTransitionOverlap, getAllowReturnTransitionOverlap, getArguments, getChildFragmentManager, getContext, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getEnterTransition, getExitTransition, getFragmentManager, getHost, getId, getLayoutInflater, getLayoutInflater, getLifecycle, getLoaderManager, getParentFragment, getParentFragmentManager, getReenterTransition, getResources, getRetainInstance, getReturnTransition, getSavedStateRegistry, getSharedElementEnterTransition, getSharedElementReturnTransition, getString, getString, getTag, getTargetFragment, getTargetRequestCode, getText, getUserVisibleHint, getView, getViewLifecycleOwner, getViewLifecycleOwnerLiveData, getViewModelStore, hasOptionsMenu, hashCode, isAdded, isDetached, isHidden, isInLayout, isMenuVisible, isRemoving, isResumed, isStateSaved, isVisible, onActivityResult, onAttach, onAttachFragment, onConfigurationChanged, onContextItemSelected, onCreateAnimation, onCreateAnimator, onCreateContextMenu, onCreateOptionsMenu, onDestroy, onDestroyOptionsMenu, onHiddenChanged, onInflate, onInflate, onLowMemory, onMultiWindowModeChanged, onOptionsItemSelected, onOptionsMenuClosed, onPause, onPictureInPictureModeChanged, onPrepareOptionsMenu, onPrimaryNavigationFragmentChanged, onRequestPermissionsResult, onResume, postponeEnterTransition, postponeEnterTransition, registerForActivityResult, registerForActivityResult, registerForContextMenu, requestPermissions, requireActivity, requireArguments, requireContext, requireFragmentManager, requireHost, requireParentFragment, requireView, setAllowEnterTransitionOverlap, setAllowReturnTransitionOverlap, setArguments, setEnterSharedElementCallback, setEnterTransition, setExitSharedElementCallback, setExitTransition, setHasOptionsMenu, setInitialSavedState, setMenuVisibility, setReenterTransition, setRetainInstance, setReturnTransition, setSharedElementEnterTransition, setSharedElementReturnTransition, setTargetFragment, setUserVisibleHint, shouldShowRequestPermissionRationale, startActivity, startActivity, startActivityForResult, startActivityForResult, startIntentSenderForResult, startPostponedEnterTransition, toString, unregisterForContextMenu`
        -   ### Methods inherited from class androidx.fragment.app.DialogFragment

            `dismissAllowingStateLoss, dismissNow, getDialog, getShowsDialog, getTheme, isCancelable, onActivityCreated, onAttach, onCancel, onCreate, onCreateDialog, onDestroyView, onDetach, onDismiss, onGetLayoutInflater, onSaveInstanceState, onStart, onStop, onViewStateRestored, requireComponentDialog, requireDialog, setCancelable, setShowsDialog, setStyle, setupDialog, show, show, showNow`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### FeedbackArrivalFragment

            ```
            FeedbackArrivalFragment()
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

            Called immediately after [onCreateView](./FeedbackArrivalFragment.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\)) has returned, but before any saved state has been restored in to the view.

            **Parameters:**

            `view` - The View returned by [onCreateView](./FeedbackArrivalFragment.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\)).

            `savedInstanceState` - If non-null, this fragment is being re-constructed from a previous saved state as given here.

        -   #### dismiss

            ```
             Unit dismiss()
            ```

        -   #### newInstance

            ```
             final static FeedbackArrivalFragment newInstance(FeedbackFlowListener feedbackFlowListener)
            ```

            Create a new instance of [FeedbackArrivalFragment](./FeedbackArrivalFragment.md) to submit feedback on arrival.

            **Parameters:**

            `feedbackFlowListener` - is called when the user finishes the arrival feedback.
