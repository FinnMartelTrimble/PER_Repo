---
title: "NavigationView 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/NavigationView.html"
fetched_at: "2026-11-03T23:57:52.943Z"
---

Package [com.trimblemaps.navigation.ui](./package-summary.md)

## Class NavigationView

-   **All Implemented Interfaces:**

    `android.graphics.drawable.Drawable.Callback` , `android.view.KeyEvent.Callback` , `android.view.ViewManager` , `android.view.ViewParent` , `android.view.accessibility.AccessibilityEventSource` , `androidx.core.view.NestedScrollingParent` , `androidx.core.view.NestedScrollingParent2` , `androidx.core.view.NestedScrollingParent3` , `androidx.lifecycle.LifecycleOwner` , `com.trimblemaps.mapsdk.maps.OnMapReadyCallback` , `com.trimblemaps.navigation.ui.internal.NavigationContract.View` , `com.trimblemaps.navigation.ui.listeners.InstructionListListener` , `com.trimblemaps.navigation.ui.listeners.NavigationViewButtonsListener`

    * * *

    ```
    public class NavigationView
    extends CoordinatorLayout implements LifecycleOwner, OnMapReadyCallback, NavigationContract.View, InstructionListListener, NavigationViewButtonsListener

    ```

    View that creates the drop-in UI.

    Once started, this view will check if the [Activity](https://developer.android.com/reference/kotlin/android/app/Activity.html) that inflated it was launched with a DirectionsRoute.

    Or, if not found, this view will look for a set of Point coordinates. In the latter case, a new DirectionsRoute will be retrieved from Router.

    Once valid data is obtained, this activity will immediately begin navigation with TrimbleMapsNavigation.

    If launched with the simulation boolean set to true, a TrimbleMapsReplayer will be initialized and begin pushing updates.

    This activity requires user permissions ACCESS\_FINE\_LOCATION and ACCESS\_COARSE\_LOCATION have already been granted.

    A TrimbleMaps access token must also be set by the developer (to initialize navigation).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public [ArrivalBottomSheet](./arrival/ArrivalBottomSheet.md)` | `[arrivalBottomSheet](./NavigationView.md#arrivalBottomSheet)` |  |
        | `public [CancelBottomSheet](./cancel/CancelBottomSheet.md)` | `[cancelBottomSheet](./NavigationView.md#cancelBottomSheet)` |  |
        | `public final static int` | `[FOCUS_AFTER_DESCENDANTS](./summary/SummaryBottomSheet.md#FOCUS_AFTER_DESCENDANTS)` |  |
        | `public final static int` | `[FOCUS_BEFORE_DESCENDANTS](./summary/SummaryBottomSheet.md#FOCUS_BEFORE_DESCENDANTS)` |  |
        | `public final static int` | `[FOCUS_BLOCK_DESCENDANTS](./summary/SummaryBottomSheet.md#FOCUS_BLOCK_DESCENDANTS)` |  |
        | `public final static int` | `[LAYOUT_MODE_CLIP_BOUNDS](./summary/SummaryBottomSheet.md#LAYOUT_MODE_CLIP_BOUNDS)` |  |
        | `public final static int` | `[LAYOUT_MODE_OPTICAL_BOUNDS](./summary/SummaryBottomSheet.md#LAYOUT_MODE_OPTICAL_BOUNDS)` |  |
        | `public final static int` | `[PERSISTENT_ALL_CACHES](./summary/SummaryBottomSheet.md#PERSISTENT_ALL_CACHES)` |  |
        | `public final static int` | `[PERSISTENT_ANIMATION_CACHE](./summary/SummaryBottomSheet.md#PERSISTENT_ANIMATION_CACHE)` |  |
        | `public final static int` | `[PERSISTENT_NO_CACHE](./summary/SummaryBottomSheet.md#PERSISTENT_NO_CACHE)` |  |
        | `public final static int` | `[PERSISTENT_SCROLLING_CACHE](./summary/SummaryBottomSheet.md#PERSISTENT_SCROLLING_CACHE)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_AUTO](./summary/SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_AUTO)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_NO](./summary/SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_NO)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_YES](./summary/SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_YES)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_ASSERTIVE](./summary/SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_ASSERTIVE)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_NONE](./summary/SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_NONE)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_POLITE](./summary/SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_POLITE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ALPHA](./summary/SummaryBottomSheet.md#ALPHA)` |  |
        | `public final static int` | `[AUTOFILL_FLAG_INCLUDE_NOT_IMPORTANT_VIEWS](./summary/SummaryBottomSheet.md#AUTOFILL_FLAG_INCLUDE_NOT_IMPORTANT_VIEWS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DATE](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DATE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DAY](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DAY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_MONTH](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_MONTH)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_YEAR](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_YEAR)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_NUMBER](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_NUMBER)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_SECURITY_CODE](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_SECURITY_CODE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_EMAIL_ADDRESS](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_EMAIL_ADDRESS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_NAME](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_NAME)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_PASSWORD](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_PASSWORD)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_PHONE](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_PHONE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_POSTAL_ADDRESS](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_POSTAL_ADDRESS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_POSTAL_CODE](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_POSTAL_CODE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_USERNAME](./summary/SummaryBottomSheet.md#AUTOFILL_HINT_USERNAME)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_DATE](./summary/SummaryBottomSheet.md#AUTOFILL_TYPE_DATE)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_LIST](./summary/SummaryBottomSheet.md#AUTOFILL_TYPE_LIST)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_NONE](./summary/SummaryBottomSheet.md#AUTOFILL_TYPE_NONE)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_TEXT](./summary/SummaryBottomSheet.md#AUTOFILL_TYPE_TEXT)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_TOGGLE](./summary/SummaryBottomSheet.md#AUTOFILL_TYPE_TOGGLE)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_AUTO](./summary/SummaryBottomSheet.md#CONTENT_SENSITIVITY_AUTO)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_NOT_SENSITIVE](./summary/SummaryBottomSheet.md#CONTENT_SENSITIVITY_NOT_SENSITIVE)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_SENSITIVE](./summary/SummaryBottomSheet.md#CONTENT_SENSITIVITY_SENSITIVE)` |  |
        | `public final static int` | `[DRAG_FLAG_ACCESSIBILITY_ACTION](./summary/SummaryBottomSheet.md#DRAG_FLAG_ACCESSIBILITY_ACTION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL](./summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_PERSISTABLE_URI_PERMISSION](./summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_PERSISTABLE_URI_PERMISSION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_PREFIX_URI_PERMISSION](./summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_PREFIX_URI_PERMISSION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_SAME_APPLICATION](./summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_SAME_APPLICATION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_URI_READ](./summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_URI_READ)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_URI_WRITE](./summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_URI_WRITE)` |  |
        | `public final static int` | `[DRAG_FLAG_OPAQUE](./summary/SummaryBottomSheet.md#DRAG_FLAG_OPAQUE)` |  |
        | `public final static int` | `[DRAG_FLAG_START_INTENT_SENDER_ON_UNHANDLED_DRAG](./summary/SummaryBottomSheet.md#DRAG_FLAG_START_INTENT_SENDER_ON_UNHANDLED_DRAG)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_AUTO](./summary/SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_AUTO)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_HIGH](./summary/SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_HIGH)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_LOW](./summary/SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_LOW)` |  |
        | `public final static int` | `[FIND_VIEWS_WITH_CONTENT_DESCRIPTION](./summary/SummaryBottomSheet.md#FIND_VIEWS_WITH_CONTENT_DESCRIPTION)` |  |
        | `public final static int` | `[FIND_VIEWS_WITH_TEXT](./summary/SummaryBottomSheet.md#FIND_VIEWS_WITH_TEXT)` |  |
        | `public final static int` | `[FOCUSABLE](./summary/SummaryBottomSheet.md#FOCUSABLE)` |  |
        | `public final static int` | `[FOCUSABLES_ALL](./summary/SummaryBottomSheet.md#FOCUSABLES_ALL)` |  |
        | `public final static int` | `[FOCUSABLES_TOUCH_MODE](./summary/SummaryBottomSheet.md#FOCUSABLES_TOUCH_MODE)` |  |
        | `public final static int` | `[FOCUSABLE_AUTO](./summary/SummaryBottomSheet.md#FOCUSABLE_AUTO)` |  |
        | `public final static int` | `[FOCUS_BACKWARD](./summary/SummaryBottomSheet.md#FOCUS_BACKWARD)` |  |
        | `public final static int` | `[FOCUS_DOWN](./summary/SummaryBottomSheet.md#FOCUS_DOWN)` |  |
        | `public final static int` | `[FOCUS_FORWARD](./summary/SummaryBottomSheet.md#FOCUS_FORWARD)` |  |
        | `public final static int` | `[FOCUS_LEFT](./summary/SummaryBottomSheet.md#FOCUS_LEFT)` |  |
        | `public final static int` | `[FOCUS_RIGHT](./summary/SummaryBottomSheet.md#FOCUS_RIGHT)` |  |
        | `public final static int` | `[FOCUS_UP](./summary/SummaryBottomSheet.md#FOCUS_UP)` |  |
        | `public final static int` | `[GONE](./summary/SummaryBottomSheet.md#GONE)` |  |
        | `public final static int` | `[HAPTIC_FEEDBACK_ENABLED](./summary/SummaryBottomSheet.md#HAPTIC_FEEDBACK_ENABLED)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_AUTO](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_NO](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_YES](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_AUTO](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_NO](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_YES](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_YES_EXCLUDE_DESCENDANTS](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_YES_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_AUTO](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_NO](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_YES](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_YES_EXCLUDE_DESCENDANTS](./summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_YES_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[INVISIBLE](./summary/SummaryBottomSheet.md#INVISIBLE)` |  |
        | `public final static int` | `[KEEP_SCREEN_ON](./summary/SummaryBottomSheet.md#KEEP_SCREEN_ON)` |  |
        | `public final static int` | `[LAYER_TYPE_HARDWARE](./summary/SummaryBottomSheet.md#LAYER_TYPE_HARDWARE)` |  |
        | `public final static int` | `[LAYER_TYPE_NONE](./summary/SummaryBottomSheet.md#LAYER_TYPE_NONE)` |  |
        | `public final static int` | `[LAYER_TYPE_SOFTWARE](./summary/SummaryBottomSheet.md#LAYER_TYPE_SOFTWARE)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_INHERIT](./summary/SummaryBottomSheet.md#LAYOUT_DIRECTION_INHERIT)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_LOCALE](./summary/SummaryBottomSheet.md#LAYOUT_DIRECTION_LOCALE)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_LTR](./summary/SummaryBottomSheet.md#LAYOUT_DIRECTION_LTR)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_RTL](./summary/SummaryBottomSheet.md#LAYOUT_DIRECTION_RTL)` |  |
        | `public final static int` | `[MEASURED_HEIGHT_STATE_SHIFT](./summary/SummaryBottomSheet.md#MEASURED_HEIGHT_STATE_SHIFT)` |  |
        | `public final static int` | `[MEASURED_SIZE_MASK](./summary/SummaryBottomSheet.md#MEASURED_SIZE_MASK)` |  |
        | `public final static int` | `[MEASURED_STATE_MASK](./summary/SummaryBottomSheet.md#MEASURED_STATE_MASK)` |  |
        | `public final static int` | `[MEASURED_STATE_TOO_SMALL](./summary/SummaryBottomSheet.md#MEASURED_STATE_TOO_SMALL)` |  |
        | `public final static int` | `[NOT_FOCUSABLE](./summary/SummaryBottomSheet.md#NOT_FOCUSABLE)` |  |
        | `public final static int` | `[NO_ID](./summary/SummaryBottomSheet.md#NO_ID)` |  |
        | `public final static int` | `[OVER_SCROLL_ALWAYS](./summary/SummaryBottomSheet.md#OVER_SCROLL_ALWAYS)` |  |
        | `public final static int` | `[OVER_SCROLL_IF_CONTENT_SCROLLS](./summary/SummaryBottomSheet.md#OVER_SCROLL_IF_CONTENT_SCROLLS)` |  |
        | `public final static int` | `[OVER_SCROLL_NEVER](./summary/SummaryBottomSheet.md#OVER_SCROLL_NEVER)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_DEFAULT](./summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_DEFAULT)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_HIGH](./summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_HIGH)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_LOW](./summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_LOW)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_NORMAL](./summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_NORMAL)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_NO_PREFERENCE](./summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_NO_PREFERENCE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION](./summary/SummaryBottomSheet.md#ROTATION)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION_X](./summary/SummaryBottomSheet.md#ROTATION_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION_Y](./summary/SummaryBottomSheet.md#ROTATION_Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[SCALE_X](./summary/SummaryBottomSheet.md#SCALE_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[SCALE_Y](./summary/SummaryBottomSheet.md#SCALE_Y)` |  |
        | `public final static int` | `[SCREEN_STATE_OFF](./summary/SummaryBottomSheet.md#SCREEN_STATE_OFF)` |  |
        | `public final static int` | `[SCREEN_STATE_ON](./summary/SummaryBottomSheet.md#SCREEN_STATE_ON)` |  |
        | `public final static int` | `[SCROLLBARS_INSIDE_INSET](./summary/SummaryBottomSheet.md#SCROLLBARS_INSIDE_INSET)` |  |
        | `public final static int` | `[SCROLLBARS_INSIDE_OVERLAY](./summary/SummaryBottomSheet.md#SCROLLBARS_INSIDE_OVERLAY)` |  |
        | `public final static int` | `[SCROLLBARS_OUTSIDE_INSET](./summary/SummaryBottomSheet.md#SCROLLBARS_OUTSIDE_INSET)` |  |
        | `public final static int` | `[SCROLLBARS_OUTSIDE_OVERLAY](./summary/SummaryBottomSheet.md#SCROLLBARS_OUTSIDE_OVERLAY)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_DEFAULT](./summary/SummaryBottomSheet.md#SCROLLBAR_POSITION_DEFAULT)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_LEFT](./summary/SummaryBottomSheet.md#SCROLLBAR_POSITION_LEFT)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_RIGHT](./summary/SummaryBottomSheet.md#SCROLLBAR_POSITION_RIGHT)` |  |
        | `public final static int` | `[SCROLL_AXIS_HORIZONTAL](./summary/SummaryBottomSheet.md#SCROLL_AXIS_HORIZONTAL)` |  |
        | `public final static int` | `[SCROLL_AXIS_NONE](./summary/SummaryBottomSheet.md#SCROLL_AXIS_NONE)` |  |
        | `public final static int` | `[SCROLL_AXIS_VERTICAL](./summary/SummaryBottomSheet.md#SCROLL_AXIS_VERTICAL)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_AUTO](./summary/SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_AUTO)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_EXCLUDE](./summary/SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_EXCLUDE)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_EXCLUDE_DESCENDANTS](./summary/SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_INCLUDE](./summary/SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_INCLUDE)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_BOTTOM](./summary/SummaryBottomSheet.md#SCROLL_INDICATOR_BOTTOM)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_END](./summary/SummaryBottomSheet.md#SCROLL_INDICATOR_END)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_LEFT](./summary/SummaryBottomSheet.md#SCROLL_INDICATOR_LEFT)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_RIGHT](./summary/SummaryBottomSheet.md#SCROLL_INDICATOR_RIGHT)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_START](./summary/SummaryBottomSheet.md#SCROLL_INDICATOR_START)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_TOP](./summary/SummaryBottomSheet.md#SCROLL_INDICATOR_TOP)` |  |
        | `public final static int` | `[SOUND_EFFECTS_ENABLED](./summary/SummaryBottomSheet.md#SOUND_EFFECTS_ENABLED)` |  |
        | `public final static int` | `[STATUS_BAR_HIDDEN](./summary/SummaryBottomSheet.md#STATUS_BAR_HIDDEN)` |  |
        | `public final static int` | `[STATUS_BAR_VISIBLE](./summary/SummaryBottomSheet.md#STATUS_BAR_VISIBLE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_FULLSCREEN](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_FULLSCREEN)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_HIDE_NAVIGATION](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_HIDE_NAVIGATION)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_IMMERSIVE](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_IMMERSIVE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_IMMERSIVE_STICKY](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_IMMERSIVE_STICKY)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_STABLE](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_STABLE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LIGHT_STATUS_BAR](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LIGHT_STATUS_BAR)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LOW_PROFILE](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LOW_PROFILE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_VISIBLE](./summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_VISIBLE)` |  |
        | `public final static int` | `[SYSTEM_UI_LAYOUT_FLAGS](./summary/SummaryBottomSheet.md#SYSTEM_UI_LAYOUT_FLAGS)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_CENTER](./summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_CENTER)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_GRAVITY](./summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_GRAVITY)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_INHERIT](./summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_INHERIT)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_TEXT_END](./summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_TEXT_END)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_TEXT_START](./summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_TEXT_START)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_VIEW_END](./summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_VIEW_END)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_VIEW_START](./summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_VIEW_START)` |  |
        | `public final static int` | `[TEXT_DIRECTION_ANY_RTL](./summary/SummaryBottomSheet.md#TEXT_DIRECTION_ANY_RTL)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG](./summary/SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG_LTR](./summary/SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG_LTR)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG_RTL](./summary/SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG_RTL)` |  |
        | `public final static int` | `[TEXT_DIRECTION_INHERIT](./summary/SummaryBottomSheet.md#TEXT_DIRECTION_INHERIT)` |  |
        | `public final static int` | `[TEXT_DIRECTION_LOCALE](./summary/SummaryBottomSheet.md#TEXT_DIRECTION_LOCALE)` |  |
        | `public final static int` | `[TEXT_DIRECTION_LTR](./summary/SummaryBottomSheet.md#TEXT_DIRECTION_LTR)` |  |
        | `public final static int` | `[TEXT_DIRECTION_RTL](./summary/SummaryBottomSheet.md#TEXT_DIRECTION_RTL)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_X](./summary/SummaryBottomSheet.md#TRANSLATION_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_Y](./summary/SummaryBottomSheet.md#TRANSLATION_Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_Z](./summary/SummaryBottomSheet.md#TRANSLATION_Z)` |  |
        | `public final static int` | `[VISIBLE](./summary/SummaryBottomSheet.md#VISIBLE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[X](./summary/SummaryBottomSheet.md#X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[Y](./summary/SummaryBottomSheet.md#Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[Z](./summary/SummaryBottomSheet.md#Z)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationView](#NavigationView\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |
        | `[NavigationView](#NavigationView\(android.content.Context,android.util.AttributeSet\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [AttributeSet](https://developer.android.com/reference/kotlin/android/util/AttributeSet.html) attrs)` |  |
        | `[NavigationView](#NavigationView\(android.content.Context,android.util.AttributeSet,int\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [AttributeSet](https://developer.android.com/reference/kotlin/android/util/AttributeSet.html) attrs, int defStyleAttr)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[ArrivalBottomSheet](./arrival/ArrivalBottomSheet.md)` | `[getArrivalBottomSheet](./NavigationView.md#getArrivalBottomSheet\(\))()` |  |
        | `[CancelBottomSheet](./cancel/CancelBottomSheet.md)` | `[getCancelBottomSheet](./NavigationView.md#getCancelBottomSheet\(\))()` |  |
        | `void` | `[onInstructionListVisibilityChanged](./NavigationView.md#onInstructionListVisibilityChanged\(boolean\))(boolean visible)` | Triggered when the instruction list is shown or hidden. |
        | `void` | `[onCreate](./NavigationView.md#onCreate\(android.os.Bundle\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` | Uses savedInstanceState as a cue to restore state (if not null). |
        | `void` | `[onLowMemory](./NavigationView.md#onLowMemory\(\))()` | Low memory must be reported so the MapView can react appropriately. |
        | `boolean` | `[onBackPressed](./NavigationView.md#onBackPressed\(\))()` | If the instruction list is showing and onBackPressed is called, hide the instruction list and do not hide the activity or fragment. |
        | `void` | `[onSaveInstanceState](./NavigationView.md#onSaveInstanceState\(android.os.Bundle\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) outState)` | Used to store the bottomsheet state and re-center button visibility. |
        | `void` | `[onRestoreInstanceState](./NavigationView.md#onRestoreInstanceState\(android.os.Bundle\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) savedInstanceState)` | Used to restore the bottomsheet state and re-center button visibility. |
        | `void` | `[onStart](./NavigationView.md#onStart\(\))()` |  |
        | `void` | `[onResume](./NavigationView.md#onResume\(\))()` |  |
        | `void` | `[onPause](./NavigationView.md#onPause\(\))()` |  |
        | `void` | `[onStop](./NavigationView.md#onStop\(\))()` |  |
        | `void` | `[cleanup](./NavigationView.md#cleanup\(\))()` |  |
        | `void` | `[afterNavigation](./NavigationView.md#afterNavigation\(\))()` |  |
        | `void` | `[onDestroy](./NavigationView.md#onDestroy\(\))()` | Called to ensure the MapView is destroyed properly. |
        | `[Lifecycle](https://developer.android.com/reference/kotlin/androidx/lifecycle/Lifecycle.html)` | `[getLifecycle](./NavigationView.md#getLifecycle\(\))()` |  |
        | `void` | `[onMapReady](./NavigationView.md#onMapReady\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() TrimbleMapsMap trimbleMapsMap)` | Fired after the map is ready, this is our cue to finish setting up the rest of the plugins / location engine. |
        | `void` | `[setSummaryBehaviorState](./NavigationView.md#setSummaryBehaviorState\(int\))(int state)` |  |
        | `void` | `[setSummaryBehaviorHideable](./NavigationView.md#setSummaryBehaviorHideable\(boolean\))(boolean isHideable)` |  |
        | `boolean` | `[isSummaryBottomSheetHidden](./NavigationView.md#isSummaryBottomSheetHidden\(\))()` |  |
        | `void` | `[resetCameraPosition](./NavigationView.md#resetCameraPosition\(\))()` |  |
        | `void` | `[showRecenterBtn](./NavigationView.md#showRecenterBtn\(\))()` |  |
        | `void` | `[hideRecenterBtn](./NavigationView.md#hideRecenterBtn\(\))()` |  |
        | `boolean` | `[isRecenterButtonVisible](./NavigationView.md#isRecenterButtonVisible\(\))()` |  |
        | `void` | `[showCancelNavigationBtn](./NavigationView.md#showCancelNavigationBtn\(\))()` |  |
        | `void` | `[hideCancelNavigationBtn](./NavigationView.md#hideCancelNavigationBtn\(\))()` |  |
        | `void` | `[showSearchButton](./NavigationView.md#showSearchButton\(\))()` |  |
        | `void` | `[hideSearchButton](./NavigationView.md#hideSearchButton\(\))()` |  |
        | `void` | `[showTripPreviewButton](./NavigationView.md#showTripPreviewButton\(\))()` |  |
        | `void` | `[hideTripPreviewButton](./NavigationView.md#hideTripPreviewButton\(\))()` |  |
        | `void` | `[showButtons](./NavigationView.md#showButtons\(\))()` |  |
        | `void` | `[hideButtons](./NavigationView.md#hideButtons\(\))()` |  |
        | `boolean` | `[isLandscape](./NavigationView.md#isLandscape\(\))()` |  |
        | `void` | `[show2d3dBtn](./NavigationView.md#show2d3dBtn\(\))()` |  |
        | `void` | `[hide2d3dBtn](./NavigationView.md#hide2d3dBtn\(\))()` |  |
        | `void` | `[showSoundButton](./NavigationView.md#showSoundButton\(\))()` |  |
        | `void` | `[hideSoundButton](./NavigationView.md#hideSoundButton\(\))()` |  |
        | `boolean` | `[isCancelNavigationButtonVisible](./NavigationView.md#isCancelNavigationButtonVisible\(\))()` |  |
        | `void` | `[drawRoutes](./NavigationView.md#drawRoutes\(java.util.List\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute> directionsRoutes)` |  |
        | `void` | `[addMarker](./NavigationView.md#addMarker\(com.trimblemaps.geojson.Point\))(Point position)` |  |
        | `boolean` | `[isWayNameVisible](./NavigationView.md#isWayNameVisible\(\))()` | Provides the current visibility of the way name view. |
        | `void` | `[updateWayNameView](./NavigationView.md#updateWayNameView\(java.lang.String\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [String](https://developer.android.com/reference/kotlin/java/lang/String.html) wayName)` | Updates the text of the way name view below the navigation icon. |
        | `void` | `[setWayNameActive](./NavigationView.md#setWayNameActive\(boolean\))(boolean isActive)` | Set the auto-query state to provide the default way names value with [updateWaynameQueryMap](./map/NavigationTrimbleMapsMap.md#updateWaynameQueryMap\(boolean\)). |
        | `void` | `[setWayNameVisibility](./NavigationView.md#setWayNameVisibility\(boolean\))(boolean isVisible)` | Set the visibility state of the way name view. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[retrieveWayNameText](./NavigationView.md#retrieveWayNameText\(\))()` | Provides the current text of the way name view. |
        | `void` | `[takeScreenshot](./NavigationView.md#takeScreenshot\(\))()` |  |
        | `void` | `[startCamera](./NavigationView.md#startCamera\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() DirectionsRoute directionsRoute)` | Used when starting this [Activity](https://developer.android.com/reference/kotlin/android/app/Activity.html) for the first time. |
        | `void` | `[resumeCamera](./NavigationView.md#resumeCamera\(android.location.Location\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location)` | Used after configuration changes to resume the camera to the last location update from the Navigation SDK. |
        | `boolean` | `[updateCameraRouteGeometryOverview](./NavigationView.md#updateCameraRouteGeometryOverview\(\))()` |  |
        | `void` | `[onFeedbackFlowStatusChanged](./NavigationView.md#onFeedbackFlowStatusChanged\(int\))(int status)` |  |
        | `void` | `[onGuidanceViewChange](./NavigationView.md#onGuidanceViewChange\(int,int,int,int\))(int left, int top, int width, int height)` |  |
        | `void` | `[startNavigation](./NavigationView.md#startNavigation\(com.trimblemaps.navigation.ui.NavigationViewOptions\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [NavigationViewOptions](./NavigationViewOptions.md) options)` |  |
        | `void` | `[setMapStyleDay](./NavigationView.md#setMapStyleDay\(\))()` |  |
        | `void` | `[setMapStyleNight](./NavigationView.md#setMapStyleNight\(\))()` |  |
        | `void` | `[setMapStyleSatellite](./NavigationView.md#setMapStyleSatellite\(\))()` |  |
        | `void` | `[stopNavigation](./NavigationView.md#stopNavigation\(\))()` | Call this when the navigation session needs to end navigation without finishing the whole view |
        | `void` | `[onRecenterClick](./NavigationView.md#onRecenterClick\(\))()` |  |
        | `void` | `[initialize](./NavigationView.md#initialize\(com.trimblemaps.navigation.ui.OnNavigationReadyCallback\))([OnNavigationReadyCallback](./OnNavigationReadyCallback.md) onNavigationReadyCallback)` | Should be called after [onCreate](./NavigationView.md#onCreate\(android.os.Bundle\)). |
        | `void` | `[initialize](./NavigationView.md#initialize\(com.trimblemaps.navigation.ui.OnNavigationReadyCallback,com.trimblemaps.mapsdk.camera.CameraPosition\))([OnNavigationReadyCallback](./OnNavigationReadyCallback.md) onNavigationReadyCallback, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() CameraPosition initialMapCameraPosition)` | Should be called after [onCreate](./NavigationView.md#onCreate\(android.os.Bundle\)). |
        | `[NavigationTrimbleMapsMap](./map/NavigationTrimbleMapsMap.md)` | `[retrieveNavigationMap](./NavigationView.md#retrieveNavigationMap\(\))()` | Gives the ability to manipulate the map directly for anything that might not currently be supported. |
        | `TrimbleMapsNavigation` | `[retrieveNavigation](./NavigationView.md#retrieveNavigation\(\))()` | Returns the instance of TrimbleMapsNavigation powering the [NavigationView](./NavigationView.md) once navigation has started. |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<RouteProgress>` | `[retrieveRouteProgress](./NavigationView.md#retrieveRouteProgress\(\))()` |  |
        | `[NavigationButton](./NavigationButton.md)` | `[retrieveSoundButton](./NavigationView.md#retrieveSoundButton\(\))()` | Returns the sound button used for muting instructions |
        | `[Route2d3dOverviewButton](./Route2d3dOverviewButton.md)` | `[retrieveRoute2d3dOverviewBtn](./NavigationView.md#retrieveRoute2d3dOverviewBtn\(\))()` |  |
        | `FloatingActionButton` | `[retrieveTripPreviewBtn](./NavigationView.md#retrieveTripPreviewBtn\(\))()` |  |
        | `FloatingActionButton` | `[retrieveSearchBtn](./NavigationView.md#retrieveSearchBtn\(\))()` |  |
        | `[NavigationButton](./NavigationButton.md)` | `[retrieveFeedbackButton](./NavigationView.md#retrieveFeedbackButton\(\))()` | Returns the feedback button for sending feedback about navigation |
        | `[NavigationButton](./NavigationButton.md)` | `[retrieveRecenterButton](./NavigationView.md#retrieveRecenterButton\(\))()` | Returns the re-center button for recentering on current location |
        | `FloatingActionButton` | `[retrieveCancelNavigationButton](./NavigationView.md#retrieveCancelNavigationButton\(\))()` |  |
        | `[NavigationAlertView](./instruction/NavigationAlertView.md)` | `[retrieveAlertView](./NavigationView.md#retrieveAlertView\(\))()` | Returns the [NavigationAlertView](./instruction/NavigationAlertView.md) that is shown during off-route events with "Report a Problem" text. |
        | `boolean` | `[isVoiceGuidanceMuted](./NavigationView.md#isVoiceGuidanceMuted\(\))()` | Returns the state of speech player whether it is muted or unmuted |
        | `void` | `[toggleMute](./NavigationView.md#toggleMute\(\))()` | This method toggles the mute state of speech player. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[showToast](./NavigationView.md#showToast\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) message)` |  |
        | `void` | `[setOnSettingsClickListener](./NavigationView.md#setOnSettingsClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SettingsClickListener\))(SettingsClickListener listener)` |  |
        | `void` | `[onFinalDestinationArrival](./NavigationView.md#onFinalDestinationArrival\(boolean,boolean\))(boolean enableDetailedFeedbackFlowAfterTbt, boolean enableArrivalExperienceFeedback)` |  |
        | `void` | `[updateRouteViewStateCamera](./NavigationView.md#updateRouteViewStateCamera\(\))()` |  |
        | `void` | `[changeCameraTo2D](./NavigationView.md#changeCameraTo2D\(\))()` |  |
        | `void` | `[changeCameraTo3D](./NavigationView.md#changeCameraTo3D\(\))()` |  |
        | `void` | `[changeCameraToRouteOverview](./NavigationView.md#changeCameraToRouteOverview\(\))()` |  |
        | `TrimbleMapsTrip` | `[getTrip](./NavigationView.md#getTrip\(\))()` |  |
        | `void` | `[setRoutesRequestCallback](./NavigationView.md#setRoutesRequestCallback\(com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\))(RoutesRequestCallback routesRequestCallback)` |  |
        | `void` | `[setIsRunning](./NavigationView.md#setIsRunning\(boolean\))(boolean isRunning)` |  |
        | `void` | `[onMultiStopCancelNavigation](./NavigationView.md#onMultiStopCancelNavigation\(\))()` |  |
        | `void` | `[showNavigationViewButtons](./NavigationView.md#showNavigationViewButtons\(\))()` |  |
        | `void` | `[hideNavigationViewButtons](./NavigationView.md#hideNavigationViewButtons\(\))()` |  |
        | `void` | `[acceptFasterRoute](./NavigationView.md#acceptFasterRoute\(com.trimblemaps.api.directions.v1.models.DirectionsResponse\))(DirectionsResponse fasterRoutes)` |  |
        | `boolean` | `[isAnyBottomSheetShowing](./NavigationView.md#isAnyBottomSheetShowing\(\))()` |  |
        | `[Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int>` | `[getInstructionLayoutLocation](./NavigationView.md#getInstructionLayoutLocation\(\))()` |  |
        | `[Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int>` | `[getSearchButtonLocation](./NavigationView.md#getSearchButtonLocation\(\))()` |  |
        | `[Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int>` | `[getSoundButtonLocation](./NavigationView.md#getSoundButtonLocation\(\))()` |  |
        | `[Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int>` | `[getRouteViewButtonLocation](./NavigationView.md#getRouteViewButtonLocation\(\))()` |  |
        | `[Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int>` | `[getTripPreviewButtonLocation](./NavigationView.md#getTripPreviewButtonLocation\(\))()` |  |
        | `[Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int>` | `[getBottomSheetLocation](./NavigationView.md#getBottomSheetLocation\(\))()` |  |
        | `[Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int>` | `[getCancelButtonLocation](./NavigationView.md#getCancelButtonLocation\(\))()` |  |
        | `int` | `[getNavigationButtonWidth](./NavigationView.md#getNavigationButtonWidth\(\))()` |  |
        | `void` | `[setArrivalBottomSheetButtonCallback](./NavigationView.md#setArrivalBottomSheetButtonCallback\(com.trimblemaps.navigation.ui.ArrivalBottomSheetButtonCallback\))([ArrivalBottomSheetButtonCallback](./ArrivalBottomSheetButtonCallback.md) callback)` |  |
        | `void` | `[setExternalClearStopListener](./NavigationView.md#setExternalClearStopListener\(com.trimblemaps.navigation.ui.cancel.CancelBottomSheet.OnClearStopListener\))([CancelBottomSheet.OnClearStopListener](./cancel/CancelBottomSheet.OnClearStopListener.md) listener)` |  |
        | `void` | `[setIsSubscribed](./NavigationView.md#setIsSubscribed\(boolean\))(boolean isSubscribed)` |  |
        | `void` | `[setSettingDisplaySpeedLimit](./NavigationView.md#setSettingDisplaySpeedLimit\(boolean\))(boolean newSetting)` |  |
        | `void` | `[setSettingDisplaySpeedAlert](./NavigationView.md#setSettingDisplaySpeedAlert\(boolean\))(boolean newSetting)` |  |
        | `void` | `[setSettingsTheme](./NavigationView.md#setSettingsTheme\(int\))(int setting)` |  |
        | `void` | `[setDisplaySearchButton](./NavigationView.md#setDisplaySearchButton\(boolean\))(boolean visibility)` |  |

        -   ### Methods inherited from class androidx.coordinatorlayout.widget.CoordinatorLayout

            `dispatchDependentViewsChanged, doViewsOverlap, generateLayoutParams, getDependencies, getDependents, getLastWindowInsets, getNestedScrollAxes, getStatusBarBackground, isPointInChildBounds, onAttachedToWindow, onDetachedFromWindow, onDraw, onInterceptTouchEvent, onLayoutChild, onMeasureChild, onNestedFling, onNestedPreFling, onNestedPreScroll, onNestedScroll, onNestedScrollAccepted, onStartNestedScroll, onStopNestedScroll, onTouchEvent, requestChildRectangleOnScreen, requestDisallowInterceptTouchEvent, setFitsSystemWindows, setOnHierarchyChangeListener, setStatusBarBackground, setStatusBarBackgroundColor, setStatusBarBackgroundResource, setVisibility`
        -   ### Methods inherited from class android.view.ViewGroup

            `addChildrenForAccessibility, addExtraDataToAccessibilityNodeInfo, addFocusables, addKeyboardNavigationClusters, addStatesFromChildren, addTouchables, addView, bringChildToFront, childDrawableStateChanged, childHasTransientStateChanged, clearChildFocus, clearDisappearingChildren, clearFocus, dispatchApplyWindowInsets, dispatchCapturedPointerEvent, dispatchConfigurationChanged, dispatchCreateViewTranslationRequest, dispatchDisplayHint, dispatchDragEvent, dispatchDrawableHotspotChanged, dispatchFinishTemporaryDetach, dispatchKeyEvent, dispatchKeyEventPreIme, dispatchKeyShortcutEvent, dispatchPointerCaptureChanged, dispatchProvideAutofillStructure, dispatchProvideStructure, dispatchScrollCaptureSearch, dispatchSetActivated, dispatchSetSelected, dispatchStartTemporaryDetach, dispatchSystemUiVisibilityChanged, dispatchTouchEvent, dispatchTrackballEvent, dispatchUnhandledMove, dispatchWindowFocusChanged, dispatchWindowInsetsAnimationEnd, dispatchWindowInsetsAnimationPrepare, dispatchWindowInsetsAnimationProgress, dispatchWindowInsetsAnimationStart, dispatchWindowSystemUiVisiblityChanged, dispatchWindowVisibilityChanged, endViewTransition, findFocus, findOnBackInvokedDispatcherForChild, findViewsWithText, focusSearch, focusableViewAvailable, gatherTransparentRegion, getAccessibilityClassName, getChildAt, getChildCount, getChildMeasureSpec, getChildVisibleRect, getClipChildren, getClipToPadding, getDescendantFocusability, getFocusedChild, getLayoutAnimation, getLayoutAnimationListener, getLayoutMode, getLayoutTransition, getOverlay, getPersistentDrawingCache, getTouchscreenBlocksFocus, hasFocus, hasTransientState, indexOfChild, invalidateChild, invalidateChildInParent, isAlwaysDrawnWithCacheEnabled, isAnimationCacheEnabled, isLayoutSuppressed, isMotionEventSplittingEnabled, isTransitionGroup, jumpDrawablesToCurrentState, layout, notifySubtreeAccessibilityStateChanged, offsetDescendantRectToMyCoords, offsetRectIntoDescendantCoords, onDescendantInvalidated, onInterceptHoverEvent, onNestedPrePerformAccessibilityAction, onRequestSendAccessibilityEvent, onResolvePointerIcon, onViewAdded, onViewRemoved, recomputeViewAttributes, removeAllViews, removeAllViewsInLayout, removeView, removeViewAt, removeViewInLayout, removeViews, removeViewsInLayout, requestChildFocus, requestFocus, requestSendAccessibilityEvent, requestTransparentRegion, restoreDefaultFocus, scheduleLayoutAnimation, setAddStatesFromChildren, setAlwaysDrawnWithCacheEnabled, setAnimationCacheEnabled, setClipChildren, setClipToPadding, setDescendantFocusability, setLayoutAnimation, setLayoutAnimationListener, setLayoutMode, setLayoutTransition, setMotionEventSplittingEnabled, setPersistentDrawingCache, setTouchscreenBlocksFocus, setTransitionGroup, setWindowInsetsAnimationCallback, shouldDelayChildPressedState, showContextMenuForChild, startActionModeForChild, startLayoutAnimation, startViewTransition, suppressLayout, updateViewLayout`
        -   ### Methods inherited from class android.view.View

            `addOnAttachStateChangeListener, addOnLayoutChangeListener, addOnUnhandledKeyEventListener, animate, announceForAccessibility, autofill, bringToFront, buildDrawingCache, buildLayer, callOnClick, canResolveLayoutDirection, canResolveTextAlignment, canResolveTextDirection, canScrollHorizontally, canScrollVertically, cancelDragAndDrop, cancelLongPress, cancelPendingInputEvents, checkInputConnectionProxy, clearAnimation, clearPendingCredentialRequest, clearViewTranslationCallback, combineMeasuredStates, computeScroll, computeSystemWindowInsets, createAccessibilityNodeInfo, createContextMenu, destroyDrawingCache, dispatchGenericMotionEvent, dispatchNestedFling, dispatchNestedPreFling, dispatchNestedPrePerformAccessibilityAction, dispatchNestedPreScroll, dispatchNestedScroll, dispatchPopulateAccessibilityEvent, draw, drawableHotspotChanged, findOnBackInvokedDispatcher, findViewById, findViewWithTag, forceHasOverlappingRendering, forceLayout, generateDisplayHash, generateViewId, getAccessibilityDelegate, getAccessibilityLiveRegion, getAccessibilityNodeProvider, getAccessibilityPaneTitle, getAccessibilityTraversalAfter, getAccessibilityTraversalBefore, getAllowedHandwritingDelegatePackageName, getAllowedHandwritingDelegatorPackageName, getAlpha, getAnimation, getAnimationMatrix, getApplicationWindowToken, getAttributeResolutionStack, getAttributeSourceResourceMap, getAutofillHints, getAutofillId, getAutofillType, getAutofillValue, getBackground, getBackgroundTintBlendMode, getBackgroundTintList, getBackgroundTintMode, getBaseline, getBottom, getCameraDistance, getClipBounds, getClipBounds, getClipToOutline, getContentCaptureSession, getContentDescription, getContentSensitivity, getContext, getDefaultFocusHighlightEnabled, getDefaultSize, getDisplay, getDrawableState, getDrawingCache, getDrawingCacheBackgroundColor, getDrawingCacheQuality, getDrawingRect, getDrawingTime, getElevation, getExplicitStyle, getFilterTouchesWhenObscured, getFitsSystemWindows, getFocusable, getFocusables, getFocusedRect, getForeground, getForegroundGravity, getForegroundTintBlendMode, getForegroundTintList, getForegroundTintMode, getFrameContentVelocity, getGlobalVisibleRect, getHandler, getHandwritingBoundsOffsetBottom, getHandwritingBoundsOffsetLeft, getHandwritingBoundsOffsetRight, getHandwritingBoundsOffsetTop, getHandwritingDelegateFlags, getHandwritingDelegatorCallback, getHasOverlappingRendering, getHeight, getHitRect, getHorizontalFadingEdgeLength, getHorizontalScrollbarThumbDrawable, getHorizontalScrollbarTrackDrawable, getId, getImportantForAccessibility, getImportantForAutofill, getImportantForContentCapture, getKeepScreenOn, getKeyDispatcherState, getLabelFor, getLayerType, getLayoutDirection, getLayoutParams, getLeft, getLocalVisibleRect, getLocationInSurface, getLocationInWindow, getLocationOnScreen, getMatrix, getMeasuredHeight, getMeasuredHeightAndState, getMeasuredState, getMeasuredWidth, getMeasuredWidthAndState, getMinimumHeight, getMinimumWidth, getNextClusterForwardId, getNextFocusDownId, getNextFocusForwardId, getNextFocusLeftId, getNextFocusRightId, getNextFocusUpId, getOnFocusChangeListener, getOutlineAmbientShadowColor, getOutlineProvider, getOutlineSpotShadowColor, getOverScrollMode, getOverlay, getPaddingBottom, getPaddingEnd, getPaddingLeft, getPaddingRight, getPaddingStart, getPaddingTop, getParent, getParentForAccessibility, getPendingCredentialCallback, getPendingCredentialRequest, getPivotX, getPivotY, getPointerIcon, getPreferKeepClearRects, getReceiveContentMimeTypes, getRequestedFrameRate, getResources, getRevealOnFocusHint, getRight, getRootSurfaceControl, getRootView, getRootWindowInsets, getRotation, getRotationX, getRotationY, getScaleX, getScaleY, getScrollBarDefaultDelayBeforeFade, getScrollBarFadeDuration, getScrollBarSize, getScrollBarStyle, getScrollCaptureHint, getScrollIndicators, getScrollX, getScrollY, getSolidColor, getSourceLayoutResId, getStateDescription, getStateListAnimator, getSystemGestureExclusionRects, getSystemUiVisibility, getTag, getTextAlignment, getTextDirection, getTooltipText, getTop, getTouchDelegate, getTouchables, getTransitionAlpha, getTransitionName, getTranslationX, getTranslationY, getTranslationZ, getUniqueDrawingId, getVerticalFadingEdgeLength, getVerticalScrollbarPosition, getVerticalScrollbarThumbDrawable, getVerticalScrollbarTrackDrawable, getVerticalScrollbarWidth, getViewTranslationResponse, getViewTreeObserver, getVisibility, getWidth, getWindowId, getWindowInsetsController, getWindowSystemUiVisibility, getWindowToken, getWindowVisibility, getWindowVisibleDisplayFrame, getX, getY, getZ, hasExplicitFocusable, hasFocusable, hasNestedScrollingParent, hasOnClickListeners, hasOnLongClickListeners, hasOverlappingRendering, hasPointerCapture, hasWindowFocus, inflate, invalidate, invalidateDrawable, invalidateOutline, isAccessibilityDataSensitive, isAccessibilityFocused, isAccessibilityHeading, isActivated, isAttachedToWindow, isAutoHandwritingEnabled, isClickable, isContentSensitive, isContextClickable, isCredential, isDirty, isDrawingCacheEnabled, isDuplicateParentStateEnabled, isEnabled, isFocusable, isFocusableInTouchMode, isFocused, isFocusedByDefault, isForceDarkAllowed, isHandwritingDelegate, isHapticFeedbackEnabled, isHardwareAccelerated, isHorizontalFadingEdgeEnabled, isHorizontalScrollBarEnabled, isHovered, isImportantForAccessibility, isImportantForAutofill, isImportantForContentCapture, isInEditMode, isInLayout, isInTouchMode, isKeyboardNavigationCluster, isLaidOut, isLayoutDirectionResolved, isLayoutRequested, isLongClickable, isNestedScrollingEnabled, isOpaque, isPaddingRelative, isPivotSet, isPreferKeepClear, isPressed, isSaveEnabled, isSaveFromParentEnabled, isScreenReaderFocusable, isScrollContainer, isScrollbarFadingEnabled, isSelected, isShowingLayoutBounds, isShown, isSoundEffectsEnabled, isTemporarilyDetached, isTextAlignmentResolved, isTextDirectionResolved, isVerticalFadingEdgeEnabled, isVerticalScrollBarEnabled, isVisibleToUserForAutofill, keyboardNavigationClusterSearch, measure, offsetLeftAndRight, offsetTopAndBottom, onApplyWindowInsets, onCancelPendingInputEvents, onCapturedPointerEvent, onCheckIsTextEditor, onCreateInputConnection, onCreateViewTranslationRequest, onCreateVirtualViewTranslationRequests, onDragEvent, onDrawForeground, onFilterTouchEventForSecurity, onFinishTemporaryDetach, onGenericMotionEvent, onHoverChanged, onHoverEvent, onInitializeAccessibilityEvent, onInitializeAccessibilityNodeInfo, onKeyDown, onKeyLongPress, onKeyMultiple, onKeyPreIme, onKeyShortcut, onKeyUp, onPointerCaptureChange, onPopulateAccessibilityEvent, onProvideAutofillStructure, onProvideAutofillVirtualStructure, onProvideContentCaptureStructure, onProvideStructure, onProvideVirtualStructure, onReceiveContent, onRtlPropertiesChanged, onScreenStateChanged, onScrollCaptureSearch, onStartTemporaryDetach, onTrackballEvent, onViewTranslationResponse, onVirtualViewTranslationResponses, onVisibilityAggregated, onWindowFocusChanged, onWindowSystemUiVisibilityChanged, performAccessibilityAction, performClick, performContextClick, performHapticFeedback, performLongClick, performReceiveContent, playSoundEffect, post, postDelayed, postInvalidate, postInvalidateDelayed, postInvalidateOnAnimation, postOnAnimation, postOnAnimationDelayed, refreshDrawableState, releasePointerCapture, removeCallbacks, removeOnAttachStateChangeListener, removeOnLayoutChangeListener, removeOnUnhandledKeyEventListener, requestApplyInsets, requestFitSystemWindows, requestFocusFromTouch, requestLayout, requestPointerCapture, requestRectangleOnScreen, requestUnbufferedDispatch, requireViewById, resetPivot, resolveSize, resolveSizeAndState, restoreHierarchyState, saveAttributeDataForStyleable, saveHierarchyState, scheduleDrawable, scrollBy, scrollTo, sendAccessibilityEvent, sendAccessibilityEventUnchecked, setAccessibilityDataSensitive, setAccessibilityDelegate, setAccessibilityHeading, setAccessibilityLiveRegion, setAccessibilityPaneTitle, setAccessibilityTraversalAfter, setAccessibilityTraversalBefore, setActivated, setAllowClickWhenDisabled, setAllowedHandwritingDelegatePackage, setAllowedHandwritingDelegatorPackage, setAlpha, setAnimation, setAnimationMatrix, setAutoHandwritingEnabled, setAutofillHints, setAutofillId, setBackground, setBackgroundColor, setBackgroundDrawable, setBackgroundResource, setBackgroundTintBlendMode, setBackgroundTintList, setBackgroundTintMode, setBottom, setCameraDistance, setClickable, setClipBounds, setClipToOutline, setContentCaptureSession, setContentDescription, setContentSensitivity, setContextClickable, setDefaultFocusHighlightEnabled, setDrawingCacheBackgroundColor, setDrawingCacheEnabled, setDrawingCacheQuality, setDuplicateParentStateEnabled, setElevation, setEnabled, setFadingEdgeLength, setFilterTouchesWhenObscured, setFocusable, setFocusableInTouchMode, setFocusedByDefault, setForceDarkAllowed, setForeground, setForegroundGravity, setForegroundTintBlendMode, setForegroundTintList, setForegroundTintMode, setFrameContentVelocity, setHandwritingBoundsOffsets, setHandwritingDelegateFlags, setHandwritingDelegatorCallback, setHapticFeedbackEnabled, setHasTransientState, setHorizontalFadingEdgeEnabled, setHorizontalScrollBarEnabled, setHorizontalScrollbarThumbDrawable, setHorizontalScrollbarTrackDrawable, setHovered, setId, setImportantForAccessibility, setImportantForAutofill, setImportantForContentCapture, setIsCredential, setIsHandwritingDelegate, setKeepScreenOn, setKeyboardNavigationCluster, setLabelFor, setLayerPaint, setLayerType, setLayoutDirection, setLayoutParams, setLeft, setLeftTopRightBottom, setLongClickable, setMinimumHeight, setMinimumWidth, setNestedScrollingEnabled, setNextClusterForwardId, setNextFocusDownId, setNextFocusForwardId, setNextFocusLeftId, setNextFocusRightId, setNextFocusUpId, setOnApplyWindowInsetsListener, setOnCapturedPointerListener, setOnClickListener, setOnContextClickListener, setOnCreateContextMenuListener, setOnDragListener, setOnFocusChangeListener, setOnGenericMotionListener, setOnHoverListener, setOnKeyListener, setOnLongClickListener, setOnReceiveContentListener, setOnScrollChangeListener, setOnSystemUiVisibilityChangeListener, setOnTouchListener, setOutlineAmbientShadowColor, setOutlineProvider, setOutlineSpotShadowColor, setOverScrollMode, setPadding, setPaddingRelative, setPendingCredentialRequest, setPivotX, setPivotY, setPointerIcon, setPreferKeepClear, setPreferKeepClearRects, setPressed, setRenderEffect, setRequestedFrameRate, setRevealOnFocusHint, setRight, setRotation, setRotationX, setRotationY, setSaveEnabled, setSaveFromParentEnabled, setScaleX, setScaleY, setScreenReaderFocusable, setScrollBarDefaultDelayBeforeFade, setScrollBarFadeDuration, setScrollBarSize, setScrollBarStyle, setScrollCaptureCallback, setScrollCaptureHint, setScrollContainer, setScrollIndicators, setScrollX, setScrollY, setScrollbarFadingEnabled, setSelected, setSoundEffectsEnabled, setStateDescription, setStateListAnimator, setSystemGestureExclusionRects, setSystemUiVisibility, setTag, setTextAlignment, setTextDirection, setTooltipText, setTop, setTouchDelegate, setTransitionAlpha, setTransitionName, setTransitionVisibility, setTranslationX, setTranslationY, setTranslationZ, setVerticalFadingEdgeEnabled, setVerticalScrollBarEnabled, setVerticalScrollbarPosition, setVerticalScrollbarThumbDrawable, setVerticalScrollbarTrackDrawable, setViewTranslationCallback, setWillNotCacheDrawing, setWillNotDraw, setX, setY, setZ, showContextMenu, startActionMode, startAnimation, startDrag, startDragAndDrop, startNestedScroll, stopNestedScroll, toString, transformMatrixToGlobal, transformMatrixToLocal, unscheduleDrawable, updateDragShadow, willNotCacheDrawing, willNotDraw`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationView

            ```
            NavigationView(Context context)
            ```

        -   #### NavigationView

            ```
            NavigationView(Context context, AttributeSet attrs)
            ```

        -   #### NavigationView

            ```
            NavigationView(Context context, AttributeSet attrs, int defStyleAttr)
            ```

    -   ### Method Detail

        -   #### getArrivalBottomSheet

            ```
             ArrivalBottomSheet getArrivalBottomSheet()
            ```

        -   #### getCancelBottomSheet

            ```
             CancelBottomSheet getCancelBottomSheet()
            ```

        -   #### onInstructionListVisibilityChanged

            ```
             void onInstructionListVisibilityChanged(boolean visible)
            ```

            Triggered when the instruction list is shown or hidden.

            **Parameters:**

            `visible` - whether the list is shown or hidden

        -   #### onCreate

            ```
             void onCreate(@Nullable() Bundle savedInstanceState)
            ```

            Uses savedInstanceState as a cue to restore state (if not null).

            **Parameters:**

            `savedInstanceState` - to restore state if not null

        -   #### onLowMemory

            ```
             void onLowMemory()
            ```

            Low memory must be reported so the MapView can react appropriately.

        -   #### onBackPressed

            ```
             boolean onBackPressed()
            ```

            If the instruction list is showing and onBackPressed is called, hide the instruction list and do not hide the activity or fragment.

        -   #### onSaveInstanceState

            ```
             void onSaveInstanceState(@NonNull() Bundle outState)
            ```

            Used to store the bottomsheet state and re-center button visibility. As well as anything the MapView needs to store in the bundle.

            **Parameters:**

            `outState` - to store state variables

        -   #### onRestoreInstanceState

            ```
             void onRestoreInstanceState(@NonNull() Bundle savedInstanceState)
            ```

            Used to restore the bottomsheet state and re-center button visibility. As well as the MapView position prior to a configuration change.

            **Parameters:**

            `savedInstanceState` - to extract state variables

        -   #### onStart

            ```
             void onStart()
            ```

        -   #### onResume

            ```
             void onResume()
            ```

        -   #### onPause

            ```
             void onPause()
            ```

        -   #### onStop

            ```
             void onStop()
            ```

        -   #### cleanup

            ```
             void cleanup()
            ```

        -   #### afterNavigation

            ```
             void afterNavigation()
            ```

        -   #### onDestroy

            ```
             void onDestroy()
            ```

            Called to ensure the MapView is destroyed properly.

            In an [Activity](https://developer.android.com/reference/kotlin/android/app/Activity.html) this should be in onDestroy().

            In a [androidx.fragment.app.Fragment](https://developer.android.com/reference/kotlin/androidx/fragment/app/Fragment.html), this should be in [onDestroyView](https://developer.android.com/reference/kotlin/androidx/fragment/app/Fragment.html#ondestroyview).

        -   #### getLifecycle

            ```
            @NonNull() Lifecycle getLifecycle()
            ```

        -   #### onMapReady

            ```
             void onMapReady(@NonNull() TrimbleMapsMap trimbleMapsMap)
            ```

            Fired after the map is ready, this is our cue to finish setting up the rest of the plugins / location engine.

            Also, we check for launch data (coordinates or route).

            **Parameters:**

            `trimbleMapsMap` - used for route, camera, and location UI

        -   #### setSummaryBehaviorState

            ```
             void setSummaryBehaviorState(int state)
            ```

        -   #### setSummaryBehaviorHideable

            ```
             void setSummaryBehaviorHideable(boolean isHideable)
            ```

        -   #### isSummaryBottomSheetHidden

            ```
             boolean isSummaryBottomSheetHidden()
            ```

        -   #### resetCameraPosition

            ```
             void resetCameraPosition()
            ```

        -   #### showRecenterBtn

            ```
             void showRecenterBtn()
            ```

        -   #### hideRecenterBtn

            ```
             void hideRecenterBtn()
            ```

        -   #### isRecenterButtonVisible

            ```
             boolean isRecenterButtonVisible()
            ```

        -   #### showCancelNavigationBtn

            ```
             void showCancelNavigationBtn()
            ```

        -   #### hideCancelNavigationBtn

            ```
             void hideCancelNavigationBtn()
            ```

        -   #### showSearchButton

            ```
             void showSearchButton()
            ```

        -   #### hideSearchButton

            ```
             void hideSearchButton()
            ```

        -   #### showTripPreviewButton

            ```
             void showTripPreviewButton()
            ```

        -   #### hideTripPreviewButton

            ```
             void hideTripPreviewButton()
            ```

        -   #### showButtons

            ```
             void showButtons()
            ```

        -   #### hideButtons

            ```
             void hideButtons()
            ```

        -   #### isLandscape

            ```
             boolean isLandscape()
            ```

        -   #### show2d3dBtn

            ```
             void show2d3dBtn()
            ```

        -   #### hide2d3dBtn

            ```
             void hide2d3dBtn()
            ```

        -   #### showSoundButton

            ```
             void showSoundButton()
            ```

        -   #### hideSoundButton

            ```
             void hideSoundButton()
            ```

        -   #### isCancelNavigationButtonVisible

            ```
             boolean isCancelNavigationButtonVisible()
            ```

        -   #### drawRoutes

            ```
             void drawRoutes(@NonNull() List<DirectionsRoute> directionsRoutes)
            ```

        -   #### addMarker

            ```
             void addMarker(Point position)
            ```

        -   #### isWayNameVisible

            ```
             boolean isWayNameVisible()
            ```

            Provides the current visibility of the way name view.

        -   #### updateWayNameView

            ```
             void updateWayNameView(@NonNull() String wayName)
            ```

            Updates the text of the way name view below the navigation icon.

            If you'd like to use this method without being overridden by the default way names values we provide, please disabled auto-query with [updateWaynameQueryMap](./map/NavigationTrimbleMapsMap.md#updateWaynameQueryMap\(boolean\)).

            **Parameters:**

            `wayName` - to update the view

        -   #### setWayNameActive

            ```
             void setWayNameActive(boolean isActive)
            ```

            Set the auto-query state to provide the default way names value with [updateWaynameQueryMap](./map/NavigationTrimbleMapsMap.md#updateWaynameQueryMap\(boolean\)).

            **Parameters:**

            `isActive` - true if auto-query is enabled, false otherwise.

        -   #### setWayNameVisibility

            ```
             void setWayNameVisibility(boolean isVisible)
            ```

            Set the visibility state of the way name view.

            **Parameters:**

            `isVisible` - true if visible, false otherwise.

        -   #### retrieveWayNameText

            ```
            @NonNull() String retrieveWayNameText()
            ```

            Provides the current text of the way name view.

        -   #### takeScreenshot

            ```
             void takeScreenshot()
            ```

        -   #### startCamera

            ```
             void startCamera(@NonNull() DirectionsRoute directionsRoute)
            ```

            Used when starting this [Activity](https://developer.android.com/reference/kotlin/android/app/Activity.html) for the first time.

            Zooms to the beginning of the DirectionsRoute.

            **Parameters:**

            `directionsRoute` - where camera should move to

        -   #### resumeCamera

            ```
             void resumeCamera(@NonNull() Location location)
            ```

            Used after configuration changes to resume the camera to the last location update from the Navigation SDK.

            **Parameters:**

            `location` - where the camera should move to

        -   #### updateCameraRouteGeometryOverview

            ```
             boolean updateCameraRouteGeometryOverview()
            ```

        -   #### onFeedbackFlowStatusChanged

            ```
             void onFeedbackFlowStatusChanged(int status)
            ```

        -   #### onGuidanceViewChange

            ```
             void onGuidanceViewChange(int left, int top, int width, int height)
            ```

        -   #### startNavigation

            ```
             void startNavigation(@NonNull() NavigationViewOptions options)
            ```

        -   #### setMapStyleDay

            ```
             void setMapStyleDay()
            ```

        -   #### setMapStyleNight

            ```
             void setMapStyleNight()
            ```

        -   #### setMapStyleSatellite

            ```
             void setMapStyleSatellite()
            ```

        -   #### stopNavigation

            ```
             void stopNavigation()
            ```

            Call this when the navigation session needs to end navigation without finishing the whole view

        -   #### onRecenterClick

            ```
             void onRecenterClick()
            ```

        -   #### initialize

            ```
             void initialize(OnNavigationReadyCallback onNavigationReadyCallback)
            ```

            Should be called after [onCreate](./NavigationView.md#onCreate\(android.os.Bundle\)).

            This method adds the [OnNavigationReadyCallback](./OnNavigationReadyCallback.md), which will fire the ready events for this view.

            **Parameters:**

            `onNavigationReadyCallback` - to be set to this view

        -   #### initialize

            ```
             void initialize(OnNavigationReadyCallback onNavigationReadyCallback, @NonNull() CameraPosition initialMapCameraPosition)
            ```

            Should be called after [onCreate](./NavigationView.md#onCreate\(android.os.Bundle\)).

            This method adds the [OnNavigationReadyCallback](./OnNavigationReadyCallback.md), which will fire the ready events for this view.

            This method also accepts a CameraPosition that will be set as soon as the map is ready. Note, this position is ignored during a configuration change in favor of the last known map position.

            **Parameters:**

            `onNavigationReadyCallback` - to be set to this view

            `initialMapCameraPosition` - to be shown once the map is ready

        -   #### retrieveNavigationMap

            ```
            @Nullable() NavigationTrimbleMapsMap retrieveNavigationMap()
            ```

            Gives the ability to manipulate the map directly for anything that might not currently be supported. This returns null until the view is initialized.

            The [NavigationTrimbleMapsMap](./map/NavigationTrimbleMapsMap.md) gives direct access to the map UI (location marker, route, etc.).

        -   #### retrieveNavigation

            ```
            @Nullable() TrimbleMapsNavigation retrieveNavigation()
            ```

            Returns the instance of TrimbleMapsNavigation powering the [NavigationView](./NavigationView.md) once navigation has started. Will return null if navigation has not been started with [startNavigation](./NavigationView.md#startNavigation\(com.trimblemaps.navigation.ui.NavigationViewOptions\)).

        -   #### retrieveRouteProgress

            ```
             LiveData<RouteProgress> retrieveRouteProgress()
            ```

        -   #### retrieveSoundButton

            ```
             NavigationButton retrieveSoundButton()
            ```

            Returns the sound button used for muting instructions

        -   #### retrieveRoute2d3dOverviewBtn

            ```
             Route2d3dOverviewButton retrieveRoute2d3dOverviewBtn()
            ```

        -   #### retrieveTripPreviewBtn

            ```
             FloatingActionButton retrieveTripPreviewBtn()
            ```

        -   #### retrieveSearchBtn

            ```
             FloatingActionButton retrieveSearchBtn()
            ```

        -   #### retrieveFeedbackButton

            ```
             NavigationButton retrieveFeedbackButton()
            ```

            Returns the feedback button for sending feedback about navigation

        -   #### retrieveRecenterButton

            ```
             NavigationButton retrieveRecenterButton()
            ```

            Returns the re-center button for recentering on current location

        -   #### retrieveCancelNavigationButton

            ```
             FloatingActionButton retrieveCancelNavigationButton()
            ```

        -   #### retrieveAlertView

            ```
             NavigationAlertView retrieveAlertView()
            ```

            Returns the [NavigationAlertView](./instruction/NavigationAlertView.md) that is shown during off-route events with "Report a Problem" text.

        -   #### isVoiceGuidanceMuted

            ```
             boolean isVoiceGuidanceMuted()
            ```

            Returns the state of speech player whether it is muted or unmuted

        -   #### toggleMute

            ```
             void toggleMute()
            ```

            This method toggles the mute state of speech player. It also updates the UI to reflect the new state of speech player.

            Should be called after [startNavigation](./NavigationView.md#startNavigation\(com.trimblemaps.navigation.ui.NavigationViewOptions\)). Otherwise, it does nothing.

            Can check the current mute state by calling [isVoiceGuidanceMuted](./NavigationView.md#isVoiceGuidanceMuted\(\))

        -   #### showToast

            ```
             Unit showToast(String message)
            ```

        -   #### setOnSettingsClickListener

            ```
             void setOnSettingsClickListener(SettingsClickListener listener)
            ```

        -   #### onFinalDestinationArrival

            ```
             void onFinalDestinationArrival(boolean enableDetailedFeedbackFlowAfterTbt, boolean enableArrivalExperienceFeedback)
            ```

        -   #### updateRouteViewStateCamera

            ```
             void updateRouteViewStateCamera()
            ```

        -   #### changeCameraTo2D

            ```
             void changeCameraTo2D()
            ```

        -   #### changeCameraTo3D

            ```
             void changeCameraTo3D()
            ```

        -   #### changeCameraToRouteOverview

            ```
             void changeCameraToRouteOverview()
            ```

        -   #### getTrip

            ```
             TrimbleMapsTrip getTrip()
            ```

        -   #### setRoutesRequestCallback

            ```
             void setRoutesRequestCallback(RoutesRequestCallback routesRequestCallback)
            ```

        -   #### setIsRunning

            ```
             void setIsRunning(boolean isRunning)
            ```

        -   #### onMultiStopCancelNavigation

            ```
             void onMultiStopCancelNavigation()
            ```

        -   #### showNavigationViewButtons

            ```
             void showNavigationViewButtons()
            ```

        -   #### hideNavigationViewButtons

            ```
             void hideNavigationViewButtons()
            ```

        -   #### acceptFasterRoute

            ```
             void acceptFasterRoute(DirectionsResponse fasterRoutes)
            ```

        -   #### isAnyBottomSheetShowing

            ```
             boolean isAnyBottomSheetShowing()
            ```

        -   #### getInstructionLayoutLocation

            ```
             Array<int> getInstructionLayoutLocation()
            ```

        -   #### getSearchButtonLocation

            ```
             Array<int> getSearchButtonLocation()
            ```

        -   #### getSoundButtonLocation

            ```
             Array<int> getSoundButtonLocation()
            ```

        -   #### getRouteViewButtonLocation

            ```
             Array<int> getRouteViewButtonLocation()
            ```

        -   #### getTripPreviewButtonLocation

            ```
             Array<int> getTripPreviewButtonLocation()
            ```

        -   #### getBottomSheetLocation

            ```
             Array<int> getBottomSheetLocation()
            ```

        -   #### getCancelButtonLocation

            ```
             Array<int> getCancelButtonLocation()
            ```

        -   #### getNavigationButtonWidth

            ```
             int getNavigationButtonWidth()
            ```

        -   #### setArrivalBottomSheetButtonCallback

            ```
             void setArrivalBottomSheetButtonCallback(ArrivalBottomSheetButtonCallback callback)
            ```

        -   #### setExternalClearStopListener

            ```
             void setExternalClearStopListener(CancelBottomSheet.OnClearStopListener listener)
            ```

        -   #### setIsSubscribed

            ```
             void setIsSubscribed(boolean isSubscribed)
            ```

        -   #### setSettingDisplaySpeedLimit

            ```
             void setSettingDisplaySpeedLimit(boolean newSetting)
            ```

        -   #### setSettingDisplaySpeedAlert

            ```
             void setSettingDisplaySpeedAlert(boolean newSetting)
            ```

        -   #### setSettingsTheme

            ```
             void setSettingsTheme(int setting)
            ```

        -   #### setDisplaySearchButton

            ```
             void setDisplaySearchButton(boolean visibility)
            ```
