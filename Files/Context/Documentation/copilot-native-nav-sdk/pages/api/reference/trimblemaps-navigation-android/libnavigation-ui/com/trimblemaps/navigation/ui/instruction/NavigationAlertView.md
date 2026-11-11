---
title: "NavigationAlertView 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/instruction/NavigationAlertView.html"
fetched_at: "2026-11-03T23:58:42.808Z"
---

Package [com.trimblemaps.navigation.ui.instruction](./package-summary.md)

## Class NavigationAlertView

-   **All Implemented Interfaces:**

    `android.graphics.drawable.Drawable.Callback` , `android.view.KeyEvent.Callback` , `android.view.ViewManager` , `android.view.ViewParent` , `android.view.accessibility.AccessibilityEventSource` , `com.trimblemaps.navigation.ui.feedback.FeedbackBottomSheetListener`

    * * *

    ```
    public class NavigationAlertView
    extends AlertView implements FeedbackBottomSheetListener

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static int` | `[FOCUS_AFTER_DESCENDANTS](../summary/SummaryBottomSheet.md#FOCUS_AFTER_DESCENDANTS)` |  |
        | `public final static int` | `[FOCUS_BEFORE_DESCENDANTS](../summary/SummaryBottomSheet.md#FOCUS_BEFORE_DESCENDANTS)` |  |
        | `public final static int` | `[FOCUS_BLOCK_DESCENDANTS](../summary/SummaryBottomSheet.md#FOCUS_BLOCK_DESCENDANTS)` |  |
        | `public final static int` | `[LAYOUT_MODE_CLIP_BOUNDS](../summary/SummaryBottomSheet.md#LAYOUT_MODE_CLIP_BOUNDS)` |  |
        | `public final static int` | `[LAYOUT_MODE_OPTICAL_BOUNDS](../summary/SummaryBottomSheet.md#LAYOUT_MODE_OPTICAL_BOUNDS)` |  |
        | `public final static int` | `[PERSISTENT_ALL_CACHES](../summary/SummaryBottomSheet.md#PERSISTENT_ALL_CACHES)` |  |
        | `public final static int` | `[PERSISTENT_ANIMATION_CACHE](../summary/SummaryBottomSheet.md#PERSISTENT_ANIMATION_CACHE)` |  |
        | `public final static int` | `[PERSISTENT_NO_CACHE](../summary/SummaryBottomSheet.md#PERSISTENT_NO_CACHE)` |  |
        | `public final static int` | `[PERSISTENT_SCROLLING_CACHE](../summary/SummaryBottomSheet.md#PERSISTENT_SCROLLING_CACHE)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_AUTO](../summary/SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_AUTO)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_NO](../summary/SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_NO)` |  |
        | `public final static int` | `[ACCESSIBILITY_DATA_SENSITIVE_YES](../summary/SummaryBottomSheet.md#ACCESSIBILITY_DATA_SENSITIVE_YES)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_ASSERTIVE](../summary/SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_ASSERTIVE)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_NONE](../summary/SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_NONE)` |  |
        | `public final static int` | `[ACCESSIBILITY_LIVE_REGION_POLITE](../summary/SummaryBottomSheet.md#ACCESSIBILITY_LIVE_REGION_POLITE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ALPHA](../summary/SummaryBottomSheet.md#ALPHA)` |  |
        | `public final static int` | `[AUTOFILL_FLAG_INCLUDE_NOT_IMPORTANT_VIEWS](../summary/SummaryBottomSheet.md#AUTOFILL_FLAG_INCLUDE_NOT_IMPORTANT_VIEWS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DATE](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DATE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DAY](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_DAY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_MONTH](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_MONTH)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_YEAR](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_EXPIRATION_YEAR)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_NUMBER](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_NUMBER)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_CREDIT_CARD_SECURITY_CODE](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_CREDIT_CARD_SECURITY_CODE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_EMAIL_ADDRESS](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_EMAIL_ADDRESS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_NAME](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_NAME)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_PASSWORD](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_PASSWORD)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_PHONE](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_PHONE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_POSTAL_ADDRESS](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_POSTAL_ADDRESS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_POSTAL_CODE](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_POSTAL_CODE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[AUTOFILL_HINT_USERNAME](../summary/SummaryBottomSheet.md#AUTOFILL_HINT_USERNAME)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_DATE](../summary/SummaryBottomSheet.md#AUTOFILL_TYPE_DATE)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_LIST](../summary/SummaryBottomSheet.md#AUTOFILL_TYPE_LIST)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_NONE](../summary/SummaryBottomSheet.md#AUTOFILL_TYPE_NONE)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_TEXT](../summary/SummaryBottomSheet.md#AUTOFILL_TYPE_TEXT)` |  |
        | `public final static int` | `[AUTOFILL_TYPE_TOGGLE](../summary/SummaryBottomSheet.md#AUTOFILL_TYPE_TOGGLE)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_AUTO](../summary/SummaryBottomSheet.md#CONTENT_SENSITIVITY_AUTO)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_NOT_SENSITIVE](../summary/SummaryBottomSheet.md#CONTENT_SENSITIVITY_NOT_SENSITIVE)` |  |
        | `public final static int` | `[CONTENT_SENSITIVITY_SENSITIVE](../summary/SummaryBottomSheet.md#CONTENT_SENSITIVITY_SENSITIVE)` |  |
        | `public final static int` | `[DRAG_FLAG_ACCESSIBILITY_ACTION](../summary/SummaryBottomSheet.md#DRAG_FLAG_ACCESSIBILITY_ACTION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL](../summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_PERSISTABLE_URI_PERMISSION](../summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_PERSISTABLE_URI_PERMISSION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_PREFIX_URI_PERMISSION](../summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_PREFIX_URI_PERMISSION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_SAME_APPLICATION](../summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_SAME_APPLICATION)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_URI_READ](../summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_URI_READ)` |  |
        | `public final static int` | `[DRAG_FLAG_GLOBAL_URI_WRITE](../summary/SummaryBottomSheet.md#DRAG_FLAG_GLOBAL_URI_WRITE)` |  |
        | `public final static int` | `[DRAG_FLAG_OPAQUE](../summary/SummaryBottomSheet.md#DRAG_FLAG_OPAQUE)` |  |
        | `public final static int` | `[DRAG_FLAG_START_INTENT_SENDER_ON_UNHANDLED_DRAG](../summary/SummaryBottomSheet.md#DRAG_FLAG_START_INTENT_SENDER_ON_UNHANDLED_DRAG)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_AUTO](../summary/SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_AUTO)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_HIGH](../summary/SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_HIGH)` |  |
        | `public final static int` | `[DRAWING_CACHE_QUALITY_LOW](../summary/SummaryBottomSheet.md#DRAWING_CACHE_QUALITY_LOW)` |  |
        | `public final static int` | `[FIND_VIEWS_WITH_CONTENT_DESCRIPTION](../summary/SummaryBottomSheet.md#FIND_VIEWS_WITH_CONTENT_DESCRIPTION)` |  |
        | `public final static int` | `[FIND_VIEWS_WITH_TEXT](../summary/SummaryBottomSheet.md#FIND_VIEWS_WITH_TEXT)` |  |
        | `public final static int` | `[FOCUSABLE](../summary/SummaryBottomSheet.md#FOCUSABLE)` |  |
        | `public final static int` | `[FOCUSABLES_ALL](../summary/SummaryBottomSheet.md#FOCUSABLES_ALL)` |  |
        | `public final static int` | `[FOCUSABLES_TOUCH_MODE](../summary/SummaryBottomSheet.md#FOCUSABLES_TOUCH_MODE)` |  |
        | `public final static int` | `[FOCUSABLE_AUTO](../summary/SummaryBottomSheet.md#FOCUSABLE_AUTO)` |  |
        | `public final static int` | `[FOCUS_BACKWARD](../summary/SummaryBottomSheet.md#FOCUS_BACKWARD)` |  |
        | `public final static int` | `[FOCUS_DOWN](../summary/SummaryBottomSheet.md#FOCUS_DOWN)` |  |
        | `public final static int` | `[FOCUS_FORWARD](../summary/SummaryBottomSheet.md#FOCUS_FORWARD)` |  |
        | `public final static int` | `[FOCUS_LEFT](../summary/SummaryBottomSheet.md#FOCUS_LEFT)` |  |
        | `public final static int` | `[FOCUS_RIGHT](../summary/SummaryBottomSheet.md#FOCUS_RIGHT)` |  |
        | `public final static int` | `[FOCUS_UP](../summary/SummaryBottomSheet.md#FOCUS_UP)` |  |
        | `public final static int` | `[GONE](../summary/SummaryBottomSheet.md#GONE)` |  |
        | `public final static int` | `[HAPTIC_FEEDBACK_ENABLED](../summary/SummaryBottomSheet.md#HAPTIC_FEEDBACK_ENABLED)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_AUTO](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_NO](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_ACCESSIBILITY_YES](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_ACCESSIBILITY_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_AUTO](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_NO](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_YES](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_AUTOFILL_YES_EXCLUDE_DESCENDANTS](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_AUTOFILL_YES_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_AUTO](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_AUTO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_NO](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_NO)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_NO_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_YES](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_YES)` |  |
        | `public final static int` | `[IMPORTANT_FOR_CONTENT_CAPTURE_YES_EXCLUDE_DESCENDANTS](../summary/SummaryBottomSheet.md#IMPORTANT_FOR_CONTENT_CAPTURE_YES_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[INVISIBLE](../summary/SummaryBottomSheet.md#INVISIBLE)` |  |
        | `public final static int` | `[KEEP_SCREEN_ON](../summary/SummaryBottomSheet.md#KEEP_SCREEN_ON)` |  |
        | `public final static int` | `[LAYER_TYPE_HARDWARE](../summary/SummaryBottomSheet.md#LAYER_TYPE_HARDWARE)` |  |
        | `public final static int` | `[LAYER_TYPE_NONE](../summary/SummaryBottomSheet.md#LAYER_TYPE_NONE)` |  |
        | `public final static int` | `[LAYER_TYPE_SOFTWARE](../summary/SummaryBottomSheet.md#LAYER_TYPE_SOFTWARE)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_INHERIT](../summary/SummaryBottomSheet.md#LAYOUT_DIRECTION_INHERIT)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_LOCALE](../summary/SummaryBottomSheet.md#LAYOUT_DIRECTION_LOCALE)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_LTR](../summary/SummaryBottomSheet.md#LAYOUT_DIRECTION_LTR)` |  |
        | `public final static int` | `[LAYOUT_DIRECTION_RTL](../summary/SummaryBottomSheet.md#LAYOUT_DIRECTION_RTL)` |  |
        | `public final static int` | `[MEASURED_HEIGHT_STATE_SHIFT](../summary/SummaryBottomSheet.md#MEASURED_HEIGHT_STATE_SHIFT)` |  |
        | `public final static int` | `[MEASURED_SIZE_MASK](../summary/SummaryBottomSheet.md#MEASURED_SIZE_MASK)` |  |
        | `public final static int` | `[MEASURED_STATE_MASK](../summary/SummaryBottomSheet.md#MEASURED_STATE_MASK)` |  |
        | `public final static int` | `[MEASURED_STATE_TOO_SMALL](../summary/SummaryBottomSheet.md#MEASURED_STATE_TOO_SMALL)` |  |
        | `public final static int` | `[NOT_FOCUSABLE](../summary/SummaryBottomSheet.md#NOT_FOCUSABLE)` |  |
        | `public final static int` | `[NO_ID](../summary/SummaryBottomSheet.md#NO_ID)` |  |
        | `public final static int` | `[OVER_SCROLL_ALWAYS](../summary/SummaryBottomSheet.md#OVER_SCROLL_ALWAYS)` |  |
        | `public final static int` | `[OVER_SCROLL_IF_CONTENT_SCROLLS](../summary/SummaryBottomSheet.md#OVER_SCROLL_IF_CONTENT_SCROLLS)` |  |
        | `public final static int` | `[OVER_SCROLL_NEVER](../summary/SummaryBottomSheet.md#OVER_SCROLL_NEVER)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_DEFAULT](../summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_DEFAULT)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_HIGH](../summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_HIGH)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_LOW](../summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_LOW)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_NORMAL](../summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_NORMAL)` |  |
        | `public final static float` | `[REQUESTED_FRAME_RATE_CATEGORY_NO_PREFERENCE](../summary/SummaryBottomSheet.md#REQUESTED_FRAME_RATE_CATEGORY_NO_PREFERENCE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION](../summary/SummaryBottomSheet.md#ROTATION)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION_X](../summary/SummaryBottomSheet.md#ROTATION_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[ROTATION_Y](../summary/SummaryBottomSheet.md#ROTATION_Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[SCALE_X](../summary/SummaryBottomSheet.md#SCALE_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[SCALE_Y](../summary/SummaryBottomSheet.md#SCALE_Y)` |  |
        | `public final static int` | `[SCREEN_STATE_OFF](../summary/SummaryBottomSheet.md#SCREEN_STATE_OFF)` |  |
        | `public final static int` | `[SCREEN_STATE_ON](../summary/SummaryBottomSheet.md#SCREEN_STATE_ON)` |  |
        | `public final static int` | `[SCROLLBARS_INSIDE_INSET](../summary/SummaryBottomSheet.md#SCROLLBARS_INSIDE_INSET)` |  |
        | `public final static int` | `[SCROLLBARS_INSIDE_OVERLAY](../summary/SummaryBottomSheet.md#SCROLLBARS_INSIDE_OVERLAY)` |  |
        | `public final static int` | `[SCROLLBARS_OUTSIDE_INSET](../summary/SummaryBottomSheet.md#SCROLLBARS_OUTSIDE_INSET)` |  |
        | `public final static int` | `[SCROLLBARS_OUTSIDE_OVERLAY](../summary/SummaryBottomSheet.md#SCROLLBARS_OUTSIDE_OVERLAY)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_DEFAULT](../summary/SummaryBottomSheet.md#SCROLLBAR_POSITION_DEFAULT)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_LEFT](../summary/SummaryBottomSheet.md#SCROLLBAR_POSITION_LEFT)` |  |
        | `public final static int` | `[SCROLLBAR_POSITION_RIGHT](../summary/SummaryBottomSheet.md#SCROLLBAR_POSITION_RIGHT)` |  |
        | `public final static int` | `[SCROLL_AXIS_HORIZONTAL](../summary/SummaryBottomSheet.md#SCROLL_AXIS_HORIZONTAL)` |  |
        | `public final static int` | `[SCROLL_AXIS_NONE](../summary/SummaryBottomSheet.md#SCROLL_AXIS_NONE)` |  |
        | `public final static int` | `[SCROLL_AXIS_VERTICAL](../summary/SummaryBottomSheet.md#SCROLL_AXIS_VERTICAL)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_AUTO](../summary/SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_AUTO)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_EXCLUDE](../summary/SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_EXCLUDE)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_EXCLUDE_DESCENDANTS](../summary/SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_EXCLUDE_DESCENDANTS)` |  |
        | `public final static int` | `[SCROLL_CAPTURE_HINT_INCLUDE](../summary/SummaryBottomSheet.md#SCROLL_CAPTURE_HINT_INCLUDE)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_BOTTOM](../summary/SummaryBottomSheet.md#SCROLL_INDICATOR_BOTTOM)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_END](../summary/SummaryBottomSheet.md#SCROLL_INDICATOR_END)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_LEFT](../summary/SummaryBottomSheet.md#SCROLL_INDICATOR_LEFT)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_RIGHT](../summary/SummaryBottomSheet.md#SCROLL_INDICATOR_RIGHT)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_START](../summary/SummaryBottomSheet.md#SCROLL_INDICATOR_START)` |  |
        | `public final static int` | `[SCROLL_INDICATOR_TOP](../summary/SummaryBottomSheet.md#SCROLL_INDICATOR_TOP)` |  |
        | `public final static int` | `[SOUND_EFFECTS_ENABLED](../summary/SummaryBottomSheet.md#SOUND_EFFECTS_ENABLED)` |  |
        | `public final static int` | `[STATUS_BAR_HIDDEN](../summary/SummaryBottomSheet.md#STATUS_BAR_HIDDEN)` |  |
        | `public final static int` | `[STATUS_BAR_VISIBLE](../summary/SummaryBottomSheet.md#STATUS_BAR_VISIBLE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_FULLSCREEN](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_FULLSCREEN)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_HIDE_NAVIGATION](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_HIDE_NAVIGATION)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_IMMERSIVE](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_IMMERSIVE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_IMMERSIVE_STICKY](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_IMMERSIVE_STICKY)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LAYOUT_STABLE](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LAYOUT_STABLE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LIGHT_STATUS_BAR](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LIGHT_STATUS_BAR)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_LOW_PROFILE](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_LOW_PROFILE)` |  |
        | `public final static int` | `[SYSTEM_UI_FLAG_VISIBLE](../summary/SummaryBottomSheet.md#SYSTEM_UI_FLAG_VISIBLE)` |  |
        | `public final static int` | `[SYSTEM_UI_LAYOUT_FLAGS](../summary/SummaryBottomSheet.md#SYSTEM_UI_LAYOUT_FLAGS)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_CENTER](../summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_CENTER)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_GRAVITY](../summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_GRAVITY)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_INHERIT](../summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_INHERIT)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_TEXT_END](../summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_TEXT_END)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_TEXT_START](../summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_TEXT_START)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_VIEW_END](../summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_VIEW_END)` |  |
        | `public final static int` | `[TEXT_ALIGNMENT_VIEW_START](../summary/SummaryBottomSheet.md#TEXT_ALIGNMENT_VIEW_START)` |  |
        | `public final static int` | `[TEXT_DIRECTION_ANY_RTL](../summary/SummaryBottomSheet.md#TEXT_DIRECTION_ANY_RTL)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG](../summary/SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG_LTR](../summary/SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG_LTR)` |  |
        | `public final static int` | `[TEXT_DIRECTION_FIRST_STRONG_RTL](../summary/SummaryBottomSheet.md#TEXT_DIRECTION_FIRST_STRONG_RTL)` |  |
        | `public final static int` | `[TEXT_DIRECTION_INHERIT](../summary/SummaryBottomSheet.md#TEXT_DIRECTION_INHERIT)` |  |
        | `public final static int` | `[TEXT_DIRECTION_LOCALE](../summary/SummaryBottomSheet.md#TEXT_DIRECTION_LOCALE)` |  |
        | `public final static int` | `[TEXT_DIRECTION_LTR](../summary/SummaryBottomSheet.md#TEXT_DIRECTION_LTR)` |  |
        | `public final static int` | `[TEXT_DIRECTION_RTL](../summary/SummaryBottomSheet.md#TEXT_DIRECTION_RTL)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_X](../summary/SummaryBottomSheet.md#TRANSLATION_X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_Y](../summary/SummaryBottomSheet.md#TRANSLATION_Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[TRANSLATION_Z](../summary/SummaryBottomSheet.md#TRANSLATION_Z)` |  |
        | `public final static int` | `[VISIBLE](../summary/SummaryBottomSheet.md#VISIBLE)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[X](../summary/SummaryBottomSheet.md#X)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[Y](../summary/SummaryBottomSheet.md#Y)` |  |
        | `public final static [Property](https://developer.android.com/reference/kotlin/android/util/Property.html)<[View](https://developer.android.com/reference/kotlin/android/view/View.html), [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)>` | `[Z](../summary/SummaryBottomSheet.md#Z)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationAlertView](#NavigationAlertView\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |
        | `[NavigationAlertView](#NavigationAlertView\(android.content.Context,android.util.AttributeSet\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [AttributeSet](https://developer.android.com/reference/kotlin/android/util/AttributeSet.html) attrs)` |  |
        | `[NavigationAlertView](#NavigationAlertView\(android.content.Context,android.util.AttributeSet,int\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [AttributeSet](https://developer.android.com/reference/kotlin/android/util/AttributeSet.html) attrs, int defStyleAttr)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `void` | `[subscribe](./NavigationAlertView.md#subscribe\(com.trimblemaps.navigation.ui.NavigationViewModel\))([NavigationViewModel](../NavigationViewModel.md) navigationViewModel)` | Sets the NavigationViewModel in the view |
        | `void` | `[showFeedbackSubmitted](./NavigationAlertView.md#showFeedbackSubmitted\(\))()` | Shows this alert view for when feedback is submitted |
        | `void` | `[showReportProblem](./NavigationAlertView.md#showReportProblem\(\))()` | Shows this alert view to let user report a problem for the given number of milliseconds |
        | `void` | `[showFeedbackBottomSheet](./NavigationAlertView.md#showFeedbackBottomSheet\(\))()` | Shows [FeedbackBottomSheet](../feedback/FeedbackBottomSheet.md) and adds a listener so the proper feedback information is collected or the user dismisses the UI. |
        | `void` | `[updateEnabled](./NavigationAlertView.md#updateEnabled\(boolean\))(boolean isEnabled)` | This method enables or disables the alert view from being shown during off-route events. |
        | `void` | `[onFeedbackSelected](./NavigationAlertView.md#onFeedbackSelected\(com.trimblemaps.navigation.ui.feedback.FeedbackItem\))([FeedbackItem](../feedback/FeedbackItem.md) feedbackItem)` |  |
        | `void` | `[onFeedbackDismissed](./NavigationAlertView.md#onFeedbackDismissed\(\))()` |  |

        -   ### Methods inherited from class com.trimblemaps.navigation.ui.alert.AlertView

            `getAlertText, hide, show, updateStyle`
        -   ### Methods inherited from class androidx.cardview.widget.CardView

            `getCardBackgroundColor, getCardElevation, getContentPaddingBottom, getContentPaddingLeft, getContentPaddingRight, getContentPaddingTop, getMaxCardElevation, getPreventCornerOverlap, getRadius, getUseCompatPadding, setCardBackgroundColor, setCardElevation, setContentPadding, setMaxCardElevation, setMinimumHeight, setMinimumWidth, setPadding, setPaddingRelative, setPreventCornerOverlap, setRadius, setUseCompatPadding`
        -   ### Methods inherited from class android.widget.FrameLayout

            `generateLayoutParams, getAccessibilityClassName, getConsiderGoneChildrenWhenMeasuring, getMeasureAllChildren, setForegroundGravity, setMeasureAllChildren, shouldDelayChildPressedState`
        -   ### Methods inherited from class android.view.ViewGroup

            `addChildrenForAccessibility, addExtraDataToAccessibilityNodeInfo, addFocusables, addKeyboardNavigationClusters, addStatesFromChildren, addTouchables, addView, bringChildToFront, childDrawableStateChanged, childHasTransientStateChanged, clearChildFocus, clearDisappearingChildren, clearFocus, dispatchApplyWindowInsets, dispatchCapturedPointerEvent, dispatchConfigurationChanged, dispatchCreateViewTranslationRequest, dispatchDisplayHint, dispatchDragEvent, dispatchDrawableHotspotChanged, dispatchFinishTemporaryDetach, dispatchKeyEvent, dispatchKeyEventPreIme, dispatchKeyShortcutEvent, dispatchPointerCaptureChanged, dispatchProvideAutofillStructure, dispatchProvideStructure, dispatchScrollCaptureSearch, dispatchSetActivated, dispatchSetSelected, dispatchStartTemporaryDetach, dispatchSystemUiVisibilityChanged, dispatchTouchEvent, dispatchTrackballEvent, dispatchUnhandledMove, dispatchWindowFocusChanged, dispatchWindowInsetsAnimationEnd, dispatchWindowInsetsAnimationPrepare, dispatchWindowInsetsAnimationProgress, dispatchWindowInsetsAnimationStart, dispatchWindowSystemUiVisiblityChanged, dispatchWindowVisibilityChanged, endViewTransition, findFocus, findOnBackInvokedDispatcherForChild, findViewsWithText, focusSearch, focusableViewAvailable, gatherTransparentRegion, getChildAt, getChildCount, getChildMeasureSpec, getChildVisibleRect, getClipChildren, getClipToPadding, getDescendantFocusability, getFocusedChild, getLayoutAnimation, getLayoutAnimationListener, getLayoutMode, getLayoutTransition, getNestedScrollAxes, getOverlay, getPersistentDrawingCache, getTouchscreenBlocksFocus, hasFocus, hasTransientState, indexOfChild, invalidateChild, invalidateChildInParent, isAlwaysDrawnWithCacheEnabled, isAnimationCacheEnabled, isLayoutSuppressed, isMotionEventSplittingEnabled, isTransitionGroup, jumpDrawablesToCurrentState, layout, notifySubtreeAccessibilityStateChanged, offsetDescendantRectToMyCoords, offsetRectIntoDescendantCoords, onDescendantInvalidated, onInterceptHoverEvent, onInterceptTouchEvent, onNestedFling, onNestedPreFling, onNestedPrePerformAccessibilityAction, onNestedPreScroll, onNestedScroll, onNestedScrollAccepted, onRequestSendAccessibilityEvent, onResolvePointerIcon, onStartNestedScroll, onStopNestedScroll, onViewAdded, onViewRemoved, recomputeViewAttributes, removeAllViews, removeAllViewsInLayout, removeView, removeViewAt, removeViewInLayout, removeViews, removeViewsInLayout, requestChildFocus, requestChildRectangleOnScreen, requestDisallowInterceptTouchEvent, requestFocus, requestSendAccessibilityEvent, requestTransparentRegion, restoreDefaultFocus, scheduleLayoutAnimation, setAddStatesFromChildren, setAlwaysDrawnWithCacheEnabled, setAnimationCacheEnabled, setClipChildren, setClipToPadding, setDescendantFocusability, setLayoutAnimation, setLayoutAnimationListener, setLayoutMode, setLayoutTransition, setMotionEventSplittingEnabled, setOnHierarchyChangeListener, setPersistentDrawingCache, setTouchscreenBlocksFocus, setTransitionGroup, setWindowInsetsAnimationCallback, showContextMenuForChild, startActionModeForChild, startLayoutAnimation, startViewTransition, suppressLayout, updateViewLayout`
        -   ### Methods inherited from class android.view.View

            `addOnAttachStateChangeListener, addOnLayoutChangeListener, addOnUnhandledKeyEventListener, animate, announceForAccessibility, autofill, bringToFront, buildDrawingCache, buildLayer, callOnClick, canResolveLayoutDirection, canResolveTextAlignment, canResolveTextDirection, canScrollHorizontally, canScrollVertically, cancelDragAndDrop, cancelLongPress, cancelPendingInputEvents, checkInputConnectionProxy, clearAnimation, clearPendingCredentialRequest, clearViewTranslationCallback, combineMeasuredStates, computeScroll, computeSystemWindowInsets, createAccessibilityNodeInfo, createContextMenu, destroyDrawingCache, dispatchGenericMotionEvent, dispatchNestedFling, dispatchNestedPreFling, dispatchNestedPrePerformAccessibilityAction, dispatchNestedPreScroll, dispatchNestedScroll, dispatchPopulateAccessibilityEvent, draw, drawableHotspotChanged, findOnBackInvokedDispatcher, findViewById, findViewWithTag, forceHasOverlappingRendering, forceLayout, generateDisplayHash, generateViewId, getAccessibilityDelegate, getAccessibilityLiveRegion, getAccessibilityNodeProvider, getAccessibilityPaneTitle, getAccessibilityTraversalAfter, getAccessibilityTraversalBefore, getAllowedHandwritingDelegatePackageName, getAllowedHandwritingDelegatorPackageName, getAlpha, getAnimation, getAnimationMatrix, getApplicationWindowToken, getAttributeResolutionStack, getAttributeSourceResourceMap, getAutofillHints, getAutofillId, getAutofillType, getAutofillValue, getBackground, getBackgroundTintBlendMode, getBackgroundTintList, getBackgroundTintMode, getBaseline, getBottom, getCameraDistance, getClipBounds, getClipBounds, getClipToOutline, getContentCaptureSession, getContentDescription, getContentSensitivity, getContext, getDefaultFocusHighlightEnabled, getDefaultSize, getDisplay, getDrawableState, getDrawingCache, getDrawingCacheBackgroundColor, getDrawingCacheQuality, getDrawingRect, getDrawingTime, getElevation, getExplicitStyle, getFilterTouchesWhenObscured, getFitsSystemWindows, getFocusable, getFocusables, getFocusedRect, getForeground, getForegroundGravity, getForegroundTintBlendMode, getForegroundTintList, getForegroundTintMode, getFrameContentVelocity, getGlobalVisibleRect, getHandler, getHandwritingBoundsOffsetBottom, getHandwritingBoundsOffsetLeft, getHandwritingBoundsOffsetRight, getHandwritingBoundsOffsetTop, getHandwritingDelegateFlags, getHandwritingDelegatorCallback, getHasOverlappingRendering, getHeight, getHitRect, getHorizontalFadingEdgeLength, getHorizontalScrollbarThumbDrawable, getHorizontalScrollbarTrackDrawable, getId, getImportantForAccessibility, getImportantForAutofill, getImportantForContentCapture, getKeepScreenOn, getKeyDispatcherState, getLabelFor, getLayerType, getLayoutDirection, getLayoutParams, getLeft, getLocalVisibleRect, getLocationInSurface, getLocationInWindow, getLocationOnScreen, getMatrix, getMeasuredHeight, getMeasuredHeightAndState, getMeasuredState, getMeasuredWidth, getMeasuredWidthAndState, getMinimumHeight, getMinimumWidth, getNextClusterForwardId, getNextFocusDownId, getNextFocusForwardId, getNextFocusLeftId, getNextFocusRightId, getNextFocusUpId, getOnFocusChangeListener, getOutlineAmbientShadowColor, getOutlineProvider, getOutlineSpotShadowColor, getOverScrollMode, getOverlay, getPaddingBottom, getPaddingEnd, getPaddingLeft, getPaddingRight, getPaddingStart, getPaddingTop, getParent, getParentForAccessibility, getPendingCredentialCallback, getPendingCredentialRequest, getPivotX, getPivotY, getPointerIcon, getPreferKeepClearRects, getReceiveContentMimeTypes, getRequestedFrameRate, getResources, getRevealOnFocusHint, getRight, getRootSurfaceControl, getRootView, getRootWindowInsets, getRotation, getRotationX, getRotationY, getScaleX, getScaleY, getScrollBarDefaultDelayBeforeFade, getScrollBarFadeDuration, getScrollBarSize, getScrollBarStyle, getScrollCaptureHint, getScrollIndicators, getScrollX, getScrollY, getSolidColor, getSourceLayoutResId, getStateDescription, getStateListAnimator, getSystemGestureExclusionRects, getSystemUiVisibility, getTag, getTextAlignment, getTextDirection, getTooltipText, getTop, getTouchDelegate, getTouchables, getTransitionAlpha, getTransitionName, getTranslationX, getTranslationY, getTranslationZ, getUniqueDrawingId, getVerticalFadingEdgeLength, getVerticalScrollbarPosition, getVerticalScrollbarThumbDrawable, getVerticalScrollbarTrackDrawable, getVerticalScrollbarWidth, getViewTranslationResponse, getViewTreeObserver, getVisibility, getWidth, getWindowId, getWindowInsetsController, getWindowSystemUiVisibility, getWindowToken, getWindowVisibility, getWindowVisibleDisplayFrame, getX, getY, getZ, hasExplicitFocusable, hasFocusable, hasNestedScrollingParent, hasOnClickListeners, hasOnLongClickListeners, hasOverlappingRendering, hasPointerCapture, hasWindowFocus, inflate, invalidate, invalidateDrawable, invalidateOutline, isAccessibilityDataSensitive, isAccessibilityFocused, isAccessibilityHeading, isActivated, isAttachedToWindow, isAutoHandwritingEnabled, isClickable, isContentSensitive, isContextClickable, isCredential, isDirty, isDrawingCacheEnabled, isDuplicateParentStateEnabled, isEnabled, isFocusable, isFocusableInTouchMode, isFocused, isFocusedByDefault, isForceDarkAllowed, isHandwritingDelegate, isHapticFeedbackEnabled, isHardwareAccelerated, isHorizontalFadingEdgeEnabled, isHorizontalScrollBarEnabled, isHovered, isImportantForAccessibility, isImportantForAutofill, isImportantForContentCapture, isInEditMode, isInLayout, isInTouchMode, isKeyboardNavigationCluster, isLaidOut, isLayoutDirectionResolved, isLayoutRequested, isLongClickable, isNestedScrollingEnabled, isOpaque, isPaddingRelative, isPivotSet, isPreferKeepClear, isPressed, isSaveEnabled, isSaveFromParentEnabled, isScreenReaderFocusable, isScrollContainer, isScrollbarFadingEnabled, isSelected, isShowingLayoutBounds, isShown, isSoundEffectsEnabled, isTemporarilyDetached, isTextAlignmentResolved, isTextDirectionResolved, isVerticalFadingEdgeEnabled, isVerticalScrollBarEnabled, isVisibleToUserForAutofill, keyboardNavigationClusterSearch, measure, offsetLeftAndRight, offsetTopAndBottom, onApplyWindowInsets, onCancelPendingInputEvents, onCapturedPointerEvent, onCheckIsTextEditor, onCreateInputConnection, onCreateViewTranslationRequest, onCreateVirtualViewTranslationRequests, onDragEvent, onDrawForeground, onFilterTouchEventForSecurity, onFinishTemporaryDetach, onGenericMotionEvent, onHoverChanged, onHoverEvent, onInitializeAccessibilityEvent, onInitializeAccessibilityNodeInfo, onKeyDown, onKeyLongPress, onKeyMultiple, onKeyPreIme, onKeyShortcut, onKeyUp, onPointerCaptureChange, onPopulateAccessibilityEvent, onProvideAutofillStructure, onProvideAutofillVirtualStructure, onProvideContentCaptureStructure, onProvideStructure, onProvideVirtualStructure, onReceiveContent, onRtlPropertiesChanged, onScreenStateChanged, onScrollCaptureSearch, onStartTemporaryDetach, onTouchEvent, onTrackballEvent, onViewTranslationResponse, onVirtualViewTranslationResponses, onVisibilityAggregated, onWindowFocusChanged, onWindowSystemUiVisibilityChanged, performAccessibilityAction, performClick, performContextClick, performHapticFeedback, performLongClick, performReceiveContent, playSoundEffect, post, postDelayed, postInvalidate, postInvalidateDelayed, postInvalidateOnAnimation, postOnAnimation, postOnAnimationDelayed, refreshDrawableState, releasePointerCapture, removeCallbacks, removeOnAttachStateChangeListener, removeOnLayoutChangeListener, removeOnUnhandledKeyEventListener, requestApplyInsets, requestFitSystemWindows, requestFocusFromTouch, requestLayout, requestPointerCapture, requestRectangleOnScreen, requestUnbufferedDispatch, requireViewById, resetPivot, resolveSize, resolveSizeAndState, restoreHierarchyState, saveAttributeDataForStyleable, saveHierarchyState, scheduleDrawable, scrollBy, scrollTo, sendAccessibilityEvent, sendAccessibilityEventUnchecked, setAccessibilityDataSensitive, setAccessibilityDelegate, setAccessibilityHeading, setAccessibilityLiveRegion, setAccessibilityPaneTitle, setAccessibilityTraversalAfter, setAccessibilityTraversalBefore, setActivated, setAllowClickWhenDisabled, setAllowedHandwritingDelegatePackage, setAllowedHandwritingDelegatorPackage, setAlpha, setAnimation, setAnimationMatrix, setAutoHandwritingEnabled, setAutofillHints, setAutofillId, setBackground, setBackgroundColor, setBackgroundDrawable, setBackgroundResource, setBackgroundTintBlendMode, setBackgroundTintList, setBackgroundTintMode, setBottom, setCameraDistance, setClickable, setClipBounds, setClipToOutline, setContentCaptureSession, setContentDescription, setContentSensitivity, setContextClickable, setDefaultFocusHighlightEnabled, setDrawingCacheBackgroundColor, setDrawingCacheEnabled, setDrawingCacheQuality, setDuplicateParentStateEnabled, setElevation, setEnabled, setFadingEdgeLength, setFilterTouchesWhenObscured, setFitsSystemWindows, setFocusable, setFocusableInTouchMode, setFocusedByDefault, setForceDarkAllowed, setForeground, setForegroundTintBlendMode, setForegroundTintList, setForegroundTintMode, setFrameContentVelocity, setHandwritingBoundsOffsets, setHandwritingDelegateFlags, setHandwritingDelegatorCallback, setHapticFeedbackEnabled, setHasTransientState, setHorizontalFadingEdgeEnabled, setHorizontalScrollBarEnabled, setHorizontalScrollbarThumbDrawable, setHorizontalScrollbarTrackDrawable, setHovered, setId, setImportantForAccessibility, setImportantForAutofill, setImportantForContentCapture, setIsCredential, setIsHandwritingDelegate, setKeepScreenOn, setKeyboardNavigationCluster, setLabelFor, setLayerPaint, setLayerType, setLayoutDirection, setLayoutParams, setLeft, setLeftTopRightBottom, setLongClickable, setNestedScrollingEnabled, setNextClusterForwardId, setNextFocusDownId, setNextFocusForwardId, setNextFocusLeftId, setNextFocusRightId, setNextFocusUpId, setOnApplyWindowInsetsListener, setOnCapturedPointerListener, setOnClickListener, setOnContextClickListener, setOnCreateContextMenuListener, setOnDragListener, setOnFocusChangeListener, setOnGenericMotionListener, setOnHoverListener, setOnKeyListener, setOnLongClickListener, setOnReceiveContentListener, setOnScrollChangeListener, setOnSystemUiVisibilityChangeListener, setOnTouchListener, setOutlineAmbientShadowColor, setOutlineProvider, setOutlineSpotShadowColor, setOverScrollMode, setPendingCredentialRequest, setPivotX, setPivotY, setPointerIcon, setPreferKeepClear, setPreferKeepClearRects, setPressed, setRenderEffect, setRequestedFrameRate, setRevealOnFocusHint, setRight, setRotation, setRotationX, setRotationY, setSaveEnabled, setSaveFromParentEnabled, setScaleX, setScaleY, setScreenReaderFocusable, setScrollBarDefaultDelayBeforeFade, setScrollBarFadeDuration, setScrollBarSize, setScrollBarStyle, setScrollCaptureCallback, setScrollCaptureHint, setScrollContainer, setScrollIndicators, setScrollX, setScrollY, setScrollbarFadingEnabled, setSelected, setSoundEffectsEnabled, setStateDescription, setStateListAnimator, setSystemGestureExclusionRects, setSystemUiVisibility, setTag, setTextAlignment, setTextDirection, setTooltipText, setTop, setTouchDelegate, setTransitionAlpha, setTransitionName, setTransitionVisibility, setTranslationX, setTranslationY, setTranslationZ, setVerticalFadingEdgeEnabled, setVerticalScrollBarEnabled, setVerticalScrollbarPosition, setVerticalScrollbarThumbDrawable, setVerticalScrollbarTrackDrawable, setViewTranslationCallback, setVisibility, setWillNotCacheDrawing, setWillNotDraw, setX, setY, setZ, showContextMenu, startActionMode, startAnimation, startDrag, startDragAndDrop, startNestedScroll, stopNestedScroll, toString, transformMatrixToGlobal, transformMatrixToLocal, unscheduleDrawable, updateDragShadow, willNotCacheDrawing, willNotDraw`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationAlertView

            ```
            NavigationAlertView(Context context)
            ```

        -   #### NavigationAlertView

            ```
            NavigationAlertView(Context context, AttributeSet attrs)
            ```

        -   #### NavigationAlertView

            ```
            NavigationAlertView(Context context, AttributeSet attrs, int defStyleAttr)
            ```

    -   ### Method Detail

        -   #### subscribe

            ```
             void subscribe(NavigationViewModel navigationViewModel)
            ```

            Sets the NavigationViewModel in the view

            **Parameters:**

            `navigationViewModel` - to set

        -   #### showFeedbackSubmitted

            ```
             void showFeedbackSubmitted()
            ```

            Shows this alert view for when feedback is submitted

        -   #### showReportProblem

            ```
             void showReportProblem()
            ```

            Shows this alert view to let user report a problem for the given number of milliseconds

        -   #### showFeedbackBottomSheet

            ```
             void showFeedbackBottomSheet()
            ```

            Shows [FeedbackBottomSheet](../feedback/FeedbackBottomSheet.md) and adds a listener so the proper feedback information is collected or the user dismisses the UI.

        -   #### updateEnabled

            ```
             void updateEnabled(boolean isEnabled)
            ```

            This method enables or disables the alert view from being shown during off-route events.

            Note this will only happen automatically in the context of the [NavigationView](../NavigationView.md) or a [NavigationViewModel](../NavigationViewModel.md) has been added to the instruction view with [subscribe](./InstructionView.md#subscribe\(androidx.lifecycle.LifecycleOwner,com.trimblemaps.navigation.ui.NavigationViewModel\)).

            **Parameters:**

            `isEnabled` - true to show during off-route events, false to hide

        -   #### onFeedbackSelected

            ```
             void onFeedbackSelected(FeedbackItem feedbackItem)
            ```

        -   #### onFeedbackDismissed

            ```
             void onFeedbackDismissed()
            ```
