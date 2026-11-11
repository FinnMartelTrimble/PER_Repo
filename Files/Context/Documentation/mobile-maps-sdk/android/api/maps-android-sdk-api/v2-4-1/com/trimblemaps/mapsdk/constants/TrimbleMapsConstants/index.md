---
title: "Class TrimbleMapsConstants"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/constants/TrimbleMapsConstants.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:11.920Z"
---
Package [com.trimblemaps.mapsdk.constants](../package-summary/index.md)

# Class TrimbleMapsConstants

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.constants.TrimbleMapsConstants

* * *

public class TrimbleMapsConstants extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

TrimbleMapsConstants exposes TrimbleMaps related constants

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final long` | `[ANGLE_THRESHOLD_IGNORE_VERTICAL_FLING](./index.md#ANGLE_THRESHOLD_IGNORE_VERTICAL_FLING)` |
    Vertical angle threshold for a horizontal disabled fling gesture

     |
    | `static final int` | `[ANIMATION_DURATION](./index.md#ANIMATION_DURATION)` |

    Default animation time

     |
    | `static final long` | `[ANIMATION_DURATION_FLING_BASE](./index.md#ANIMATION_DURATION_FLING_BASE)` |

    Animation time of a fling gesture

     |
    | `static final int` | `[ANIMATION_DURATION_SHORT](./index.md#ANIMATION_DURATION_SHORT)` |

    Default short animation time

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[DEFAULT_FONT](./index.md#DEFAULT_FONT)` |

    Default value for font fallback for local ideograph fonts

     |
    | `static final boolean` | `[DEFAULT_MANAGE_SKU_TOKEN](./index.md#DEFAULT_MANAGE_SKU_TOKEN)` |   |
    | `static final boolean` | `[DEFAULT_MEASURE_TILE_DOWNLOAD_ON](./index.md#DEFAULT_MEASURE_TILE_DOWNLOAD_ON)` |

    Default value for KEY\_META\_DATA\_MEASURE\_TILE\_DOWNLOAD\_ON (default is off)

     |
    | `static final boolean` | `[DEFAULT_SET_STORAGE_EXTERNAL](./index.md#DEFAULT_SET_STORAGE_EXTERNAL)` |

    Default value for KEY\_META\_DATA\_SET\_STORAGE\_EXTERNAL (default is internal storage)

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[FRAG_ARG_TRIMBLEMAPSMAPOPTIONS](./index.md#FRAG_ARG_TRIMBLEMAPSMAPOPTIONS)` |

    Fragment Argument Key for TrimbleMapsMapOptions

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[KEY_META_DATA_MANAGE_SKU_TOKEN](./index.md#KEY_META_DATA_MANAGE_SKU_TOKEN)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[KEY_META_DATA_MEASURE_TILE_DOWNLOAD_ON](./index.md#KEY_META_DATA_MEASURE_TILE_DOWNLOAD_ON)` |

    Key used to switch Tile Download Measuring on/off in AndroidManifest.xml

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[KEY_META_DATA_SET_STORAGE_EXTERNAL](./index.md#KEY_META_DATA_SET_STORAGE_EXTERNAL)` |

    Key used to switch storage to external in AndroidManifest.xml

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[KEY_PREFERENCE_SKU_TOKEN](./index.md#KEY_PREFERENCE_SKU_TOKEN)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LAYER_ID_ANNOTATIONS](./index.md#LAYER_ID_ANNOTATIONS)` |

    Layer Id of annotations layer

     |
    | `static final double` | `[MAX_ABSOLUTE_SCALE_VELOCITY_CHANGE](./index.md#MAX_ABSOLUTE_SCALE_VELOCITY_CHANGE)` |

    Maximum absolute zoom change for multi-pointer scale velocity animation

     |
    | `static final float` | `[MAXIMUM_ANGULAR_VELOCITY](./index.md#MAXIMUM_ANGULAR_VELOCITY)` |

    Maximum angular velocity for rotation animation

     |
    | `static final double` | `[MAXIMUM_DIRECTION](./index.md#MAXIMUM_DIRECTION)` |

    The currently supported maximum direction

     |
    | `static final float` | `[MAXIMUM_PITCH](./index.md#MAXIMUM_PITCH)` |

    The currently supported maximum pitch level.

     |
    | `static final float` | `[MAXIMUM_SCALE_FACTOR_CLAMP](./index.md#MAXIMUM_SCALE_FACTOR_CLAMP)` |

    Deprecated.

    unused

     |
    | `static final double` | `[MAXIMUM_TILT](./index.md#MAXIMUM_TILT)` |

    The currently supported maximum tilt value.

     |
    | `static final float` | `[MAXIMUM_ZOOM](./index.md#MAXIMUM_ZOOM)` |

    The currently supported maximum zoom level.

     |
    | `static final float` | `[MINIMUM_ANGULAR_VELOCITY](./index.md#MINIMUM_ANGULAR_VELOCITY)` |

    Deprecated.

    unused, see [`ROTATE_VELOCITY_RATIO_THRESHOLD`](./index.md#ROTATE_VELOCITY_RATIO_THRESHOLD)

     |
    | `static final double` | `[MINIMUM_DIRECTION](./index.md#MINIMUM_DIRECTION)` |

    The currently supported minimum direction

     |
    | `static final float` | `[MINIMUM_PITCH](./index.md#MINIMUM_PITCH)` |

    The currently supported minimum pitch level.

     |
    | `static final float` | `[MINIMUM_SCALE_FACTOR_CLAMP](./index.md#MINIMUM_SCALE_FACTOR_CLAMP)` |

    Deprecated.

    unused

     |
    | `static final double` | `[MINIMUM_TILT](./index.md#MINIMUM_TILT)` |

    The currently supported minimum tilt value.

     |
    | `static final float` | `[MINIMUM_ZOOM](./index.md#MINIMUM_ZOOM)` |

    The currently supported minimum zoom level.

     |
    | `static final double` | `[QUICK_ZOOM_MAX_ZOOM_CHANGE](./index.md#QUICK_ZOOM_MAX_ZOOM_CHANGE)` |

    Maximum possible zoom change during the quick zoom gesture executed across the whole screen

     |
    | `static final double` | `[ROTATE_VELOCITY_RATIO_THRESHOLD](./index.md#ROTATE_VELOCITY_RATIO_THRESHOLD)` |

    Last rotation delta to XY velocity ratio required to execute rotation velocity animation.

     |
    | `static final float` | `[ROTATION_THRESHOLD_INCREASE_WHEN_SCALING](./index.md#ROTATION_THRESHOLD_INCREASE_WHEN_SCALING)` |

    Deprecated.

    unused, see [`UiSettings.setDisableRotateWhenScaling(boolean)`](../../maps/UiSettings/index.md#setDisableRotateWhenScaling\(boolean\))

     |
    | `static final double` | `[SCALE_VELOCITY_ANIMATION_DURATION_MULTIPLIER](./index.md#SCALE_VELOCITY_ANIMATION_DURATION_MULTIPLIER)` |

    Scale velocity animation duration multiplier.

     |
    | `static final double` | `[SCALE_VELOCITY_RATIO_THRESHOLD](./index.md#SCALE_VELOCITY_RATIO_THRESHOLD)` |

    Last scale span delta to XY velocity ratio required to execute scale velocity animation.

     |
    | `static final long` | `[SCHEDULED_ANIMATION_TIMEOUT](./index.md#SCHEDULED_ANIMATION_TIMEOUT)` |

    Time within which user needs to lift fingers for velocity animation to start.

     |
    | `static final float` | `[SHOVE_PIXEL_CHANGE_FACTOR](./index.md#SHOVE_PIXEL_CHANGE_FACTOR)` |

    Factor to calculate tilt change based on pixel change during shove gesture.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ATTRIBUTION_ENABLED](./index.md#STATE_ATTRIBUTION_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ATTRIBUTION_GRAVITY](./index.md#STATE_ATTRIBUTION_GRAVITY)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ATTRIBUTION_MARGIN_BOTTOM](./index.md#STATE_ATTRIBUTION_MARGIN_BOTTOM)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ATTRIBUTION_MARGIN_LEFT](./index.md#STATE_ATTRIBUTION_MARGIN_LEFT)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ATTRIBUTION_MARGIN_RIGHT](./index.md#STATE_ATTRIBUTION_MARGIN_RIGHT)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ATTRIBUTION_MARGIN_TOP](./index.md#STATE_ATTRIBUTION_MARGIN_TOP)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_CAMERA_POSITION](./index.md#STATE_CAMERA_POSITION)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_ENABLED](./index.md#STATE_COMPASS_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_FADE_WHEN_FACING_NORTH](./index.md#STATE_COMPASS_FADE_WHEN_FACING_NORTH)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_GRAVITY](./index.md#STATE_COMPASS_GRAVITY)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_IMAGE_BITMAP](./index.md#STATE_COMPASS_IMAGE_BITMAP)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_IMAGE_RES](./index.md#STATE_COMPASS_IMAGE_RES)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_MARGIN_BOTTOM](./index.md#STATE_COMPASS_MARGIN_BOTTOM)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_MARGIN_LEFT](./index.md#STATE_COMPASS_MARGIN_LEFT)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_MARGIN_RIGHT](./index.md#STATE_COMPASS_MARGIN_RIGHT)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_COMPASS_MARGIN_TOP](./index.md#STATE_COMPASS_MARGIN_TOP)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_DEBUG_ACTIVE](./index.md#STATE_DEBUG_ACTIVE)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_DESELECT_MARKER_ON_TAP](./index.md#STATE_DESELECT_MARKER_ON_TAP)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_DISABLE_ROTATE_WHEN_SCALING](./index.md#STATE_DISABLE_ROTATE_WHEN_SCALING)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_DOUBLE_TAP_ENABLED](./index.md#STATE_DOUBLE_TAP_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_FLING_ANIMATION_ENABLED](./index.md#STATE_FLING_ANIMATION_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_HAS_SAVED_STATE](./index.md#STATE_HAS_SAVED_STATE)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_HORIZONAL_SCROLL_ENABLED](./index.md#STATE_HORIZONAL_SCROLL_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_INCREASE_ROTATE_THRESHOLD](./index.md#STATE_INCREASE_ROTATE_THRESHOLD)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_INCREASE_SCALE_THRESHOLD](./index.md#STATE_INCREASE_SCALE_THRESHOLD)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_LOGO_ENABLED](./index.md#STATE_LOGO_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_LOGO_GRAVITY](./index.md#STATE_LOGO_GRAVITY)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_LOGO_MARGIN_BOTTOM](./index.md#STATE_LOGO_MARGIN_BOTTOM)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_LOGO_MARGIN_LEFT](./index.md#STATE_LOGO_MARGIN_LEFT)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_LOGO_MARGIN_RIGHT](./index.md#STATE_LOGO_MARGIN_RIGHT)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_LOGO_MARGIN_TOP](./index.md#STATE_LOGO_MARGIN_TOP)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_QUICK_ZOOM_ENABLED](./index.md#STATE_QUICK_ZOOM_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ROTATE_ANIMATION_ENABLED](./index.md#STATE_ROTATE_ANIMATION_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ROTATE_ENABLED](./index.md#STATE_ROTATE_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_SCALE_ANIMATION_ENABLED](./index.md#STATE_SCALE_ANIMATION_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_SCROLL_ENABLED](./index.md#STATE_SCROLL_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_TILT_ENABLED](./index.md#STATE_TILT_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_USER_FOCAL_POINT](./index.md#STATE_USER_FOCAL_POINT)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ZOOM_ENABLED](./index.md#STATE_ZOOM_ENABLED)` |   |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[STATE_ZOOM_RATE](./index.md#STATE_ZOOM_RATE)` |   |
    | `static final [Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html "class or interface in java.util")` | `[TRIMBLE_MAPS_LOCALE](./index.md#TRIMBLE_MAPS_LOCALE)` |

    Default Locale for data processing (ex: String.toLowerCase(TRIMBLE\_MAPS\_LOCALE, "foo"))

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TRIMBLE_MAPS_SHARED_PREFERENCES](./index.md#TRIMBLE_MAPS_SHARED_PREFERENCES)` |

    The name of the desired preferences file for Android's SharedPreferences.

     |
    | `static final float` | `[UNMEASURED](./index.md#UNMEASURED)` |

    Unmeasured state

     |
    | `static final long` | `[VELOCITY_THRESHOLD_IGNORE_FLING](./index.md#VELOCITY_THRESHOLD_IGNORE_FLING)` |

    Velocity threshold for a fling gesture

     |
    | `static final float` | `[ZOOM_RATE](./index.md#ZOOM_RATE)` |

    Zoom value multiplier for scale gestures.

     |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[TrimbleMapsConstants](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### TRIMBLE\_MAPS\_LOCALE

        ```
        public static final Locale TRIMBLE_MAPS_LOCALE
        ```

        Default Locale for data processing (ex: String.toLowerCase(TRIMBLE\_MAPS\_LOCALE, "foo"))

    -   ### TRIMBLE\_MAPS\_SHARED\_PREFERENCES

        ```
        public static final String TRIMBLE_MAPS_SHARED_PREFERENCES
        ```

        The name of the desired preferences file for Android's SharedPreferences.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.TRIMBLE_MAPS_SHARED_PREFERENCES)

    -   ### KEY\_META\_DATA\_SET\_STORAGE\_EXTERNAL

        ```
        public static final String KEY_META_DATA_SET_STORAGE_EXTERNAL
        ```

        Key used to switch storage to external in AndroidManifest.xml

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.KEY_META_DATA_SET_STORAGE_EXTERNAL)

    -   ### DEFAULT\_SET\_STORAGE\_EXTERNAL

        ```
        public static final boolean DEFAULT_SET_STORAGE_EXTERNAL
        ```

        Default value for KEY\_META\_DATA\_SET\_STORAGE\_EXTERNAL (default is internal storage)

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.DEFAULT_SET_STORAGE_EXTERNAL)

    -   ### KEY\_META\_DATA\_MEASURE\_TILE\_DOWNLOAD\_ON

        ```
        public static final String KEY_META_DATA_MEASURE_TILE_DOWNLOAD_ON
        ```

        Key used to switch Tile Download Measuring on/off in AndroidManifest.xml

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.KEY_META_DATA_MEASURE_TILE_DOWNLOAD_ON)

    -   ### DEFAULT\_MEASURE\_TILE\_DOWNLOAD\_ON

        ```
        public static final boolean DEFAULT_MEASURE_TILE_DOWNLOAD_ON
        ```

        Default value for KEY\_META\_DATA\_MEASURE\_TILE\_DOWNLOAD\_ON (default is off)

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.DEFAULT_MEASURE_TILE_DOWNLOAD_ON)

    -   ### KEY\_PREFERENCE\_SKU\_TOKEN

        ```
        public static final String KEY_PREFERENCE_SKU_TOKEN
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.KEY_PREFERENCE_SKU_TOKEN)

    -   ### KEY\_META\_DATA\_MANAGE\_SKU\_TOKEN

        ```
        public static final String KEY_META_DATA_MANAGE_SKU_TOKEN
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.KEY_META_DATA_MANAGE_SKU_TOKEN)

    -   ### DEFAULT\_MANAGE\_SKU\_TOKEN

        ```
        public static final boolean DEFAULT_MANAGE_SKU_TOKEN
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.DEFAULT_MANAGE_SKU_TOKEN)

    -   ### DEFAULT\_FONT

        ```
        public static final String DEFAULT_FONT
        ```

        Default value for font fallback for local ideograph fonts

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.DEFAULT_FONT)

    -   ### UNMEASURED

        ```
        public static final float UNMEASURED
        ```

        Unmeasured state

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.UNMEASURED)

    -   ### ANIMATION\_DURATION

        ```
        public static final int ANIMATION_DURATION
        ```

        Default animation time

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.ANIMATION_DURATION)

    -   ### ANIMATION\_DURATION\_SHORT

        ```
        public static final int ANIMATION_DURATION_SHORT
        ```

        Default short animation time

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.ANIMATION_DURATION_SHORT)

    -   ### ANIMATION\_DURATION\_FLING\_BASE

        ```
        public static final long ANIMATION_DURATION_FLING_BASE
        ```

        Animation time of a fling gesture

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.ANIMATION_DURATION_FLING_BASE)

    -   ### VELOCITY\_THRESHOLD\_IGNORE\_FLING

        ```
        public static final long VELOCITY_THRESHOLD_IGNORE_FLING
        ```

        Velocity threshold for a fling gesture

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.VELOCITY_THRESHOLD_IGNORE_FLING)

    -   ### ANGLE\_THRESHOLD\_IGNORE\_VERTICAL\_FLING

        ```
        public static final long ANGLE_THRESHOLD_IGNORE_VERTICAL_FLING
        ```

        Vertical angle threshold for a horizontal disabled fling gesture

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.ANGLE_THRESHOLD_IGNORE_VERTICAL_FLING)

    -   ### ROTATION\_THRESHOLD\_INCREASE\_WHEN\_SCALING

        ```
        @Deprecated public static final float ROTATION_THRESHOLD_INCREASE_WHEN_SCALING
        ```

        Deprecated.

        unused, see [`UiSettings.setDisableRotateWhenScaling(boolean)`](../../maps/UiSettings/index.md#setDisableRotateWhenScaling\(boolean\))

        Value by which the default rotation threshold will be increased when scaling

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.ROTATION_THRESHOLD_INCREASE_WHEN_SCALING)

    -   ### MAX\_ABSOLUTE\_SCALE\_VELOCITY\_CHANGE

        ```
        public static final double MAX_ABSOLUTE_SCALE_VELOCITY_CHANGE
        ```

        Maximum absolute zoom change for multi-pointer scale velocity animation

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MAX_ABSOLUTE_SCALE_VELOCITY_CHANGE)

    -   ### QUICK\_ZOOM\_MAX\_ZOOM\_CHANGE

        ```
        public static final double QUICK_ZOOM_MAX_ZOOM_CHANGE
        ```

        Maximum possible zoom change during the quick zoom gesture executed across the whole screen

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.QUICK_ZOOM_MAX_ZOOM_CHANGE)

    -   ### SCALE\_VELOCITY\_ANIMATION\_DURATION\_MULTIPLIER

        ```
        public static final double SCALE_VELOCITY_ANIMATION_DURATION_MULTIPLIER
        ```

        Scale velocity animation duration multiplier.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.SCALE_VELOCITY_ANIMATION_DURATION_MULTIPLIER)

    -   ### MINIMUM\_ANGULAR\_VELOCITY

        ```
        @Deprecated public static final float MINIMUM_ANGULAR_VELOCITY
        ```

        Deprecated.

        unused, see [`ROTATE_VELOCITY_RATIO_THRESHOLD`](./index.md#ROTATE_VELOCITY_RATIO_THRESHOLD)

        Minimum angular velocity for rotation animation

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MINIMUM_ANGULAR_VELOCITY)

    -   ### SCALE\_VELOCITY\_RATIO\_THRESHOLD

        ```
        public static final double SCALE_VELOCITY_RATIO_THRESHOLD
        ```

        Last scale span delta to XY velocity ratio required to execute scale velocity animation.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.SCALE_VELOCITY_RATIO_THRESHOLD)

    -   ### ROTATE\_VELOCITY\_RATIO\_THRESHOLD

        ```
        public static final double ROTATE_VELOCITY_RATIO_THRESHOLD
        ```

        Last rotation delta to XY velocity ratio required to execute rotation velocity animation.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.ROTATE_VELOCITY_RATIO_THRESHOLD)

    -   ### SCHEDULED\_ANIMATION\_TIMEOUT

        ```
        public static final long SCHEDULED_ANIMATION_TIMEOUT
        ```

        Time within which user needs to lift fingers for velocity animation to start.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.SCHEDULED_ANIMATION_TIMEOUT)

    -   ### MAXIMUM\_ANGULAR\_VELOCITY

        ```
        public static final float MAXIMUM_ANGULAR_VELOCITY
        ```

        Maximum angular velocity for rotation animation

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MAXIMUM_ANGULAR_VELOCITY)

    -   ### SHOVE\_PIXEL\_CHANGE\_FACTOR

        ```
        public static final float SHOVE_PIXEL_CHANGE_FACTOR
        ```

        Factor to calculate tilt change based on pixel change during shove gesture.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.SHOVE_PIXEL_CHANGE_FACTOR)

    -   ### MINIMUM\_ZOOM

        ```
        public static final float MINIMUM_ZOOM
        ```

        The currently supported minimum zoom level.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MINIMUM_ZOOM)

    -   ### MAXIMUM\_ZOOM

        ```
        public static final float MAXIMUM_ZOOM
        ```

        The currently supported maximum zoom level.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MAXIMUM_ZOOM)

    -   ### MINIMUM\_PITCH

        ```
        public static final float MINIMUM_PITCH
        ```

        The currently supported minimum pitch level.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MINIMUM_PITCH)

    -   ### MAXIMUM\_PITCH

        ```
        public static final float MAXIMUM_PITCH
        ```

        The currently supported maximum pitch level.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MAXIMUM_PITCH)

    -   ### MAXIMUM\_TILT

        ```
        public static final double MAXIMUM_TILT
        ```

        The currently supported maximum tilt value.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MAXIMUM_TILT)

    -   ### MINIMUM\_TILT

        ```
        public static final double MINIMUM_TILT
        ```

        The currently supported minimum tilt value.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MINIMUM_TILT)

    -   ### MAXIMUM\_DIRECTION

        ```
        public static final double MAXIMUM_DIRECTION
        ```

        The currently supported maximum direction

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MAXIMUM_DIRECTION)

    -   ### MINIMUM\_DIRECTION

        ```
        public static final double MINIMUM_DIRECTION
        ```

        The currently supported minimum direction

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MINIMUM_DIRECTION)

    -   ### MINIMUM\_SCALE\_FACTOR\_CLAMP

        ```
        @Deprecated public static final float MINIMUM_SCALE_FACTOR_CLAMP
        ```

        Deprecated.

        unused

        The currently used minimum scale factor to clamp to when a quick zoom gesture occurs

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MINIMUM_SCALE_FACTOR_CLAMP)

    -   ### MAXIMUM\_SCALE\_FACTOR\_CLAMP

        ```
        @Deprecated public static final float MAXIMUM_SCALE_FACTOR_CLAMP
        ```

        Deprecated.

        unused

        The currently used maximum scale factor to clamp to when a quick zoom gesture occurs

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.MAXIMUM_SCALE_FACTOR_CLAMP)

    -   ### ZOOM\_RATE

        ```
        public static final float ZOOM_RATE
        ```

        Zoom value multiplier for scale gestures.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.ZOOM_RATE)

    -   ### FRAG\_ARG\_TRIMBLEMAPSMAPOPTIONS

        ```
        public static final String FRAG_ARG_TRIMBLEMAPSMAPOPTIONS
        ```

        Fragment Argument Key for TrimbleMapsMapOptions

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.FRAG_ARG_TRIMBLEMAPSMAPOPTIONS)

    -   ### LAYER\_ID\_ANNOTATIONS

        ```
        public static final String LAYER_ID_ANNOTATIONS
        ```

        Layer Id of annotations layer

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.LAYER_ID_ANNOTATIONS)

    -   ### STATE\_HAS\_SAVED\_STATE

        ```
        public static final String STATE_HAS_SAVED_STATE
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_HAS_SAVED_STATE)

    -   ### STATE\_CAMERA\_POSITION

        ```
        public static final String STATE_CAMERA_POSITION
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_CAMERA_POSITION)

    -   ### STATE\_ZOOM\_ENABLED

        ```
        public static final String STATE_ZOOM_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ZOOM_ENABLED)

    -   ### STATE\_SCROLL\_ENABLED

        ```
        public static final String STATE_SCROLL_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_SCROLL_ENABLED)

    -   ### STATE\_HORIZONAL\_SCROLL\_ENABLED

        ```
        public static final String STATE_HORIZONAL_SCROLL_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_HORIZONAL_SCROLL_ENABLED)

    -   ### STATE\_ROTATE\_ENABLED

        ```
        public static final String STATE_ROTATE_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ROTATE_ENABLED)

    -   ### STATE\_TILT\_ENABLED

        ```
        public static final String STATE_TILT_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_TILT_ENABLED)

    -   ### STATE\_DOUBLE\_TAP\_ENABLED

        ```
        public static final String STATE_DOUBLE_TAP_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_DOUBLE_TAP_ENABLED)

    -   ### STATE\_QUICK\_ZOOM\_ENABLED

        ```
        public static final String STATE_QUICK_ZOOM_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_QUICK_ZOOM_ENABLED)

    -   ### STATE\_ZOOM\_RATE

        ```
        public static final String STATE_ZOOM_RATE
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ZOOM_RATE)

    -   ### STATE\_DEBUG\_ACTIVE

        ```
        public static final String STATE_DEBUG_ACTIVE
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_DEBUG_ACTIVE)

    -   ### STATE\_COMPASS\_ENABLED

        ```
        public static final String STATE_COMPASS_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_ENABLED)

    -   ### STATE\_COMPASS\_GRAVITY

        ```
        public static final String STATE_COMPASS_GRAVITY
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_GRAVITY)

    -   ### STATE\_COMPASS\_MARGIN\_LEFT

        ```
        public static final String STATE_COMPASS_MARGIN_LEFT
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_MARGIN_LEFT)

    -   ### STATE\_COMPASS\_MARGIN\_TOP

        ```
        public static final String STATE_COMPASS_MARGIN_TOP
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_MARGIN_TOP)

    -   ### STATE\_COMPASS\_MARGIN\_RIGHT

        ```
        public static final String STATE_COMPASS_MARGIN_RIGHT
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_MARGIN_RIGHT)

    -   ### STATE\_COMPASS\_MARGIN\_BOTTOM

        ```
        public static final String STATE_COMPASS_MARGIN_BOTTOM
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_MARGIN_BOTTOM)

    -   ### STATE\_COMPASS\_FADE\_WHEN\_FACING\_NORTH

        ```
        public static final String STATE_COMPASS_FADE_WHEN_FACING_NORTH
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_FADE_WHEN_FACING_NORTH)

    -   ### STATE\_COMPASS\_IMAGE\_BITMAP

        ```
        public static final String STATE_COMPASS_IMAGE_BITMAP
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_IMAGE_BITMAP)

    -   ### STATE\_COMPASS\_IMAGE\_RES

        ```
        public static final String STATE_COMPASS_IMAGE_RES
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_COMPASS_IMAGE_RES)

    -   ### STATE\_LOGO\_GRAVITY

        ```
        public static final String STATE_LOGO_GRAVITY
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_LOGO_GRAVITY)

    -   ### STATE\_LOGO\_MARGIN\_LEFT

        ```
        public static final String STATE_LOGO_MARGIN_LEFT
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_LOGO_MARGIN_LEFT)

    -   ### STATE\_LOGO\_MARGIN\_TOP

        ```
        public static final String STATE_LOGO_MARGIN_TOP
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_LOGO_MARGIN_TOP)

    -   ### STATE\_LOGO\_MARGIN\_RIGHT

        ```
        public static final String STATE_LOGO_MARGIN_RIGHT
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_LOGO_MARGIN_RIGHT)

    -   ### STATE\_LOGO\_MARGIN\_BOTTOM

        ```
        public static final String STATE_LOGO_MARGIN_BOTTOM
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_LOGO_MARGIN_BOTTOM)

    -   ### STATE\_LOGO\_ENABLED

        ```
        public static final String STATE_LOGO_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_LOGO_ENABLED)

    -   ### STATE\_ATTRIBUTION\_GRAVITY

        ```
        public static final String STATE_ATTRIBUTION_GRAVITY
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ATTRIBUTION_GRAVITY)

    -   ### STATE\_ATTRIBUTION\_MARGIN\_LEFT

        ```
        public static final String STATE_ATTRIBUTION_MARGIN_LEFT
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ATTRIBUTION_MARGIN_LEFT)

    -   ### STATE\_ATTRIBUTION\_MARGIN\_TOP

        ```
        public static final String STATE_ATTRIBUTION_MARGIN_TOP
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ATTRIBUTION_MARGIN_TOP)

    -   ### STATE\_ATTRIBUTION\_MARGIN\_RIGHT

        ```
        public static final String STATE_ATTRIBUTION_MARGIN_RIGHT
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ATTRIBUTION_MARGIN_RIGHT)

    -   ### STATE\_ATTRIBUTION\_MARGIN\_BOTTOM

        ```
        public static final String STATE_ATTRIBUTION_MARGIN_BOTTOM
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ATTRIBUTION_MARGIN_BOTTOM)

    -   ### STATE\_ATTRIBUTION\_ENABLED

        ```
        public static final String STATE_ATTRIBUTION_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ATTRIBUTION_ENABLED)

    -   ### STATE\_DESELECT\_MARKER\_ON\_TAP

        ```
        public static final String STATE_DESELECT_MARKER_ON_TAP
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_DESELECT_MARKER_ON_TAP)

    -   ### STATE\_USER\_FOCAL\_POINT

        ```
        public static final String STATE_USER_FOCAL_POINT
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_USER_FOCAL_POINT)

    -   ### STATE\_SCALE\_ANIMATION\_ENABLED

        ```
        public static final String STATE_SCALE_ANIMATION_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_SCALE_ANIMATION_ENABLED)

    -   ### STATE\_ROTATE\_ANIMATION\_ENABLED

        ```
        public static final String STATE_ROTATE_ANIMATION_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_ROTATE_ANIMATION_ENABLED)

    -   ### STATE\_FLING\_ANIMATION\_ENABLED

        ```
        public static final String STATE_FLING_ANIMATION_ENABLED
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_FLING_ANIMATION_ENABLED)

    -   ### STATE\_INCREASE\_ROTATE\_THRESHOLD

        ```
        public static final String STATE_INCREASE_ROTATE_THRESHOLD
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_INCREASE_ROTATE_THRESHOLD)

    -   ### STATE\_DISABLE\_ROTATE\_WHEN\_SCALING

        ```
        public static final String STATE_DISABLE_ROTATE_WHEN_SCALING
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_DISABLE_ROTATE_WHEN_SCALING)

    -   ### STATE\_INCREASE\_SCALE\_THRESHOLD

        ```
        public static final String STATE_INCREASE_SCALE_THRESHOLD
        ```

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.constants.TrimbleMapsConstants.STATE_INCREASE_SCALE_THRESHOLD)

-   ## Constructor Details

    -   ### TrimbleMapsConstants

        ```
        public TrimbleMapsConstants()
        ```
