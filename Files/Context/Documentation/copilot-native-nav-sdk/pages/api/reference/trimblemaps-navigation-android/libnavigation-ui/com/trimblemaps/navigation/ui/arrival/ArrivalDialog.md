---
title: "ArrivalDialog 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/arrival/ArrivalDialog.html"
fetched_at: "2026-11-03T23:57:26.434Z"
---

Package [com.trimblemaps.navigation.ui.arrival](./package-summary.md)

## Class ArrivalDialog

-   **All Implemented Interfaces:**

    `android.content.DialogInterface` , `android.view.KeyEvent.Callback` , `android.view.View.OnCreateContextMenuListener` , `android.view.Window.Callback` , `androidx.appcompat.app.AppCompatCallback`

    * * *

    ```
    public final class ArrivalDialog
    extends BottomSheetDialog

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public interface` | `[ArrivalDialog.OnCancelListener](./ArrivalDialog.OnCancelListener.md)` |  |
        | `public interface` | `[ArrivalDialog.OnProceedListener](./ArrivalDialog.OnProceedListener.md)` |  |
        | `public interface` | `[ArrivalDialog.OnCompleteListener](./ArrivalDialog.OnCompleteListener.md)` |  |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[title](./ArrivalDialog.md#title)` |  |
        | `private [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[subtitle](./ArrivalDialog.md#subtitle)` |  |
        | `private [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isFinalArrival](./ArrivalDialog.md#isFinalArrival\(\))` |  |
        | `private [ArrivalDialog.OnCancelListener](./ArrivalDialog.OnCancelListener.md)` | `[onCancelListener](./ArrivalDialog.md#onCancelListener)` |  |
        | `private [ArrivalDialog.OnProceedListener](./ArrivalDialog.OnProceedListener.md)` | `[onProceedListener](./ArrivalDialog.md#onProceedListener)` |  |
        | `private [ArrivalDialog.OnCompleteListener](./ArrivalDialog.OnCompleteListener.md)` | `[onCompleteListener](./ArrivalDialog.md#onCompleteListener)` |  |
        | `private [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[dismissWithAnimation](./ArrivalDialog.md#dismissWithAnimation)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[edgeToEdgeEnabled](./ArrivalDialog.md#edgeToEdgeEnabled)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ArrivalDialog](#ArrivalDialog\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |
        | `[ArrivalDialog](#ArrivalDialog\(android.content.Context,java.lang.Integer\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) defStyle)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getTitle](./ArrivalDialog.md#getTitle\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setTitle](./ArrivalDialog.md#setTitle\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) title)` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getSubtitle](./ArrivalDialog.md#getSubtitle\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setSubtitle](./ArrivalDialog.md#setSubtitle\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) subtitle)` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isFinalArrival](./ArrivalDialog.md#isFinalArrival\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setFinalArrival](./ArrivalDialog.md#setFinalArrival\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isFinalArrival)` |  |
        | `final [ArrivalDialog.OnCancelListener](./ArrivalDialog.OnCancelListener.md)` | `[getOnCancelListener](./ArrivalDialog.md#getOnCancelListener\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setOnCancelListener](./ArrivalDialog.md#setOnCancelListener\(com.trimblemaps.navigation.ui.arrival.ArrivalDialog.OnCancelListener\))([ArrivalDialog.OnCancelListener](./ArrivalDialog.OnCancelListener.md) onCancelListener)` |  |
        | `final [ArrivalDialog.OnProceedListener](./ArrivalDialog.OnProceedListener.md)` | `[getOnProceedListener](./ArrivalDialog.md#getOnProceedListener\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setOnProceedListener](./ArrivalDialog.md#setOnProceedListener\(com.trimblemaps.navigation.ui.arrival.ArrivalDialog.OnProceedListener\))([ArrivalDialog.OnProceedListener](./ArrivalDialog.OnProceedListener.md) onProceedListener)` |  |
        | `final [ArrivalDialog.OnCompleteListener](./ArrivalDialog.OnCompleteListener.md)` | `[getOnCompleteListener](./ArrivalDialog.md#getOnCompleteListener\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setOnCompleteListener](./ArrivalDialog.md#setOnCompleteListener\(com.trimblemaps.navigation.ui.arrival.ArrivalDialog.OnCompleteListener\))([ArrivalDialog.OnCompleteListener](./ArrivalDialog.OnCompleteListener.md) onCompleteListener)` |  |

        -   ### Methods inherited from class com.google.android.material.bottomsheet.BottomSheetDialog

            `cancel, getBehavior, getDismissWithAnimation, getEdgeToEdgeEnabled, onAttachedToWindow, setCancelable, setCanceledOnTouchOutside, setContentView, setContentView, setContentView, setDismissWithAnimation`
        -   ### Methods inherited from class androidx.appcompat.app.AppCompatDialog

            `addContentView, dismiss, dispatchKeyEvent, findViewById, getDelegate, getSupportActionBar, invalidateOptionsMenu, onSupportActionModeFinished, onSupportActionModeStarted, onWindowStartingSupportActionMode, setTitle, setTitle, supportRequestWindowFeature`
        -   ### Methods inherited from class android.app.Dialog

            `closeOptionsMenu, create, dispatchGenericMotionEvent, dispatchKeyShortcutEvent, dispatchPopulateAccessibilityEvent, dispatchTouchEvent, dispatchTrackballEvent, getActionBar, getContext, getCurrentFocus, getLayoutInflater, getOnBackInvokedDispatcher, getOwnerActivity, getSearchEvent, getVolumeControlStream, getWindow, hide, isShowing, onActionModeFinished, onActionModeStarted, onBackPressed, onContentChanged, onContextItemSelected, onContextMenuClosed, onCreateContextMenu, onCreateOptionsMenu, onCreatePanelMenu, onCreatePanelView, onDetachedFromWindow, onGenericMotionEvent, onKeyDown, onKeyLongPress, onKeyMultiple, onKeyShortcut, onKeyUp, onMenuItemSelected, onMenuOpened, onOptionsItemSelected, onOptionsMenuClosed, onPanelClosed, onPrepareOptionsMenu, onPreparePanel, onRestoreInstanceState, onSaveInstanceState, onSearchRequested, onSearchRequested, onTouchEvent, onTrackballEvent, onWindowAttributesChanged, onWindowFocusChanged, onWindowStartingActionMode, onWindowStartingActionMode, openContextMenu, openOptionsMenu, registerForContextMenu, requestWindowFeature, requireViewById, setCancelMessage, setDismissMessage, setFeatureDrawable, setFeatureDrawableAlpha, setFeatureDrawableResource, setFeatureDrawableUri, setOnCancelListener, setOnDismissListener, setOnKeyListener, setOnShowListener, setOwnerActivity, setVolumeControlStream, show, takeKeyEvents, unregisterForContextMenu`
        -   ### Methods inherited from class android.view.Window.Callback

            `onPointerCaptureChanged, onProvideKeyboardShortcuts`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ArrivalDialog

            ```
            ArrivalDialog(Context context)
            ```

        -   #### ArrivalDialog

            ```
            ArrivalDialog(Context context, Integer defStyle)
            ```

    -   ### Method Detail

        -   #### getTitle

            ```
             final String getTitle()
            ```

        -   #### setTitle

            ```
             final Unit setTitle(String title)
            ```

        -   #### getSubtitle

            ```
             final String getSubtitle()
            ```

        -   #### setSubtitle

            ```
             final Unit setSubtitle(String subtitle)
            ```

        -   #### isFinalArrival

            ```
             final Boolean isFinalArrival()
            ```

        -   #### setFinalArrival

            ```
             final Unit setFinalArrival(Boolean isFinalArrival)
            ```

        -   #### getOnCancelListener

            ```
             final ArrivalDialog.OnCancelListener getOnCancelListener()
            ```

        -   #### setOnCancelListener

            ```
             final Unit setOnCancelListener(ArrivalDialog.OnCancelListener onCancelListener)
            ```

        -   #### getOnProceedListener

            ```
             final ArrivalDialog.OnProceedListener getOnProceedListener()
            ```

        -   #### setOnProceedListener

            ```
             final Unit setOnProceedListener(ArrivalDialog.OnProceedListener onProceedListener)
            ```

        -   #### getOnCompleteListener

            ```
             final ArrivalDialog.OnCompleteListener getOnCompleteListener()
            ```

        -   #### setOnCompleteListener

            ```
             final Unit setOnCompleteListener(ArrivalDialog.OnCompleteListener onCompleteListener)
            ```
