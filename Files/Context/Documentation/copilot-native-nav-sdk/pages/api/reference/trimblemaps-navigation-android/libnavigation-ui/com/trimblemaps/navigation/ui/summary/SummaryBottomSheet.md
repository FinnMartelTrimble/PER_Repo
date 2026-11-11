---
title: "SummaryBottomSheet 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/summary/SummaryBottomSheet.html"
fetched_at: "2026-11-03T23:57:24.753Z"
---

Package [com.trimblemaps.navigation.ui.summary](./package-summary.md)

## Class SummaryBottomSheet

-   **All Implemented Interfaces:**

    `android.graphics.drawable.Drawable.Callback` , `android.view.KeyEvent.Callback` , `android.view.ViewManager` , `android.view.ViewParent` , `android.view.accessibility.AccessibilityEventSource` , `androidx.lifecycle.LifecycleObserver`

    * * *

    ```
    public class SummaryBottomSheet
    extends FrameLayout implements LifecycleObserver

    ```

    A view with com.google.android.material.bottomsheet.BottomSheetBehavior that displays route summary information during navigation.

    Can be expanded / collapsed to show / hide the list of directions.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static int` | `[STYLE_DAY](./SummaryBottomSheet.md#STYLE_DAY)` |  |
        | `public final static int` | `[STYLE_NIGHT](./SummaryBottomSheet.md#STYLE_NIGHT)` |  |
        | `public final static int` | `[STYLE_SATELLITE](./SummaryBottomSheet.md#STYLE_SATELLITE)` |  |
        | `public final static int` | `[FOCUS_AFTER_DESCENDANTS](./SummaryBottomSheet.md#FOCUS_AFTER_DESCENDANTS)` |  |
        | `public final static int` | `[FOCUS_BEFORE_DESCENDANTS](./SummaryBottomSheet.md#FOCUS_BEFORE_DESCENDANTS)` |  |
        | `public final static int` | `[FOCUS_BLOCK_DESCENDANTS](./SummaryBottomSheet.md#FOCUS_BLOCK_DESCENDANTS)` |  |
        | `public final static int` | `[LAYOUT_MODE_CLIP_BOUNDS](./SummaryBottomSheet.md#LAYOUT_MODE_CLIP_BOUNDS)` |  |
        | `public final static int` | `[LAYOUT_MODE_OPTICAL_BOUNDS](./SummaryBottomSheet.md#LAYOUT_MODE_OPTICAL_BOUNDS)` |  |
        | `public final static int` | `[PERSISTENT_ALL_CACHES](./SummaryBottomSheet.md#PERSISTENT_ALL_CACHES)` |  |
        | `public final static int` | `[PERSISTENT_ANIMATION_CACHE](./SummaryBottomSheet.md#PERSISTENT_ANIMATION_CACHE)` |  |
        | `public final static int` | `[PERSISTENT_NO_CACHE](./SummaryBottomSheet.md#PERSISTENT_NO_CACHE)` |  |
        | `public final static int` | `[PERSISTENT_SCROLLING_CACHE](./SummaryBottomSheet.md#PERSISTENT_SCROLLING_CACHE)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_AUTO](./SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_AUTO)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_NO](./SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_NO)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_YES](./SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_YES)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_ASSERTIVE](./SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_ASSERTIVE)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_NONE](./SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_NONE)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_POLITE](./SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_POLITE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ALPHA](./SummaryBottomSheet.md#ALPHA)` |  |
        | `public final static int` | `[AUTOFILL_FLAG_INCLUDE_NOT_IMPORTANT_VIEWS](./SummaryBottomSheet.md#AUTOFILL_FLAG_INCLUDE_NOT_IMPORTANT_VIEWS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DATE](./SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DATE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DAY](./SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DAY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_MONTH](./SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_MONTH)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_YEAR](./SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_YEAR)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_NUMBER](./SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_NUMBER)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_SECURITY_CODE](./SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_SECURITY_CODE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_EMAIL_ADDRESS](./SummaryBottomSheet.md#AUTOFILL_HINT_EMAIL_ADDRESS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_NAME](./SummaryBottomSheet.md#AUTOFILL_HINT_NAME)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_PASSWORD](./SummaryBottomSheet.md#AUTOFILL_HINT_PASSWORD)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_PHONE](./SummaryBottomSheet.md#AUTOFILL_HINT_PHONE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_POSTAL_ADDRESS](./SummaryBottomSheet.md#AUTOFILL_HINT_POSTAL_ADDRESS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_POSTAL_CODE](./SummaryBottomSheet.md#AUTOFILL_HINT_POSTAL_CODE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_USERNAME](./SummaryBottomSheet.md#AUTOFILL_HINT_USERNAME)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_DATE](./SummaryBottomSheet.md#AUTOFILL_TYPE_DATE)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_LIST](./SummaryBottomSheet.md#AUTOFILL_TYPE_LIST)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_NONE](./SummaryBottomSheet.md#AUTOFILL_TYPE_NONE)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_TEXT](./SummaryBottomSheet.md#AUTOFILL_TYPE_TEXT)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_TOGGLE](./SummaryBottomSheet.md#AUTOFILL_TYPE_TOGGLE)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_AUTO](./SummaryBottomSheet.md#CONTENT_SENSITIVITY_AUTO)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_NOT_SENSITIVE](./SummaryBottomSheet.md#CONTENT_SENSITIVITY_NOT_SENSITIVE)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_SENSITIVE](./SummaryBottomSheet.md#CONTENT_SENSITIVITY_SENSITIVE)` |  |
        | `public final static int` | `[DRAG_FLAG_ACCESSIBILITY_ACTION](./SummaryBottomSheet.md#DRAG_FLAG_ACCESSIBILITY_ACTION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL](./SummaryBottomSheet.md#DRAG_FLAG_GLOBAL)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_PERSISTABLE_URI_PERMISSION](./SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_PERSISTABLE_URI_PERMISSION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_PREFIX_URI_PERMISSION](./SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_PREFIX_URI_PERMISSION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_SAME_APPLICATION](./SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_SAME_APPLICATION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_URI_READ](./SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_URI_READ)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_URI_WRITE](./SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_URI_WRITE)` |  |
        | `public final static int` | `[DRAG_FLAG_OPAQUE](./SummaryBottomSheet.md#DRAG_FLAG_OPAQUE)` |  |
        | `public final static int` | `[DRAG_FLAG_START_INTENT_SENDER_ON_UNHANDLED_DRAG](./SummaryBottomSheet.md#DRAG_FLAG_START_INTENT_SENDER_ON_UNHANDLED_DRAG)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_AUTO](./SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_AUTO)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_HIGH](./SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_HIGH)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_LOW](./SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_LOW)` |  |
        | `public final static int` | `[FIND_VIEWS_WITH_CONTENT_DESCRIPTION](./SummaryBottomSheet.md#FIND_VIEWS_WITH_CONTENT_DESCRIPTION)` |  |
        | `public final static int` | `[FIND_VIEWS_WITH_TEXT](./SummaryBottomSheet.md#FIND_VIEWS_WITH_TEXT)` |  |
        | `public final static int` | `[FOCUSABLE](./SummaryBottomSheet.md#FOCUSABLE)` |  |
        | `public final static int` | `[FOCUSABLES_ALL](./SummaryBottomSheet.md#FOCUSABLES_ALL)` |  |
        | `public final static int` | `[FOCUSABLES_TOUCH_MODE](./SummaryBottomSheet.md#FOCUSABLES_TOUCH_MODE)` |  |
        | `public final static int` | `[FOCUSABLE_AUTO](./SummaryBottomSheet.md#FOCUSABLE_AUTO)` |  |
        | `public final static int` | `[FOCUS_BACKWARD](./SummaryBottomSheet.md#FOCUS_BACKWARD)` |  |
        | `public final static int` | `[FOCUS_DOWN](./SummaryBottomSheet.md#FOCUS_DOWN)` |  |
        | `public final static int` | `[FOCUS_FORWARD](./SummaryBottomSheet.md#FOCUS_FORWARD)` |  |
        | `public final static int` | `[FOCUS_LEFT](./SummaryBottomSheet.md#FOCUS_LEFT)` |  |
        | `public final static int` | `[FOCUS_RIGHT](./SummaryBottomSheet.md#FOCUS_RIGHT)` |  |
        | `public final static int` | `[FOCUS_UP](./SummaryBottomSheet.md#FOCUS_UP)` |  |
        | `public final static int` | `[GONE](./SummaryBottomSheet.md#GONE)` |  |
        | `public final static int` | `[HAPTIC_FEEDBACK_ENABLED](./SummaryBottomSheet.md#HAPTIC_FEEDBACK_ENABLED)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_AUTO](./SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_NO](./SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS](./SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_YES](./SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_AUTO](./SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_NO](./SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS](./SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_YES](./SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_YES_EXCLUDE_DESCENDANTS](./SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_YES_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_AUTO](./SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_NO](./SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS](./SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_YES](./SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_YES_EXCLUDE_DESCENDANTS](./SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_YES_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[INVISIBLE](./SummaryBottomSheet.md#INVISIBLE)` |  |
        | `public final static int` | `[KEEP_SCREEN_ON](./SummaryBottomSheet.md#KEEP_SCREEN_ON)` |  |
        | `public final static int` | `[LAYER_TYPE_HARDWARE](./SummaryBottomSheet.md#LAYER_TYPE_HARDWARE)` |  |
        | `public final static int` | `[LAYER_TYPE_NONE](./SummaryBottomSheet.md#LAYER_TYPE_NONE)` |  |
        | `public final static int` | `[LAYER_TYPE_SOFTWARE](./SummaryBottomSheet.md#LAYER_TYPE_SOFTWARE)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_INHERIT](./SummaryBottomSheet.md#LAYOUT_DIRECTION_INHERIT)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_LOCALE](./SummaryBottomSheet.md#LAYOUT_DIRECTION_LOCALE)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_LTR](./SummaryBottomSheet.md#LAYOUT_DIRECTION_LTR)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_RTL](./SummaryBottomSheet.md#LAYOUT_DIRECTION_RTL)` |  |
        | `public final static int` | `[MEASURED_HEIGHT_STATE_SHIFT](./SummaryBottomSheet.md#MEASURED_HEIGHT_STATE_SHIFT)` |  |
        | `public final static int` | `[MEASURED_SIZE_MASK](./SummaryBottomSheet.md#MEASURED_SIZE_MASK)` |  |
        | `public final static int` | `[MEASURED_STATE_MASK](./SummaryBottomSheet.md#MEASURED_STATE_MASK)` |  |
        | `public final static int` | `[MEASURED_STATE_TOO_SMALL](./SummaryBottomSheet.md#MEASURED_STATE_TOO_SMALL)` |  |
        | `public final static int` | `[NOT_FOCUSABLE](./SummaryBottomSheet.md#NOT_FOCUSABLE)` |  |
        | `public final static int` | `[NO_ID](./SummaryBottomSheet.md#NO_ID)` |  |
        | `public final static int` | `[OVER_SCROLL_ALWAYS](./SummaryBottomSheet.md#OVER_SCROLL_ALWAYS)` |  |
        | `public final static int` | `[OVER_SCROLL_IF_CONTENT_SCROLLS](./SummaryBottomSheet.md#OVER_SCROLL_IF_CONTENT_SCROLLS)` |  |
        | `public final static int` | `[OVER_SCROLL_NEVER](./SummaryBottomSheet.md#OVER_SCROLL_NEVER)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_DEFAULT](./SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_DEFAULT)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_HIGH](./SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_HIGH)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_LOW](./SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_LOW)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_NORMAL](./SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_NORMAL)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_NO_PREFERENCE](./SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_NO_PREFERENCE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION](./SummaryBottomSheet.md#ROTATION)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION_X](./SummaryBottomSheet.md#ROTATION_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION_Y](./SummaryBottomSheet.md#ROTATION_Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[SCALE_X](./SummaryBottomSheet.md#SCALE_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[SCALE_Y](./SummaryBottomSheet.md#SCALE_Y)` |  |
        | `public final static int` | `[SCREEN_STATE_OFF](./SummaryBottomSheet.md#SCREEN_STATE_OFF)` |  |
        | `public final static int` | `[SCREEN_STATE_ON](./SummaryBottomSheet.md#SCREEN_STATE_ON)` |  |
        | `public final static int` | `[SCROLLBARS_INSIDE_INSET](./SummaryBottomSheet.md#SCROLLBARS_INSIDE_INSET)` |  |
        | `public final static int` | `[SCROLLBARS_INSIDE_OVERLAY](./SummaryBottomSheet.md#SCROLLBARS_INSIDE_OVERLAY)` |  |
        | `public final static int` | `[SCROLLBARS_OUTSIDE_INSET](./SummaryBottomSheet.md#SCROLLBARS_OUTSIDE_INSET)` |  |
        | `public final static int` | `[SCROLLBARS_OUTSIDE_OVERLAY](./SummaryBottomSheet.md#SCROLLBARS_OUTSIDE_OVERLAY)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_DEFAULT](./SummaryBottomSheet.md#SCROLLBAR_POSITION_DEFAULT)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_LEFT](./SummaryBottomSheet.md#SCROLLBAR_POSITION_LEFT)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_RIGHT](./SummaryBottomSheet.md#SCROLLBAR_POSITION_RIGHT)` |  |
        | `public final static int` | `[SCROLL_AXIS_HORIZONTAL](./SummaryBottomSheet.md#SCROLL_AXIS_HORIZONTAL)` |  |
        | `public final static int` | `[SCROLL_AXIS_NONE](./SummaryBottomSheet.md#SCROLL_AXIS_NONE)` |  |
        | `public final static int` | `[SCROLL_AXIS_VERTICAL](./SummaryBottomSheet.md#SCROLL_AXIS_VERTICAL)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_AUTO](./SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_AUTO)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_EXCLUDE](./SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_EXCLUDE)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_EXCLUDE_DESCENDANTS](./SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_INCLUDE](./SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_INCLUDE)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_BOTTOM](./SummaryBottomSheet.md#SCROLL_INDICATOR_BOTTOM)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_END](./SummaryBottomSheet.md#SCROLL_INDICATOR_END)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_LEFT](./SummaryBottomSheet.md#SCROLL_INDICATOR_LEFT)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_RIGHT](./SummaryBottomSheet.md#SCROLL_INDICATOR_RIGHT)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_START](./SummaryBottomSheet.md#SCROLL_INDICATOR_START)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_TOP](./SummaryBottomSheet.md#SCROLL_INDICATOR_TOP)` |  |
        | `public final static int` | `[SOUND_EFFECTS_ENABLED](./SummaryBottomSheet.md#SOUND_EFFECTS_ENABLED)` |  |
        | `public final static int` | `[STATUS_BAR_HIDDEN](./SummaryBottomSheet.md#STATUS_BAR_HIDDEN)` |  |
        | `public final static int` | `[STATUS_BAR_VISIBLE](./SummaryBottomSheet.md#STATUS_BAR_VISIBLE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_FULLSCREEN](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_FULLSCREEN)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_HIDE_NAVIGATION](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_HIDE_NAVIGATION)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_IMMERSIVE](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_IMMERSIVE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_IMMERSIVE_STICKY](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_IMMERSIVE_STICKY)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_STABLE](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_STABLE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LIGHT_STATUS_BAR](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_LIGHT_STATUS_BAR)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LOW_PROFILE](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_LOW_PROFILE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_VISIBLE](./SummaryBottomSheet.md#SYSTEM_UI_FLAG_VISIBLE)` |  |
        | `public final static int` | `[SYSTEM_UI_LAYOUT_FLAGS](./SummaryBottomSheet.md#SYSTEM_UI_LAYOUT_FLAGS)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_CENTER](./SummaryBottomSheet.md#TEXT_ALIGNMENT_CENTER)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_GRAVITY](./SummaryBottomSheet.md#TEXT_ALIGNMENT_GRAVITY)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_INHERIT](./SummaryBottomSheet.md#TEXT_ALIGNMENT_INHERIT)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_TEXT_END](./SummaryBottomSheet.md#TEXT_ALIGNMENT_TEXT_END)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_TEXT_START](./SummaryBottomSheet.md#TEXT_ALIGNMENT_TEXT_START)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_VIEW_END](./SummaryBottomSheet.md#TEXT_ALIGNMENT_VIEW_END)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_VIEW_START](./SummaryBottomSheet.md#TEXT_ALIGNMENT_VIEW_START)` |  |
        | `public final static int` | `[TEXT_DIRECTION_ANY_RTL](./SummaryBottomSheet.md#TEXT_DIRECTION_ANY_RTL)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG](./SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG_LTR](./SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG_LTR)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG_RTL](./SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG_RTL)` |  |
        | `public final static int` | `[TEXT_DIRECTION_INHERIT](./SummaryBottomSheet.md#TEXT_DIRECTION_INHERIT)` |  |
        | `public final static int` | `[TEXT_DIRECTION_LOCALE](./SummaryBottomSheet.md#TEXT_DIRECTION_LOCALE)` |  |
        | `public final static int` | `[TEXT_DIRECTION_LTR](./SummaryBottomSheet.md#TEXT_DIRECTION_LTR)` |  |
        | `public final static int` | `[TEXT_DIRECTION_RTL](./SummaryBottomSheet.md#TEXT_DIRECTION_RTL)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_X](./SummaryBottomSheet.md#TRANSLATION_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_Y](./SummaryBottomSheet.md#TRANSLATION_Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_Z](./SummaryBottomSheet.md#TRANSLATION_Z)` |  |
        | `public final static int` | `[VISIBLE](./SummaryBottomSheet.md#VISIBLE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[X](./SummaryBottomSheet.md#X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[Y](./SummaryBottomSheet.md#Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[Z](./SummaryBottomSheet.md#Z)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[SummaryBottomSheet](#SummaryBottomSheet\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |
        | `[SummaryBottomSheet](#SummaryBottomSheet\(android.content.Context,android.util.AttributeSet\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [AttributeSet](https://developer.android.com/reference/kotlin/android/util/AttributeSet.html) attrs)` |  |
        | `[SummaryBottomSheet](#SummaryBottomSheet\(android.content.Context,android.util.AttributeSet,int\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [AttributeSet](https://developer.android.com/reference/kotlin/android/util/AttributeSet.html) attrs, int defStyleAttr)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `void` | `[initButtons](./SummaryBottomSheet.md#initButtons\(com.trimblemaps.navigation.ui.instruction.InstructionView,com.trimblemaps.navigation.ui.map.NavigationTrimbleMapsMap\))([InstructionView](../instruction/InstructionView.md) instructionView, [NavigationTrimbleMapsMap](../map/NavigationTrimbleMapsMap.md) navigationTrimbleMapsMap)` |  |
        | `void` | `[subscribe](./SummaryBottomSheet.md#subscribe\(androidx.lifecycle.LifecycleOwner,com.trimblemaps.navigation.ui.NavigationViewModel\))([LifecycleOwner](https://developer.android.com/reference/kotlin/androidx/lifecycle/LifecycleOwner.html) owner, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [NavigationViewModel](../NavigationViewModel.md) navigationViewModel)` | Subscribes to a [NavigationViewModel](../NavigationViewModel.md) for updates from [androidx.lifecycle.LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html). |
        | `void` | `[unsubscribe](./SummaryBottomSheet.md#unsubscribe\(\))()` | Unsubscribes [NavigationViewModel](../NavigationViewModel.md)[androidx.lifecycle.LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html) objects previously added in [subscribe](./SummaryBottomSheet.md#subscribe\(androidx.lifecycle.LifecycleOwner,com.trimblemaps.navigation.ui.NavigationViewModel\)) by removing the observers of the [LifecycleOwner](https://developer.android.com/reference/kotlin/androidx/lifecycle/LifecycleOwner.html) when parent view is destroyed |
        | `void` | `[update](./SummaryBottomSheet.md#update\(com.trimblemaps.navigation.base.trip.model.RouteProgress\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() RouteProgress routeProgress)` | Called in RouteProgressObserver, creates a new model and then uses it to update the views. |
        | `void` | `[showRerouteState](./SummaryBottomSheet.md#showRerouteState\(\))()` | Shows the reroute progress bar and clears current text views. |
        | `void` | `[hideRerouteState](./SummaryBottomSheet.md#hideRerouteState\(\))()` | Hides the reroute progress bar and sets rerouting state to false to text will begin updating again. |
        | `void` | `[setTimeFormat](./SummaryBottomSheet.md#setTimeFormat\(int\))(int type)` | Sets the time format type to use |
        | `void` | `[setOnSettingsClickListener](./SummaryBottomSheet.md#setOnSettingsClickListener\(com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.SettingsClickListener\))(SettingsClickListener listener)` |  |
        | `void` | `[setStyleDay](./SummaryBottomSheet.md#setStyleDay\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(TrimbleMapsMap trimbleMapsMap)` |  |
        | `void` | `[setStyleNight](./SummaryBottomSheet.md#setStyleNight\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(TrimbleMapsMap trimbleMapsMap)` |  |
        | `void` | `[setStyleSatellite](./SummaryBottomSheet.md#setStyleSatellite\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(TrimbleMapsMap trimbleMapsMap)` |  |
        | `int` | `[getSelectedMapStyle](./SummaryBottomSheet.md#getSelectedMapStyle\(\))()` |  |
        | `void` | `[setMapStyleButton](./SummaryBottomSheet.md#setMapStyleButton\(\))()` |  |
        | `void` | `[setDistanceFormatter](./SummaryBottomSheet.md#setDistanceFormatter\(com.trimblemaps.navigation.base.formatter.DistanceFormatter\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() DistanceFormatter distanceFormatter)` | Sets the distance formatter |

        -   ### Methods inherited from class android.widget.FrameLayout

            `generateLayoutParams, getAccessibilityClassName, getConsiderGoneChildrenWhenMeasuring, getMeasureAllChildren, setForegroundGravity, setMeasureAllChildren, shouldDelayChildPressedState`
        -   ### Methods inherited from class android.view.ViewGroup

            `addChildrenForAccessibility, addExtraDataToAccessibilityNodeInfo, addFocusables, addKeyboardNavigationClusters, addStatesFromChildren, addTouchables, addView, bringChildToFront, childDrawableStateChanged, childHasTransientStateChanged, clearChildFocus, clearDisappearingChildren, clearFocus, dispatchApplyWindowInsets, dispatchCapturedPointerEvent, dispatchConfigurationChanged, dispatchCreateViewTranslationRequest, dispatchDisplayHint, dispatchDragEvent, dispatchDrawableHotspotChanged, dispatchFinishTemporaryDetach, dispatchKeyEvent, dispatchKeyEventPreIme, dispatchKeyShortcutEvent, dispatchPointerCaptureChanged, dispatchProvideAutofillStructure, dispatchProvideStructure, dispatchScrollCaptureSearch, dispatchSetActivated, dispatchSetSelected, dispatchStartTemporaryDetach, dispatchSystemUiVisibilityChanged, dispatchTouchEvent, dispatchTrackballEvent, dispatchUnhandledMove, dispatchWindowFocusChanged, dispatchWindowInsetsAnimationEnd, dispatchWindowInsetsAnimationPrepare, dispatchWindowInsetsAnimationProgress, dispatchWindowInsetsAnimationStart, dispatchWindowSystemUiVisiblityChanged, dispatchWindowVisibilityChanged, endViewTransition, findFocus, findOnBackInvokedDispatcherForChild, findViewsWithText, focusSearch, focusableViewAvailable, gatherTransparentRegion, getChildAt, getChildCount, getChildMeasureSpec, getChildVisibleRect, getClipChildren, getClipToPadding, getDescendantFocusability, getFocusedChild, getLayoutAnimation, getLayoutAnimationListener, getLayoutMode, getLayoutTransition, getNestedScrollAxes, getOverlay, getPersistentDrawingCache, getTouchscreenBlocksFocus, hasFocus, hasTransientState, indexOfChild, invalidateChild, invalidateChildInParent, isAlwaysDrawnWithCacheEnabled, isAnimationCacheEnabled, isLayoutSuppressed, isMotionEventSplittingEnabled, isTransitionGroup, jumpDrawablesToCurrentState, layout, notifySubtreeAccessibilityStateChanged, offsetDescendantRectToMyCoords, offsetRectIntoDescendantCoords, onDescendantInvalidated, onInterceptHoverEvent, onInterceptTouchEvent, onNestedFling, onNestedPreFling, onNestedPrePerformAccessibilityAction, onNestedPreScroll, onNestedScroll, onNestedScrollAccepted, onRequestSendAccessibilityEvent, onResolvePointerIcon, onStartNestedScroll, onStopNestedScroll, onViewAdded, onViewRemoved, recomputeViewAttributes, removeAllViews, removeAllViewsInLayout, removeView, removeViewAt, removeViewInLayout, removeViews, removeViewsInLayout, requestChildFocus, requestChildRectangleOnScreen, requestDisallowInterceptTouchEvent, requestFocus, requestSendAccessibilityEvent, requestTransparentRegion, restoreDefaultFocus, scheduleLayoutAnimation, setAddStatesFromChildren, setAlwaysDrawnWithCacheEnabled, setAnimationCacheEnabled, setClipChildren, setClipToPadding, setDescendantFocusability, setLayoutAnimation, setLayoutAnimationListener, setLayoutMode, setLayoutTransition, setMotionEventSplittingEnabled, setOnHierarchyChangeListener, setPersistentDrawingCache, setTouchscreenBlocksFocus, setTransitionGroup, setWindowInsetsAnimationCallback, showContextMenuForChild, startActionModeForChild, startLayoutAnimation, startViewTransition, suppressLayout, updateViewLayout`
        -   ### Methods inherited from class android.view.View

            `addOnAttachStateChangeListener, addOnLayoutChangeListener, addOnUnhandledKeyEventListener, animate, announceForAccessibility, autofill, bringToFront, buildDrawingCache, buildLayer, callOnClick, canResolveLayoutDirection, canResolveTextAlignment, canResolveTextDirection, canScrollHorizontally, canScrollVertically, cancelDragAndDrop, cancelLongPress, cancelPendingInputEvents, checkInputConnectionProxy, clearAnimation, clearPendingCredentialRequest, clearViewTranslationCallback, combineMeasuredStates, computeScroll, computeSystemWindowInsets, createAccessibilityNodeInfo, createContextMenu, destroyDrawingCache, dispatchGenericMotionEvent, dispatchNestedFling, dispatchNestedPreFling, dispatchNestedPrePerformAccessibilityAction, dispatchNestedPreScroll, dispatchNestedScroll, dispatchPopulateAccessibilityEvent, draw, drawableHotspotChanged, findOnBackInvokedDispatcher, findViewById, findViewWithTag, forceHasOverlappingRendering, forceLayout, generateDisplayHash, generateViewId, getAccessibilityDelegate, getAccessibilityLiveRegion, getAccessibilityNodeProvider, getAccessibilityPaneTitle, getAccessibilityTraversalAfter, getAccessibilityTraversalBefore, getAllowedHandwritingDelegatePackageName, getAllowedHandwritingDelegatorPackageName, getAlpha, getAnimation, getAnimationMatrix, getApplicationWindowToken, getAttributeResolutionStack, getAttributeSourceResourceMap, getAutofillHints, getAutofillId, getAutofillType, getAutofillValue, getBackground, getBackgroundTintBlendMode, getBackgroundTintList, getBackgroundTintMode, getBaseline, getBottom, getCameraDistance, getClipBounds, getClipBounds, getClipToOutline, getContentCaptureSession, getContentDescription, getContentSensitivity, getContext, getDefaultFocusHighlightEnabled, getDefaultSize, getDisplay, getDrawableState, getDrawingCache, getDrawingCacheBackgroundColor, getDrawingCacheQuality, getDrawingRect, getDrawingTime, getElevation, getExplicitStyle, getFilterTouchesWhenObscured, getFitsSystemWindows, getFocusable, getFocusables, getFocusedRect, getForeground, getForegroundGravity, getForegroundTintBlendMode, getForegroundTintList, getForegroundTintMode, getFrameContentVelocity, getGlobalVisibleRect, getHandler, getHandwritingBoundsOffsetBottom, getHandwritingBoundsOffsetLeft, getHandwritingBoundsOffsetRight, getHandwritingBoundsOffsetTop, getHandwritingDelegateFlags, getHandwritingDelegatorCallback, getHasOverlappingRendering, getHeight, getHitRect, getHorizontalFadingEdgeLength, getHorizontalScrollbarThumbDrawable, getHorizontalScrollbarTrackDrawable, getId, getImportantForAccessibility, getImportantForAutofill, getImportantForContentCapture, getKeepScreenOn, getKeyDispatcherState, getLabelFor, getLayerType, getLayoutDirection, getLayoutParams, getLeft, getLocalVisibleRect, getLocationInSurface, getLocationInWindow, getLocationOnScreen, getMatrix, getMeasuredHeight, getMeasuredHeightAndState, getMeasuredState, getMeasuredWidth, getMeasuredWidthAndState, getMinimumHeight, getMinimumWidth, getNextClusterForwardId, getNextFocusDownId, getNextFocusForwardId, getNextFocusLeftId, getNextFocusRightId, getNextFocusUpId, getOnFocusChangeListener, getOutlineAmbientShadowColor, getOutlineProvider, getOutlineSpotShadowColor, getOverScrollMode, getOverlay, getPaddingBottom, getPaddingEnd, getPaddingLeft, getPaddingRight, getPaddingStart, getPaddingTop, getParent, getParentForAccessibility, getPendingCredentialCallback, getPendingCredentialRequest, getPivotX, getPivotY, getPointerIcon, getPreferKeepClearRects, getReceiveContentMimeTypes, getRequestedFrameRate, getResources, getRevealOnFocusHint, getRight, getRootSurfaceControl, getRootView, getRootWindowInsets, getRotation, getRotationX, getRotationY, getScaleX, getScaleY, getScrollBarDefaultDelayBeforeFade, getScrollBarFadeDuration, getScrollBarSize, getScrollBarStyle, getScrollCaptureHint, getScrollIndicators, getScrollX, getScrollY, getSolidColor, getSourceLayoutResId, getStateDescription, getStateListAnimator, getSystemGestureExclusionRects, getSystemUiVisibility, getTag, getTextAlignment, getTextDirection, getTooltipText, getTop, getTouchDelegate, getTouchables, getTransitionAlpha, getTransitionName, getTranslationX, getTranslationY, getTranslationZ, getUniqueDrawingId, getVerticalFadingEdgeLength, getVerticalScrollbarPosition, getVerticalScrollbarThumbDrawable, getVerticalScrollbarTrackDrawable, getVerticalScrollbarWidth, getViewTranslationResponse, getViewTreeObserver, getVisibility, getWidth, getWindowId, getWindowInsetsController, getWindowSystemUiVisibility, getWindowToken, getWindowVisibility, getWindowVisibleDisplayFrame, getX, getY, getZ, hasExplicitFocusable, hasFocusable, hasNestedScrollingParent, hasOnClickListeners, hasOnLongClickListeners, hasOverlappingRendering, hasPointerCapture, hasWindowFocus, inflate, invalidate, invalidateDrawable, invalidateOutline, isAccessibilityDataSensitive, isAccessibilityFocused, isAccessibilityHeading, isActivated, isAttachedToWindow, isAutoHandwritingEnabled, isClickable, isContentSensitive, isContextClickable, isCredential, isDirty, isDrawingCacheEnabled, isDuplicateParentStateEnabled, isEnabled, isFocusable, isFocusableInTouchMode, isFocused, isFocusedByDefault, isForceDarkAllowed, isHandwritingDelegate, isHapticFeedbackEnabled, isHardwareAccelerated, isHorizontalFadingEdgeEnabled, isHorizontalScrollBarEnabled, isHovered, isImportantForAccessibility, isImportantForAutofill, isImportantForContentCapture, isInEditMode, isInLayout, isInTouchMode, isKeyboardNavigationCluster, isLaidOut, isLayoutDirectionResolved, isLayoutRequested, isLongClickable, isNestedScrollingEnabled, isOpaque, isPaddingRelative, isPivotSet, isPreferKeepClear, isPressed, isSaveEnabled, isSaveFromParentEnabled, isScreenReaderFocusable, isScrollContainer, isScrollbarFadingEnabled, isSelected, isShowingLayoutBounds, isShown, isSoundEffectsEnabled, isTemporarilyDetached, isTextAlignmentResolved, isTextDirectionResolved, isVerticalFadingEdgeEnabled, isVerticalScrollBarEnabled, isVisibleToUserForAutofill, keyboardNavigationClusterSearch, measure, offsetLeftAndRight, offsetTopAndBottom, onApplyWindowInsets, onCancelPendingInputEvents, onCapturedPointerEvent, onCheckIsTextEditor, onCreateInputConnection, onCreateViewTranslationRequest, onCreateVirtualViewTranslationRequests, onDragEvent, onDrawForeground, onFilterTouchEventForSecurity, onFinishTemporaryDetach, onGenericMotionEvent, onHoverChanged, onHoverEvent, onInitializeAccessibilityEvent, onInitializeAccessibilityNodeInfo, onKeyDown, onKeyLongPress, onKeyMultiple, onKeyPreIme, onKeyShortcut, onKeyUp, onPointerCaptureChange, onPopulateAccessibilityEvent, onProvideAutofillStructure, onProvideAutofillVirtualStructure, onProvideContentCaptureStructure, onProvideStructure, onProvideVirtualStructure, onReceiveContent, onRtlPropertiesChanged, onScreenStateChanged, onScrollCaptureSearch, onStartTemporaryDetach, onTouchEvent, onTrackballEvent, onViewTranslationResponse, onVirtualViewTranslationResponses, onVisibilityAggregated, onWindowFocusChanged, onWindowSystemUiVisibilityChanged, performAccessibilityAction, performClick, performContextClick, performHapticFeedback, performLongClick, performReceiveContent, playSoundEffect, post, postDelayed, postInvalidate, postInvalidateDelayed, postInvalidateOnAnimation, postOnAnimation, postOnAnimationDelayed, refreshDrawableState, releasePointerCapture, removeCallbacks, removeOnAttachStateChangeListener, removeOnLayoutChangeListener, removeOnUnhandledKeyEventListener, requestApplyInsets, requestFitSystemWindows, requestFocusFromTouch, requestLayout, requestPointerCapture, requestRectangleOnScreen, requestUnbufferedDispatch, requireViewById, resetPivot, resolveSize, resolveSizeAndState, restoreHierarchyState, saveAttributeDataForStyleable, saveHierarchyState, scheduleDrawable, scrollBy, scrollTo, sendAccessibilityEvent, sendAccessibilityEventUnchecked, setAccessibilityDataSensitive, setAccessibilityDelegate, setAccessibilityHeading, setAccessibilityLiveRegion, setAccessibilityPaneTitle, setAccessibilityTraversalAfter, setAccessibilityTraversalBefore, setActivated, setAllowClickWhenDisabled, setAllowedHandwritingDelegatePackage, setAllowedHandwritingDelegatorPackage, setAlpha, setAnimation, setAnimationMatrix, setAutoHandwritingEnabled, setAutofillHints, setAutofillId, setBackground, setBackgroundColor, setBackgroundDrawable, setBackgroundResource, setBackgroundTintBlendMode, setBackgroundTintList, setBackgroundTintMode, setBottom, setCameraDistance, setClickable, setClipBounds, setClipToOutline, setContentCaptureSession, setContentDescription, setContentSensitivity, setContextClickable, setDefaultFocusHighlightEnabled, setDrawingCacheBackgroundColor, setDrawingCacheEnabled, setDrawingCacheQuality, setDuplicateParentStateEnabled, setElevation, setEnabled, setFadingEdgeLength, setFilterTouchesWhenObscured, setFitsSystemWindows, setFocusable, setFocusableInTouchMode, setFocusedByDefault, setForceDarkAllowed, setForeground, setForegroundTintBlendMode, setForegroundTintList, setForegroundTintMode, setFrameContentVelocity, setHandwritingBoundsOffsets, setHandwritingDelegateFlags, setHandwritingDelegatorCallback, setHapticFeedbackEnabled, setHasTransientState, setHorizontalFadingEdgeEnabled, setHorizontalScrollBarEnabled, setHorizontalScrollbarThumbDrawable, setHorizontalScrollbarTrackDrawable, setHovered, setId, setImportantForAccessibility, setImportantForAutofill, setImportantForContentCapture, setIsCredential, setIsHandwritingDelegate, setKeepScreenOn, setKeyboardNavigationCluster, setLabelFor, setLayerPaint, setLayerType, setLayoutDirection, setLayoutParams, setLeft, setLeftTopRightBottom, setLongClickable, setMinimumHeight, setMinimumWidth, setNestedScrollingEnabled, setNextClusterForwardId, setNextFocusDownId, setNextFocusForwardId, setNextFocusLeftId, setNextFocusRightId, setNextFocusUpId, setOnApplyWindowInsetsListener, setOnCapturedPointerListener, setOnClickListener, setOnContextClickListener, setOnCreateContextMenuListener, setOnDragListener, setOnFocusChangeListener, setOnGenericMotionListener, setOnHoverListener, setOnKeyListener, setOnLongClickListener, setOnReceiveContentListener, setOnScrollChangeListener, setOnSystemUiVisibilityChangeListener, setOnTouchListener, setOutlineAmbientShadowColor, setOutlineProvider, setOutlineSpotShadowColor, setOverScrollMode, setPadding, setPaddingRelative, setPendingCredentialRequest, setPivotX, setPivotY, setPointerIcon, setPreferKeepClear, setPreferKeepClearRects, setPressed, setRenderEffect, setRequestedFrameRate, setRevealOnFocusHint, setRight, setRotation, setRotationX, setRotationY, setSaveEnabled, setSaveFromParentEnabled, setScaleX, setScaleY, setScreenReaderFocusable, setScrollBarDefaultDelayBeforeFade, setScrollBarFadeDuration, setScrollBarSize, setScrollBarStyle, setScrollCaptureCallback, setScrollCaptureHint, setScrollContainer, setScrollIndicators, setScrollX, setScrollY, setScrollbarFadingEnabled, setSelected, setSoundEffectsEnabled, setStateDescription, setStateListAnimator, setSystemGestureExclusionRects, setSystemUiVisibility, setTag, setTextAlignment, setTextDirection, setTooltipText, setTop, setTouchDelegate, setTransitionAlpha, setTransitionName, setTransitionVisibility, setTranslationX, setTranslationY, setTranslationZ, setVerticalFadingEdgeEnabled, setVerticalScrollBarEnabled, setVerticalScrollbarPosition, setVerticalScrollbarThumbDrawable, setVerticalScrollbarTrackDrawable, setViewTranslationCallback, setVisibility, setWillNotCacheDrawing, setWillNotDraw, setX, setY, setZ, showContextMenu, startActionMode, startAnimation, startDrag, startDragAndDrop, startNestedScroll, stopNestedScroll, toString, transformMatrixToGlobal, transformMatrixToLocal, unscheduleDrawable, updateDragShadow, willNotCacheDrawing, willNotDraw`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SummaryBottomSheet

            ```
            SummaryBottomSheet(Context context)
            ```

        -   #### SummaryBottomSheet

            ```
            SummaryBottomSheet(Context context, AttributeSet attrs)
            ```

        -   #### SummaryBottomSheet

            ```
            SummaryBottomSheet(Context context, AttributeSet attrs, int defStyleAttr)
            ```

    -   ### Method Detail

        -   #### initButtons

            ```
             void initButtons(InstructionView instructionView, NavigationTrimbleMapsMap navigationTrimbleMapsMap)
            ```

        -   #### subscribe

            ```
             void subscribe(LifecycleOwner owner, @NonNull() NavigationViewModel navigationViewModel)
            ```

            Subscribes to a [NavigationViewModel](../NavigationViewModel.md) for updates from [androidx.lifecycle.LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html).

            Updates all views with fresh data / shows &hides re-route state.

            **Parameters:**

            `navigationViewModel` - to which this View is subscribing

        -   #### unsubscribe

            ```
             void unsubscribe()
            ```

            Unsubscribes [NavigationViewModel](../NavigationViewModel.md)[androidx.lifecycle.LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html) objects previously added in [subscribe](./SummaryBottomSheet.md#subscribe\(androidx.lifecycle.LifecycleOwner,com.trimblemaps.navigation.ui.NavigationViewModel\)) by removing the observers of the [LifecycleOwner](https://developer.android.com/reference/kotlin/androidx/lifecycle/LifecycleOwner.html) when parent view is destroyed

        -   #### update

            ```
             void update(@Nullable() RouteProgress routeProgress)
            ```

            Called in RouteProgressObserver, creates a new model and then uses it to update the views.

            **Parameters:**

            `routeProgress` - used to provide navigation / routeProgress data

        -   #### showRerouteState

            ```
             void showRerouteState()
            ```

            Shows the reroute progress bar and clears current text views. Also sets boolean to rerouting state so views do not continue to update while we are fetching a new route.

        -   #### hideRerouteState

            ```
             void hideRerouteState()
            ```

            Hides the reroute progress bar and sets rerouting state to false to text will begin updating again.

        -   #### setTimeFormat

            ```
             void setTimeFormat(int type)
            ```

            Sets the time format type to use

            **Parameters:**

            `type` - to use

        -   #### setOnSettingsClickListener

            ```
             void setOnSettingsClickListener(SettingsClickListener listener)
            ```

        -   #### setStyleDay

            ```
             void setStyleDay(TrimbleMapsMap trimbleMapsMap)
            ```

        -   #### setStyleNight

            ```
             void setStyleNight(TrimbleMapsMap trimbleMapsMap)
            ```

        -   #### setStyleSatellite

            ```
             void setStyleSatellite(TrimbleMapsMap trimbleMapsMap)
            ```

        -   #### getSelectedMapStyle

            ```
             int getSelectedMapStyle()
            ```

        -   #### setMapStyleButton

            ```
             void setMapStyleButton()
            ```

        -   #### setDistanceFormatter

            ```
             void setDistanceFormatter(@Nullable() DistanceFormatter distanceFormatter)
            ```

            Sets the distance formatter

            **Parameters:**

            `distanceFormatter` - to set
