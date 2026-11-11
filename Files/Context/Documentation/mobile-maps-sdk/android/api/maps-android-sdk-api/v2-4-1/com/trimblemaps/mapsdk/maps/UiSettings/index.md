---
title: "Class UiSettings"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/UiSettings.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:29.810Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class UiSettings

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.UiSettings

* * *

public final class UiSettings extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Settings for the user interface of a TrimbleMapsMap. To obtain this interface, call getUiSettings().

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[areAllGesturesEnabled](./index.md#areAllGesturesEnabled\(\))()` |
    Retrieves the current status of whether all gestures are enabled.

     |
    | `[AttributionDialogManager](../AttributionDialogManager/index.md)` | `[getAttributionDialogManager](./index.md#getAttributionDialogManager\(\))()` |

    Get the custom attribution dialog manager.

     |
    | `int` | `[getAttributionGravity](./index.md#getAttributionGravity\(\))()` |

    Returns the gravity value of the logo

     |
    | `int` | `[getAttributionMarginBottom](./index.md#getAttributionMarginBottom\(\))()` |

    Returns the bottom side margin of the logo in pixels.

     |
    | `int` | `[getAttributionMarginLeft](./index.md#getAttributionMarginLeft\(\))()` |

    Returns the left side margin of the attribution view in pixels.

     |
    | `int` | `[getAttributionMarginRight](./index.md#getAttributionMarginRight\(\))()` |

    Returns the right side margin of the attribution view in pixels.

     |
    | `int` | `[getAttributionMarginTop](./index.md#getAttributionMarginTop\(\))()` |

    Returns the top side margin of the attribution view in pixels.

     |
    | `int` | `[getCompassGravity](./index.md#getCompassGravity\(\))()` |

    Returns the gravity value of the CompassView

     |
    | `android.graphics.drawable.Drawable` | `[getCompassImage](./index.md#getCompassImage\(\))()` |

    Get the current configured CompassView image.

     |
    | `int` | `[getCompassMarginBottom](./index.md#getCompassMarginBottom\(\))()` |

    Returns the bottom side margin of CompassView in pixels.

     |
    | `int` | `[getCompassMarginLeft](./index.md#getCompassMarginLeft\(\))()` |

    Returns the left side margin of CompassView in pixels.

     |
    | `int` | `[getCompassMarginRight](./index.md#getCompassMarginRight\(\))()` |

    Returns the right side margin of CompassView in pixels.

     |
    | `int` | `[getCompassMarginTop](./index.md#getCompassMarginTop\(\))()` |

    Returns the top side margin of CompassView in pixels.

     |
    | `long` | `[getFlingAnimationBaseTime](./index.md#getFlingAnimationBaseTime\(\))()` |   |
    | `long` | `[getFlingThreshold](./index.md#getFlingThreshold\(\))()` |   |
    | `android.graphics.PointF` | `[getFocalPoint](./index.md#getFocalPoint\(\))()` |

    Returns the gesture focal point

     |
    | `float` | `[getHeight](./index.md#getHeight\(\))()` |

    Returns the measured height of the MapView

     |
    | `int` | `[getLogoGravity](./index.md#getLogoGravity\(\))()` |

    Returns the gravity value of the logo

     |
    | `int` | `[getLogoMarginBottom](./index.md#getLogoMarginBottom\(\))()` |

    Returns the bottom side margin of the logo in pixels.

     |
    | `int` | `[getLogoMarginLeft](./index.md#getLogoMarginLeft\(\))()` |

    Returns the left side margin of the logo in pixels.

     |
    | `int` | `[getLogoMarginRight](./index.md#getLogoMarginRight\(\))()` |

    Returns the right side margin of the logo in pixels.

     |
    | `int` | `[getLogoMarginTop](./index.md#getLogoMarginTop\(\))()` |

    Returns the top side margin of the logo in pixels.

     |
    | `float` | `[getWidth](./index.md#getWidth\(\))()` |

    Returns the measured width of the MapView

     |
    | `float` | `[getZoomRate](./index.md#getZoomRate\(\))()` |

    Returns zoom gesture rate, including pinch to zoom and quick scale.

     |
    | `void` | `[invalidate](./index.md#invalidate\(\))()` |

    Invalidates the ViewSettings instances shown on top of the MapView

     |
    | `boolean` | `[isAttributionEnabled](./index.md#isAttributionEnabled\(\))()` |

    Returns whether the attribution is enabled.

     |
    | `boolean` | `[isCompassEnabled](./index.md#isCompassEnabled\(\))()` |

    Returns whether the compass is enabled.

     |
    | `boolean` | `[isCompassFadeWhenFacingNorth](./index.md#isCompassFadeWhenFacingNorth\(\))()` |

    Returns whether the compass performs a fading animation out when facing north.

     |
    | `boolean` | `[isDeselectMarkersOnTap](./index.md#isDeselectMarkersOnTap\(\))()` |

    Gets whether the markers are automatically deselected (and therefore, their infowindows closed) when a map tap is detected.

     |
    | `boolean` | `[isDisableRotateWhenScaling](./index.md#isDisableRotateWhenScaling\(\))()` |

    Returns whether rotation gesture detector is disabled when scale is detected first.

     |
    | `boolean` | `[isDoubleTapGesturesEnabled](./index.md#isDoubleTapGesturesEnabled\(\))()` |

    Returns whether the user may zoom the map with a double tap.

     |
    | `boolean` | `[isFlingVelocityAnimationEnabled](./index.md#isFlingVelocityAnimationEnabled\(\))()` |

    Returns whether fling velocity animation should execute after users finishes a gesture.

     |
    | `boolean` | `[isHorizontalScrollGesturesEnabled](./index.md#isHorizontalScrollGesturesEnabled\(\))()` |

    Returns whether the user may scroll horizontally around the map.

     |
    | `boolean` | `[isIncreaseRotateThresholdWhenScaling](./index.md#isIncreaseRotateThresholdWhenScaling\(\))()` |

    Deprecated.

    unused, see [`isDisableRotateWhenScaling()`](./index.md#isDisableRotateWhenScaling\(\)) instead

     |
    | `boolean` | `[isIncreaseScaleThresholdWhenRotating](./index.md#isIncreaseScaleThresholdWhenRotating\(\))()` |

    Returns whether scale threshold should be increase whenever rotation is detected.

     |
    | `boolean` | `[isLogoEnabled](./index.md#isLogoEnabled\(\))()` |

    Returns whether the logo is enabled.

     |
    | `boolean` | `[isQuickZoomGesturesEnabled](./index.md#isQuickZoomGesturesEnabled\(\))()` |

    Returns whether the user may zoom the map by tapping twice, holding and moving the pointer up and down.

     |
    | `boolean` | `[isRotateGesturesEnabled](./index.md#isRotateGesturesEnabled\(\))()` |

    Returns whether the user may rotate the map.

     |
    | `boolean` | `[isRotateVelocityAnimationEnabled](./index.md#isRotateVelocityAnimationEnabled\(\))()` |

    Returns whether rotate velocity animation should execute after users finishes a gesture.

     |
    | `boolean` | `[isScaleVelocityAnimationEnabled](./index.md#isScaleVelocityAnimationEnabled\(\))()` |

    Returns whether scale velocity animation should execute after users finishes a gesture.

     |
    | `boolean` | `[isScrollGesturesEnabled](./index.md#isScrollGesturesEnabled\(\))()` |

    Returns whether the user may scroll around the map.

     |
    | `boolean` | `[isTiltGesturesEnabled](./index.md#isTiltGesturesEnabled\(\))()` |

    Returns whether the user may tilt the map.

     |
    | `boolean` | `[isZoomGesturesEnabled](./index.md#isZoomGesturesEnabled\(\))()` |

    Returns whether the user may zoom the map.

     |
    | `void` | `[setAllGesturesEnabled](./index.md#setAllGesturesEnabled\(boolean\))(boolean enabled)` |

    Sets the preference for whether all gestures should be enabled or disabled.

     |
    | `void` | `[setAllVelocityAnimationsEnabled](./index.md#setAllVelocityAnimationsEnabled\(boolean\))(boolean allVelocityAnimationsEnabled)` |

    Set whether all velocity animations should execute after users finishes a gesture.

     |
    | `void` | `[setAttributionDialogManager](./index.md#setAttributionDialogManager\(com.trimblemaps.mapsdk.maps.AttributionDialogManager\))([AttributionDialogManager](../AttributionDialogManager/index.md) attributionDialogManager)` |

    Set a custom attribution dialog manager.

     |
    | `void` | `[setAttributionEnabled](./index.md#setAttributionEnabled\(boolean\))(boolean enabled)` |

    Enables or disables the attribution.

     |
    | `void` | `[setAttributionGravity](./index.md#setAttributionGravity\(int\))(int gravity)` |

    Sets the gravity of the attribution.

     |
    | `void` | `[setAttributionMargins](./index.md#setAttributionMargins\(int,int,int,int\))(int left, int top, int right, int bottom)` |

    Sets the margins of the attribution view in pixels.

     |
    | `void` | `[setAttributionTintColor](./index.md#setAttributionTintColor\(int\))(int tintColor)` |

    Sets the tint of the attribution view.

     |
    | `void` | `[setCompassEnabled](./index.md#setCompassEnabled\(boolean\))(boolean compassEnabled)` |

    Enables or disables the compass.

     |
    | `void` | `[setCompassFadeFacingNorth](./index.md#setCompassFadeFacingNorth\(boolean\))(boolean compassFadeFacingNorth)` |

    Enables or disables fading of the compass when facing north.

     |
    | `void` | `[setCompassGravity](./index.md#setCompassGravity\(int\))(int gravity)` |

    Sets the gravity of the compass view.

     |
    | `void` | `[setCompassImage](./index.md#setCompassImage\(android.graphics.drawable.Drawable\))(android.graphics.drawable.Drawable compass)` |

    Specifies the CompassView image.

     |
    | `void` | `[setCompassMargins](./index.md#setCompassMargins\(int,int,int,int\))(int left, int top, int right, int bottom)` |

    Sets the margins of the compass view in pixels.

     |
    | `void` | `[setDeselectMarkersOnTap](./index.md#setDeselectMarkersOnTap\(boolean\))(boolean deselectMarkersOnTap)` |

    Sets whether the markers are automatically deselected (and therefore, their infowindows closed) when a map tap is detected.

     |
    | `void` | `[setDisableRotateWhenScaling](./index.md#setDisableRotateWhenScaling\(boolean\))(boolean disableRotateWhenScaling)` |

    Set whether rotation gesture detector should be disabled when scale is detected first.

     |
    | `void` | `[setDoubleTapGesturesEnabled](./index.md#setDoubleTapGesturesEnabled\(boolean\))(boolean doubleTapGesturesEnabled)` |

    Changes whether the user may zoom the map with a double tap.

     |
    | `void` | `[setFlingAnimationBaseTime](./index.md#setFlingAnimationBaseTime\(long\))(long t)` |   |
    | `void` | `[setFlingThreshold](./index.md#setFlingThreshold\(long\))(long t)` |   |
    | `void` | `[setFlingVelocityAnimationEnabled](./index.md#setFlingVelocityAnimationEnabled\(boolean\))(boolean flingVelocityAnimationEnabled)` |

    Set whether fling velocity animation should execute after users finishes a gesture.

     |
    | `void` | `[setFocalPoint](./index.md#setFocalPoint\(android.graphics.PointF\))(android.graphics.PointF focalPoint)` |

    Sets the focal point used as center for a gesture

     |
    | `void` | `[setHorizontalScrollGesturesEnabled](./index.md#setHorizontalScrollGesturesEnabled\(boolean\))(boolean horizontalScrollGesturesEnabled)` |

    Changes whether the user may scroll horizontally around the map.

     |
    | `void` | `[setIncreaseRotateThresholdWhenScaling](./index.md#setIncreaseRotateThresholdWhenScaling\(boolean\))(boolean increaseRotateThresholdWhenScaling)` |

    Deprecated.

    unused, see [`setDisableRotateWhenScaling(boolean)`](./index.md#setDisableRotateWhenScaling\(boolean\)) instead

     |
    | `void` | `[setIncreaseScaleThresholdWhenRotating](./index.md#setIncreaseScaleThresholdWhenRotating\(boolean\))(boolean increaseScaleThresholdWhenRotating)` |

    set whether scale threshold should be increase whenever rotation is detected.

     |
    | `void` | `[setLogoEnabled](./index.md#setLogoEnabled\(boolean\))(boolean enabled)` |

    Enables or disables the TrimbleMaps logo.

     |
    | `void` | `[setLogoGravity](./index.md#setLogoGravity\(int\))(int gravity)` |

    Sets the gravity of the logo view.

     |
    | `void` | `[setLogoMargins](./index.md#setLogoMargins\(int,int,int,int\))(int left, int top, int right, int bottom)` |

    Sets the margins of the logo view in pixels.

     |
    | `void` | `[setQuickZoomGesturesEnabled](./index.md#setQuickZoomGesturesEnabled\(boolean\))(boolean quickZoomGesturesEnabled)` |

    Changes whether the user may zoom the map by tapping twice, holding and moving the pointer up and down.

     |
    | `void` | `[setRotateGesturesEnabled](./index.md#setRotateGesturesEnabled\(boolean\))(boolean rotateGesturesEnabled)` |

    Changes whether the user may rotate the map.

     |
    | `void` | `[setRotateVelocityAnimationEnabled](./index.md#setRotateVelocityAnimationEnabled\(boolean\))(boolean rotateVelocityAnimationEnabled)` |

    Set whether rotate velocity animation should execute after users finishes a gesture.

     |
    | `void` | `[setScaleVelocityAnimationEnabled](./index.md#setScaleVelocityAnimationEnabled\(boolean\))(boolean scaleVelocityAnimationEnabled)` |

    Set whether scale velocity animation should execute after users finishes a gesture.

     |
    | `void` | `[setScrollGesturesEnabled](./index.md#setScrollGesturesEnabled\(boolean\))(boolean scrollGesturesEnabled)` |

    Changes whether the user may scroll around the map.

     |
    | `void` | `[setTiltGesturesEnabled](./index.md#setTiltGesturesEnabled\(boolean\))(boolean tiltGesturesEnabled)` |

    Changes whether the user may tilt the map.

     |
    | `void` | `[setZoomGesturesEnabled](./index.md#setZoomGesturesEnabled\(boolean\))(boolean zoomGesturesEnabled)` |

    Changes whether the user may zoom the map.

     |
    | `void` | `[setZoomRate](./index.md#setZoomRate\(float\))(float zoomRate)` |

    Sets zoom gesture rate, including pinch to zoom and quick scale.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getFlingAnimationBaseTime

        ```
        public long getFlingAnimationBaseTime()
        ```

    -   ### getFlingThreshold

        ```
        public long getFlingThreshold()
        ```

    -   ### setFlingAnimationBaseTime

        ```
        public void setFlingAnimationBaseTime(long t)
        ```

    -   ### setFlingThreshold

        ```
        public void setFlingThreshold(long t)
        ```

    -   ### setCompassEnabled

        ```
        public void setCompassEnabled(boolean compassEnabled)
        ```

        Enables or disables the compass. The compass is an icon on the map that indicates the direction of north on the map. When a user clicks the compass, the camera orients itself to its default orientation and fades away shortly after. If disabled, the compass will never be displayed.

        By default, the compass is enabled.

        -   **Parameters:** `compassEnabled` - True to enable the compass; false to disable the compass.

    -   ### isCompassEnabled

        ```
        public boolean isCompassEnabled()
        ```

        Returns whether the compass is enabled.

        -   **Returns:** True if the compass is enabled; false if the compass is disabled.

    -   ### setCompassGravity

        ```
        @UiThread public void setCompassGravity(int gravity)
        ```

        Sets the gravity of the compass view. Use this to change the corner of the map view that the compass is displayed in.

        By default, the compass is in the top right corner.

        -   **Parameters:** `gravity` - Android SDK Gravity.

    -   ### setCompassFadeFacingNorth

        ```
        public void setCompassFadeFacingNorth(boolean compassFadeFacingNorth)
        ```

        Enables or disables fading of the compass when facing north.

        By default this feature is enabled

        -   **Parameters:** `compassFadeFacingNorth` - True to enable the fading animation; false to disable it

    -   ### setCompassImage

        ```
        public void setCompassImage(@NonNull android.graphics.drawable.Drawable compass)
        ```

        Specifies the CompassView image.

        By default this value is R.drawable.trimblemaps\_compass\_icon.

        -   **Parameters:** `compass` - the drawable to show as image compass

    -   ### isCompassFadeWhenFacingNorth

        ```
        public boolean isCompassFadeWhenFacingNorth()
        ```

        Returns whether the compass performs a fading animation out when facing north.

        -   **Returns:** True if the compass will fade, false if it remains visible

    -   ### getCompassGravity

        ```
        public int getCompassGravity()
        ```

        Returns the gravity value of the CompassView

        -   **Returns:** The gravity

    -   ### setCompassMargins

        ```
        @UiThread public void setCompassMargins(@Px int left, @Px int top, @Px int right, @Px int bottom)
        ```

        Sets the margins of the compass view in pixels. Use this to change the distance of the compass from the map view edge.

        -   **Parameters:** `left` - The left margin in pixels.

    -   ### getCompassMarginLeft

        ```
        @Px public int getCompassMarginLeft()
        ```

        Returns the left side margin of CompassView in pixels.

        -   **Returns:** The left margin in pixels

    -   ### getCompassMarginTop

        ```
        @Px public int getCompassMarginTop()
        ```

        Returns the top side margin of CompassView in pixels.

        -   **Returns:** The top margin in pixels

    -   ### getCompassMarginRight

        ```
        @Px public int getCompassMarginRight()
        ```

        Returns the right side margin of CompassView in pixels.

        -   **Returns:** The right margin in pixels

    -   ### getCompassMarginBottom

        ```
        @Px public int getCompassMarginBottom()
        ```

        Returns the bottom side margin of CompassView in pixels.

        -   **Returns:** The bottom margin in pixels

    -   ### getCompassImage

        ```
        @Nullable public android.graphics.drawable.Drawable getCompassImage()
        ```

        Get the current configured CompassView image.

        -   **Returns:** the drawable used as compass image

    -   ### setLogoEnabled

        ```
        public void setLogoEnabled(boolean enabled)
        ```

        Enables or disables the TrimbleMaps logo.

        By default, the logo is enabled.

        -   **Parameters:** `enabled` - True to enable the logo; false to disable the logo.

    -   ### isLogoEnabled

        ```
        public boolean isLogoEnabled()
        ```

        Returns whether the logo is enabled.

        -   **Returns:** True if the logo is enabled; false if the logo is disabled.

    -   ### setLogoGravity

        ```
        public void setLogoGravity(int gravity)
        ```

        Sets the gravity of the logo view. Use this to change the corner of the map view that the TrimbleMaps logo is displayed in.

        By default, the logo is in the bottom left corner.

        -   **Parameters:** `gravity` - Android SDK Gravity.

    -   ### getLogoGravity

        ```
        public int getLogoGravity()
        ```

        Returns the gravity value of the logo

        -   **Returns:** The gravity

    -   ### setLogoMargins

        ```
        public void setLogoMargins(@Px int left, @Px int top, @Px int right, @Px int bottom)
        ```

        Sets the margins of the logo view in pixels. Use this to change the distance of the TrimbleMaps logo from the map view edge.

        -   **Parameters:** `left` - The left margin in pixels.

    -   ### getLogoMarginLeft

        ```
        @Px public int getLogoMarginLeft()
        ```

        Returns the left side margin of the logo in pixels.

        -   **Returns:** The left margin in pixels

    -   ### getLogoMarginTop

        ```
        @Px public int getLogoMarginTop()
        ```

        Returns the top side margin of the logo in pixels.

        -   **Returns:** The top margin in pixels

    -   ### getLogoMarginRight

        ```
        @Px public int getLogoMarginRight()
        ```

        Returns the right side margin of the logo in pixels.

        -   **Returns:** The right margin in pixels

    -   ### getLogoMarginBottom

        ```
        @Px public int getLogoMarginBottom()
        ```

        Returns the bottom side margin of the logo in pixels.

        -   **Returns:** The bottom margin in pixels

    -   ### setAttributionEnabled

        ```
        public void setAttributionEnabled(boolean enabled)
        ```

        Enables or disables the attribution.

        By default, the attribution is enabled.

        -   **Parameters:** `enabled` - True to enable the attribution; false to disable the attribution.

    -   ### isAttributionEnabled

        ```
        public boolean isAttributionEnabled()
        ```

        Returns whether the attribution is enabled.

        -   **Returns:** True if the attribution is enabled; false if the attribution is disabled.

    -   ### setAttributionDialogManager

        ```
        public void setAttributionDialogManager(@NonNull AttributionDialogManager attributionDialogManager)
        ```

        Set a custom attribution dialog manager.

        Set to null to reset to default behaviour.

        -   **Parameters:** `attributionDialogManager` - the manager class used for showing attribution

    -   ### getAttributionDialogManager

        ```
        @Nullable public AttributionDialogManager getAttributionDialogManager()
        ```

        Get the custom attribution dialog manager.

        -   **Returns:** the active manager class used for showing attribution

    -   ### setAttributionGravity

        ```
        public void setAttributionGravity(int gravity)
        ```

        Sets the gravity of the attribution.

        By default, the attribution is in the bottom left corner next to the TrimbleMaps logo.

        -   **Parameters:** `gravity` - Android SDK Gravity.

    -   ### getAttributionGravity

        ```
        public int getAttributionGravity()
        ```

        Returns the gravity value of the logo

        -   **Returns:** The gravity

    -   ### setAttributionMargins

        ```
        public void setAttributionMargins(@Px int left, @Px int top, @Px int right, @Px int bottom)
        ```

        Sets the margins of the attribution view in pixels.

        -   **Parameters:** `left` - The left margin in pixels.

    -   ### setAttributionTintColor

        ```
        public void setAttributionTintColor(@ColorInt int tintColor)
        ```

        Sets the tint of the attribution view. Use this to change the color of the attribution.

        -   **Parameters:** `tintColor` - Color to tint the attribution.

    -   ### getAttributionMarginLeft

        ```
        @Px public int getAttributionMarginLeft()
        ```

        Returns the left side margin of the attribution view in pixels.

        -   **Returns:** The left margin in pixels

    -   ### getAttributionMarginTop

        ```
        @Px public int getAttributionMarginTop()
        ```

        Returns the top side margin of the attribution view in pixels.

        -   **Returns:** The top margin in pixels

    -   ### getAttributionMarginRight

        ```
        @Px public int getAttributionMarginRight()
        ```

        Returns the right side margin of the attribution view in pixels.

        -   **Returns:** The right margin in pixels

    -   ### getAttributionMarginBottom

        ```
        @Px public int getAttributionMarginBottom()
        ```

        Returns the bottom side margin of the logo in pixels.

        -   **Returns:** The bottom margin in pixels

    -   ### setRotateGesturesEnabled

        ```
        public void setRotateGesturesEnabled(boolean rotateGesturesEnabled)
        ```

        Changes whether the user may rotate the map.

        This setting controls only user interactions with the map. If you set the value to false, you may still change the map location programmatically.

        The default value is true.

        -   **Parameters:** `rotateGesturesEnabled` - If true, rotating is enabled.

    -   ### isRotateGesturesEnabled

        ```
        public boolean isRotateGesturesEnabled()
        ```

        Returns whether the user may rotate the map.

        -   **Returns:** If true, rotating is enabled.

    -   ### setTiltGesturesEnabled

        ```
        public void setTiltGesturesEnabled(boolean tiltGesturesEnabled)
        ```

        Changes whether the user may tilt the map.

        This setting controls only user interactions with the map. If you set the value to false, you may still change the map location programmatically.

        The default value is true.

        -   **Parameters:** `tiltGesturesEnabled` - If true, tilting is enabled.

    -   ### isTiltGesturesEnabled

        ```
        public boolean isTiltGesturesEnabled()
        ```

        Returns whether the user may tilt the map.

        -   **Returns:** If true, tilting is enabled.

    -   ### setZoomGesturesEnabled

        ```
        public void setZoomGesturesEnabled(boolean zoomGesturesEnabled)
        ```

        Changes whether the user may zoom the map.

        This setting controls only user interactions with the map. If you set the value to false, you may still change the map location programmatically.

        The default value is true.

        -   **Parameters:** `zoomGesturesEnabled` - If true, zooming is enabled.

    -   ### isZoomGesturesEnabled

        ```
        public boolean isZoomGesturesEnabled()
        ```

        Returns whether the user may zoom the map.

        -   **Returns:** If true, zooming is enabled.

    -   ### setDoubleTapGesturesEnabled

        ```
        public void setDoubleTapGesturesEnabled(boolean doubleTapGesturesEnabled)
        ```

        Changes whether the user may zoom the map with a double tap.

        This setting controls only user interactions with the map. If you set the value to false, you may still change the map location programmatically.

        The default value is true.

        -   **Parameters:** `doubleTapGesturesEnabled` - If true, zooming with a double tap is enabled.

    -   ### isDoubleTapGesturesEnabled

        ```
        public boolean isDoubleTapGesturesEnabled()
        ```

        Returns whether the user may zoom the map with a double tap.

        -   **Returns:** If true, zooming with a double tap is enabled.

    -   ### isQuickZoomGesturesEnabled

        ```
        public boolean isQuickZoomGesturesEnabled()
        ```

        Returns whether the user may zoom the map by tapping twice, holding and moving the pointer up and down.

        -   **Returns:** If true, zooming by tapping twice and holding is enabled.

    -   ### setQuickZoomGesturesEnabled

        ```
        public void setQuickZoomGesturesEnabled(boolean quickZoomGesturesEnabled)
        ```

        Changes whether the user may zoom the map by tapping twice, holding and moving the pointer up and down.

        This setting controls only user interactions with the map. If you set the value to false, you may still change the map location programmatically.

        The default value is true.

        -   **Parameters:** `quickZoomGesturesEnabled` - If true, zooming by tapping twice and holding is enabled.

    -   ### getZoomRate

        ```
        public float getZoomRate()
        ```

        Returns zoom gesture rate, including pinch to zoom and quick scale.

        -   **Returns:** The zoom rate.

    -   ### setZoomRate

        ```
        public void setZoomRate(@FloatRange(from=0.0) float zoomRate)
        ```

        Sets zoom gesture rate, including pinch to zoom and quick scale.

        Default value is 1.0f.

        -   **Parameters:** `zoomRate` - The zoom rate.

    -   ### isDeselectMarkersOnTap

        ```
        public boolean isDeselectMarkersOnTap()
        ```

        Gets whether the markers are automatically deselected (and therefore, their infowindows closed) when a map tap is detected.

        -   **Returns:** If true, markers are deselected on a map tap.

    -   ### setDeselectMarkersOnTap

        ```
        public void setDeselectMarkersOnTap(boolean deselectMarkersOnTap)
        ```

        Sets whether the markers are automatically deselected (and therefore, their infowindows closed) when a map tap is detected.

        -   **Parameters:** `deselectMarkersOnTap` - determines if markers should be deslected on tap

    -   ### setScrollGesturesEnabled

        ```
        public void setScrollGesturesEnabled(boolean scrollGesturesEnabled)
        ```

        Changes whether the user may scroll around the map.

        This setting controls only user interactions with the map. If you set the value to false, you may still change the map location programmatically.

        The default value is true.

        -   **Parameters:** `scrollGesturesEnabled` - If true, scrolling is enabled.

    -   ### isScrollGesturesEnabled

        ```
        public boolean isScrollGesturesEnabled()
        ```

        Returns whether the user may scroll around the map.

        -   **Returns:** If true, scrolling is enabled.

    -   ### setHorizontalScrollGesturesEnabled

        ```
        public void setHorizontalScrollGesturesEnabled(boolean horizontalScrollGesturesEnabled)
        ```

        Changes whether the user may scroll horizontally around the map.

        This setting controls only user interactions with the map. If you set the value to false, you may still change the map location programmatically.

        The default value is true.

        -   **Parameters:** `horizontalScrollGesturesEnabled` - If true, scrolling horizontally is enabled.

    -   ### isHorizontalScrollGesturesEnabled

        ```
        public boolean isHorizontalScrollGesturesEnabled()
        ```

        Returns whether the user may scroll horizontally around the map.

        -   **Returns:** If true, scrolling horizontally is enabled.

    -   ### isScaleVelocityAnimationEnabled

        ```
        public boolean isScaleVelocityAnimationEnabled()
        ```

        Returns whether scale velocity animation should execute after users finishes a gesture.

        -   **Returns:** If true, scale velocity animation is enabled.

    -   ### setScaleVelocityAnimationEnabled

        ```
        public void setScaleVelocityAnimationEnabled(boolean scaleVelocityAnimationEnabled)
        ```

        Set whether scale velocity animation should execute after users finishes a gesture. True by default.

        -   **Parameters:** `scaleVelocityAnimationEnabled` - If true, scale velocity animation will be enabled.

    -   ### isRotateVelocityAnimationEnabled

        ```
        public boolean isRotateVelocityAnimationEnabled()
        ```

        Returns whether rotate velocity animation should execute after users finishes a gesture.

        -   **Returns:** If true, rotate velocity animation is enabled.

    -   ### setRotateVelocityAnimationEnabled

        ```
        public void setRotateVelocityAnimationEnabled(boolean rotateVelocityAnimationEnabled)
        ```

        Set whether rotate velocity animation should execute after users finishes a gesture. True by default.

        -   **Parameters:** `rotateVelocityAnimationEnabled` - If true, rotate velocity animation will be enabled.

    -   ### isFlingVelocityAnimationEnabled

        ```
        public boolean isFlingVelocityAnimationEnabled()
        ```

        Returns whether fling velocity animation should execute after users finishes a gesture.

        -   **Returns:** If true, fling velocity animation is enabled.

    -   ### setFlingVelocityAnimationEnabled

        ```
        public void setFlingVelocityAnimationEnabled(boolean flingVelocityAnimationEnabled)
        ```

        Set whether fling velocity animation should execute after users finishes a gesture. True by default.

        -   **Parameters:** `flingVelocityAnimationEnabled` - If true, fling velocity animation will be enabled.

    -   ### setAllVelocityAnimationsEnabled

        ```
        public void setAllVelocityAnimationsEnabled(boolean allVelocityAnimationsEnabled)
        ```

        Set whether all velocity animations should execute after users finishes a gesture.

        -   **Parameters:** `allVelocityAnimationsEnabled` - If true, all velocity animations will be enabled.

    -   ### isIncreaseRotateThresholdWhenScaling

        ```
        @Deprecated public boolean isIncreaseRotateThresholdWhenScaling()
        ```

        Deprecated.

        unused, see [`isDisableRotateWhenScaling()`](./index.md#isDisableRotateWhenScaling\(\)) instead

        Returns whether rotation threshold should be increase whenever scale is detected.

        -   **Returns:** If true, rotation threshold will be increased.

    -   ### setIncreaseRotateThresholdWhenScaling

        ```
        @Deprecated public void setIncreaseRotateThresholdWhenScaling(boolean increaseRotateThresholdWhenScaling)
        ```

        Deprecated.

        unused, see [`setDisableRotateWhenScaling(boolean)`](./index.md#setDisableRotateWhenScaling\(boolean\)) instead

        Set whether rotation threshold should be increase whenever scale is detected.

        -   **Parameters:** `increaseRotateThresholdWhenScaling` - If true, rotation threshold will be increased.

    -   ### isDisableRotateWhenScaling

        ```
        public boolean isDisableRotateWhenScaling()
        ```

        Returns whether rotation gesture detector is disabled when scale is detected first.

        -   **Returns:** If true, rotation gesture detector will be disabled when scale is detected first.

    -   ### setDisableRotateWhenScaling

        ```
        public void setDisableRotateWhenScaling(boolean disableRotateWhenScaling)
        ```

        Set whether rotation gesture detector should be disabled when scale is detected first.

        -   **Parameters:** `disableRotateWhenScaling` - If true, rotation gesture detector will be disabled when scale is detected first.

    -   ### isIncreaseScaleThresholdWhenRotating

        ```
        public boolean isIncreaseScaleThresholdWhenRotating()
        ```

        Returns whether scale threshold should be increase whenever rotation is detected.

        -   **Returns:** If true, scale threshold will be increased.

    -   ### setIncreaseScaleThresholdWhenRotating

        ```
        public void setIncreaseScaleThresholdWhenRotating(boolean increaseScaleThresholdWhenRotating)
        ```

        set whether scale threshold should be increase whenever rotation is detected.

        -   **Parameters:** `increaseScaleThresholdWhenRotating` - If true, scale threshold will be increased.

    -   ### setAllGesturesEnabled

        ```
        public void setAllGesturesEnabled(boolean enabled)
        ```

        Sets the preference for whether all gestures should be enabled or disabled.

        This setting controls only user interactions with the map. If you set the value to false, you may still change the map location programmatically.

        The default value is true.

        -   **Parameters:** `enabled` - If true, all gestures are available; otherwise, all gestures are disabled.
        -   **See Also:**
            -   [`)`](./index.md#setZoomGesturesEnabled\(boolean\))
            -   [`setScrollGesturesEnabled(boolean)`](./index.md#setScrollGesturesEnabled\(boolean\))
            -   [`setRotateGesturesEnabled(boolean)`](./index.md#setRotateGesturesEnabled\(boolean\))
            -   [`setTiltGesturesEnabled(boolean)`](./index.md#setTiltGesturesEnabled\(boolean\))
            -   [`setDoubleTapGesturesEnabled(boolean)`](./index.md#setDoubleTapGesturesEnabled\(boolean\))
            -   [`setQuickZoomGesturesEnabled(boolean)`](./index.md#setQuickZoomGesturesEnabled\(boolean\))

    -   ### areAllGesturesEnabled

        ```
        public boolean areAllGesturesEnabled()
        ```

        Retrieves the current status of whether all gestures are enabled.

        -   **Returns:** If true, all gestures are enabled.

    -   ### setFocalPoint

        ```
        public void setFocalPoint(@Nullable android.graphics.PointF focalPoint)
        ```

        Sets the focal point used as center for a gesture

        -   **Parameters:** `focalPoint` - the focal point to be used.

    -   ### getFocalPoint

        ```
        @Nullable public android.graphics.PointF getFocalPoint()
        ```

        Returns the gesture focal point

        -   **Returns:** The focal point

    -   ### getHeight

        ```
        public float getHeight()
        ```

        Returns the measured height of the MapView

        -   **Returns:** height in pixels

    -   ### getWidth

        ```
        public float getWidth()
        ```

        Returns the measured width of the MapView

        -   **Returns:** widht in pixels

    -   ### invalidate

        ```
        public void invalidate()
        ```

        Invalidates the ViewSettings instances shown on top of the MapView
