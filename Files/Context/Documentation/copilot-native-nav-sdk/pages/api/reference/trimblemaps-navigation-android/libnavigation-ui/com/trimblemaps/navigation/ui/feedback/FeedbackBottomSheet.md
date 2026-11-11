---
title: "FeedbackBottomSheet 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/feedback/FeedbackBottomSheet.html"
fetched_at: "2026-11-03T23:58:37.435Z"
---

Package [com.trimblemaps.navigation.ui.feedback](./package-summary.md)

## Class FeedbackBottomSheet

-   **All Implemented Interfaces:**

    `android.animation.Animator.AnimatorListener` , `android.content.ComponentCallbacks` , `android.content.DialogInterface.OnCancelListener` , `android.content.DialogInterface.OnDismissListener` , `android.view.View.OnCreateContextMenuListener` , `androidx.activity.result.ActivityResultCaller` , `androidx.lifecycle.HasDefaultViewModelProviderFactory` , `androidx.lifecycle.LifecycleOwner` , `androidx.lifecycle.ViewModelStoreOwner` , `androidx.savedstate.SavedStateRegistryOwner`

    * * *

    ```
    public class FeedbackBottomSheet
    extends BottomSheetDialogFragment implements Animator.AnimatorListener

    ```

    A BottomSheetDialogFragment shows Feedback UI with different feedback categories.

    This view takes a [FeedbackBottomSheetListener](./FeedbackBottomSheetListener.md). The [onFeedbackSelected](./FeedbackBottomSheetListener.md#onFeedbackSelected\(com.trimblemaps.navigation.ui.feedback.FeedbackItem\)) will be called when a feedback category is selected. The [onFeedbackDismissed](./FeedbackBottomSheetListener.md#onFeedbackDismissed\(\)) will be called when this fragment dismiss.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[TAG](./FeedbackBottomSheet.md#TAG)` |  |
        | `public final static int` | `[STYLE_NORMAL](./FeedbackBottomSheet.md#STYLE_NORMAL)` |  |
        | `public final static int` | `[STYLE_NO_TITLE](./FeedbackBottomSheet.md#STYLE_NO_TITLE)` |  |
        | `public final static int` | `[STYLE_NO_FRAME](./FeedbackBottomSheet.md#STYLE_NO_FRAME)` |  |
        | `public final static int` | `[STYLE_NO_INPUT](./FeedbackBottomSheet.md#STYLE_NO_INPUT)` |  |
        | `public [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[mPreviousWho](../internal/feedback/FeedbackDetailsFragment.md#mPreviousWho)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[FeedbackBottomSheet](#FeedbackBottomSheet\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `static [FeedbackBottomSheet](./FeedbackBottomSheet.md)` | `[newInstance](./FeedbackBottomSheet.md#newInstance\(com.trimblemaps.navigation.ui.feedback.FeedbackBottomSheetListener,long\))([FeedbackBottomSheetListener](./FeedbackBottomSheetListener.md) feedbackBottomSheetListener, long duration)` |  |
        | `void` | `[onCreate](./FeedbackBottomSheet.md#onCreate\(android.os.Bundle\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` |  |
        | `[View](https://developer.android.com/reference/kotlin/android/view/View.html)` | `[onCreateView](./FeedbackBottomSheet.md#onCreateView\(android.view.LayoutInflater,android.view.ViewGroup,android.os.Bundle\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [LayoutInflater](https://developer.android.com/reference/kotlin/android/view/LayoutInflater.html) inflater, [ViewGroup](https://developer.android.com/reference/kotlin/android/view/ViewGroup.html) container, [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` |  |
        | `void` | `[onViewCreated](./FeedbackBottomSheet.md#onViewCreated\(android.view.View,android.os.Bundle\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [View](https://developer.android.com/reference/kotlin/android/view/View.html) view, @[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` |  |
        | `[Dialog](https://developer.android.com/reference/kotlin/android/app/Dialog.html)` | `[onCreateDialog](./FeedbackBottomSheet.md#onCreateDialog\(android.os.Bundle\))([Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` |  |
        | `void` | `[onDismiss](./FeedbackBottomSheet.md#onDismiss\(android.content.DialogInterface\))(@NotNull() [DialogInterface](https://developer.android.com/reference/kotlin/android/content/DialogInterface.html) dialog)` |  |
        | `void` | `[onDestroyView](./FeedbackBottomSheet.md#onDestroyView\(\))()` |  |
        | `void` | `[onSaveInstanceState](./FeedbackBottomSheet.md#onSaveInstanceState\(android.os.Bundle\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) outState)` |  |
        | `void` | `[onResume](./FeedbackBottomSheet.md#onResume\(\))()` |  |
        | `void` | `[onAnimationEnd](./FeedbackBottomSheet.md#onAnimationEnd\(android.animation.Animator\))([Animator](https://developer.android.com/reference/kotlin/android/animation/Animator.html) animation)` |  |
        | `void` | `[onCancel](./FeedbackBottomSheet.md#onCancel\(android.content.DialogInterface\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [DialogInterface](https://developer.android.com/reference/kotlin/android/content/DialogInterface.html) dialog)` |  |
        | `void` | `[onAnimationStart](./FeedbackBottomSheet.md#onAnimationStart\(android.animation.Animator\))([Animator](https://developer.android.com/reference/kotlin/android/animation/Animator.html) animation)` |  |
        | `void` | `[onAnimationCancel](./FeedbackBottomSheet.md#onAnimationCancel\(android.animation.Animator\))([Animator](https://developer.android.com/reference/kotlin/android/animation/Animator.html) animation)` |  |
        | `void` | `[onAnimationRepeat](./FeedbackBottomSheet.md#onAnimationRepeat\(android.animation.Animator\))([Animator](https://developer.android.com/reference/kotlin/android/animation/Animator.html) animation)` |  |
        | `void` | `[setFeedbackBottomSheetListener](./FeedbackBottomSheet.md#setFeedbackBottomSheetListener\(com.trimblemaps.navigation.ui.feedback.FeedbackBottomSheetListener\))([FeedbackBottomSheetListener](./FeedbackBottomSheetListener.md) feedbackBottomSheetListener)` |  |
        | `void` | `[setDuration](./FeedbackBottomSheet.md#setDuration\(long\))(long duration)` |  |

        -   ### Methods inherited from class com.google.android.material.bottomsheet.BottomSheetDialogFragment

            `dismiss, dismissAllowingStateLoss`
        -   ### Methods inherited from class android.animation.Animator.AnimatorListener

            `onAnimationEnd, onAnimationStart`
        -   ### Methods inherited from class androidx.appcompat.app.AppCompatDialogFragment

            `setupDialog`
        -   ### Methods inherited from class androidx.fragment.app.DialogFragment

            `dismissNow, getDialog, getShowsDialog, getTheme, isCancelable, onActivityCreated, onAttach, onDetach, onGetLayoutInflater, onStart, onStop, onViewStateRestored, requireComponentDialog, requireDialog, setCancelable, setShowsDialog, setStyle, show, show, showNow`
        -   ### Methods inherited from class androidx.fragment.app.Fragment

            `dump, equals, getActivity, getAllowEnterTransitionOverlap, getAllowReturnTransitionOverlap, getArguments, getChildFragmentManager, getContext, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getEnterTransition, getExitTransition, getFragmentManager, getHost, getId, getLayoutInflater, getLifecycle, getLoaderManager, getParentFragment, getParentFragmentManager, getReenterTransition, getResources, getRetainInstance, getReturnTransition, getSavedStateRegistry, getSharedElementEnterTransition, getSharedElementReturnTransition, getString, getTag, getTargetFragment, getTargetRequestCode, getText, getUserVisibleHint, getView, getViewLifecycleOwner, getViewLifecycleOwnerLiveData, getViewModelStore, hasOptionsMenu, hashCode, instantiate, isAdded, isDetached, isHidden, isInLayout, isMenuVisible, isRemoving, isResumed, isStateSaved, isVisible, onActivityResult, onAttachFragment, onConfigurationChanged, onContextItemSelected, onCreateAnimation, onCreateAnimator, onCreateContextMenu, onCreateOptionsMenu, onDestroy, onDestroyOptionsMenu, onHiddenChanged, onInflate, onLowMemory, onMultiWindowModeChanged, onOptionsItemSelected, onOptionsMenuClosed, onPause, onPictureInPictureModeChanged, onPrepareOptionsMenu, onPrimaryNavigationFragmentChanged, onRequestPermissionsResult, postponeEnterTransition, registerForActivityResult, registerForContextMenu, requestPermissions, requireActivity, requireArguments, requireContext, requireFragmentManager, requireHost, requireParentFragment, requireView, setAllowEnterTransitionOverlap, setAllowReturnTransitionOverlap, setArguments, setEnterSharedElementCallback, setEnterTransition, setExitSharedElementCallback, setExitTransition, setHasOptionsMenu, setInitialSavedState, setMenuVisibility, setReenterTransition, setRetainInstance, setReturnTransition, setSharedElementEnterTransition, setSharedElementReturnTransition, setTargetFragment, setUserVisibleHint, shouldShowRequestPermissionRationale, startActivity, startActivityForResult, startIntentSenderForResult, startPostponedEnterTransition, toString, unregisterForContextMenu`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### FeedbackBottomSheet

            ```
            FeedbackBottomSheet()
            ```

    -   ### Method Detail

        -   #### newInstance

            ```
            @NonNull() static FeedbackBottomSheet newInstance(FeedbackBottomSheetListener feedbackBottomSheetListener, long duration)
            ```

        -   #### onCreate

            ```
             void onCreate(@Nullable() Bundle savedInstanceState)
            ```

        -   #### onCreateView

            ```
             View onCreateView(@NonNull() LayoutInflater inflater, ViewGroup container, Bundle savedInstanceState)
            ```

        -   #### onViewCreated

            ```
             void onViewCreated(@NonNull() View view, @Nullable() Bundle savedInstanceState)
            ```

        -   #### onCreateDialog

            ```
            @NonNull() Dialog onCreateDialog(Bundle savedInstanceState)
            ```

        -   #### onDismiss

            ```
             void onDismiss(@NotNull() DialogInterface dialog)
            ```

        -   #### onDestroyView

            ```
             void onDestroyView()
            ```

        -   #### onSaveInstanceState

            ```
             void onSaveInstanceState(@NonNull() Bundle outState)
            ```

        -   #### onResume

            ```
             void onResume()
            ```

        -   #### onAnimationEnd

            ```
             void onAnimationEnd(Animator animation)
            ```

        -   #### onCancel

            ```
             void onCancel(@NonNull() DialogInterface dialog)
            ```

        -   #### onAnimationStart

            ```
             void onAnimationStart(Animator animation)
            ```

        -   #### onAnimationCancel

            ```
             void onAnimationCancel(Animator animation)
            ```

        -   #### onAnimationRepeat

            ```
             void onAnimationRepeat(Animator animation)
            ```

        -   #### setFeedbackBottomSheetListener

            ```
             void setFeedbackBottomSheetListener(FeedbackBottomSheetListener feedbackBottomSheetListener)
            ```

        -   #### setDuration

            ```
             void setDuration(long duration)
            ```

            **Parameters:**

            `duration` - in milliseconds, the BottomSheet will show before being dismissed.
