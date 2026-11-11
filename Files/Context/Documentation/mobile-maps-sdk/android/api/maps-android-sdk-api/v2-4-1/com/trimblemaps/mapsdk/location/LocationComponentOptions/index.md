---
title: "Class LocationComponentOptions"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/LocationComponentOptions.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:28.010Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class LocationComponentOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.LocationComponentOptions

-   **All Implemented Interfaces:** `android.os.Parcelable`

* * *

public class LocationComponentOptions extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

This class exposes options for the Location Component. The options can be set by defining a style in your apps style.xml file and passing in directly into the [`LocationComponent`](../LocationComponent/index.md) class. Alternatively, if properties need to be changed at runtime depending on a specific state, you can build an instance of this class, setting the values you desire, and then passing it into either the [`LocationComponent`](../LocationComponent/index.md) activation method (if it isn't initialized yet) or [`LocationComponent.applyStyle(LocationComponentOptions)`](../LocationComponent/index.md#applyStyle\(com.trimblemaps.mapsdk.location.LocationComponentOptions\)).

When the [`createFromAttributes(Context, int)`](./index.md#createFromAttributes\(android.content.Context,int\)) methods called, any attributes not found inside the style will revert back to using their default set values. Likewise, when building a new [`LocationComponentOptions`](./index.md) class using the builder, any options neglecting to be set will reset to their default values.

If you would like to keep your custom style changes while modifying a single attribute, you can get the currently used options object using [`LocationComponent.getLocationComponentOptions()`](../LocationComponent/index.md#getLocationComponentOptions\(\)) and it's `toBuilder` method to modify a single entry while also maintaining the other settings. Once your modifications have been made, you'll need to pass it back into the location component using [`LocationComponent.applyStyle(LocationComponentOptions)`](../LocationComponent/index.md#applyStyle\(com.trimblemaps.mapsdk.location.LocationComponentOptions\)).

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static class`  | `[LocationComponentOptions.Builder](../LocationComponentOptions.Builder/index.md)` |
    Builder class for constructing a new instance of [`LocationComponentOptions`](./index.md).

     |

    ## Nested classes/interfaces inherited from interface android.os.Parcelable

    `android.os.Parcelable.ClassLoaderCreator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>, android.os.Parcelable.Creator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>`

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final float` | `[CIRCLE_PULSING_MAX_RADIUS_DEFAULT](./index.md#CIRCLE_PULSING_MAX_RADIUS_DEFAULT)` |
    Default maximum radius of the LocationComponent circle when it's pulsing.

     |
    | `static final android.os.Parcelable.Creator<[LocationComponentOptions](./index.md)>` | `[CREATOR](./index.md#CREATOR)` |   |

    ### Fields inherited from interface android.os.Parcelable

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    |   | `[LocationComponentOptions](./index.md#%3Cinit%3E\(float,int,int,java.lang.String,int,java.lang.String,int,java.lang.String,int,java.lang.String,int,java.lang.String,int,java.lang.String,java.lang.Integer,java.lang.Integer,java.lang.Integer,java.lang.Integer,java.lang.Integer,float,boolean,long,int%5B%5D,float,float,boolean,float,float,android.graphics.RectF,java.lang.String,java.lang.String,float,boolean,boolean,java.lang.Boolean,java.lang.Boolean,java.lang.Integer,float,float,float,android.view.animation.Interpolator\))(float accuracyAlpha, int accuracyColor, int backgroundDrawableStale, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") backgroundStaleName, int foregroundDrawableStale, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") foregroundStaleName, int gpsDrawable, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") gpsName, int foregroundDrawable, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") foregroundName, int backgroundDrawable, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") backgroundName, int bearingDrawable, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") bearingName, [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") bearingTintColor, [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") foregroundTintColor, [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") backgroundTintColor, [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") foregroundStaleTintColor, [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") backgroundStaleTintColor, float elevation, boolean enableStaleState, long staleStateTimeout, int[] padding, float maxZoomIconScale, float minZoomIconScale, boolean trackingGesturesManagement, float trackingInitialMoveThreshold, float trackingMultiFingerMoveThreshold, android.graphics.RectF trackingMultiFingerProtectedMoveArea, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerAbove, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerBelow, float trackingAnimationDurationMultiplier, boolean compassAnimationEnabled, boolean accuracyAnimationEnabled, [Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") pulseEnabled, [Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") pulseFadeEnabled, [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") pulseColor, float pulseSingleDuration, float pulseMaxRadius, float pulseAlpha, android.view.animation.Interpolator pulseInterpolator)` |   |
    | `protected` | `[LocationComponentOptions](./index.md#%3Cinit%3E\(android.os.Parcel\))(android.os.Parcel in)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `float` | `[accuracyAlpha](./index.md#accuracyAlpha\(\))()` |
    Set the opacity of the accuracy view to a value from 0 to 1, where 0 means the accuracy view is completely transparent and 1 means the view is completely opaque.

     |
    | `boolean` | `[accuracyAnimationEnabled](./index.md#accuracyAnimationEnabled\(\))()` |

    Enable or disable smooth animation of the accuracy circle around the user's position.

     |
    | `int` | `[accuracyColor](./index.md#accuracyColor\(\))()` |

    Solid color to use as the accuracy view color property.

     |
    | `int` | `[backgroundDrawable](./index.md#backgroundDrawable\(\))()` |

    Defines the drawable used for the background state icon.

     |
    | `int` | `[backgroundDrawableStale](./index.md#backgroundDrawableStale\(\))()` |

    Defines the drawable used for the stale background icon.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[backgroundName](./index.md#backgroundName\(\))()` |

    String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_backgroundDrawable.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[backgroundStaleName](./index.md#backgroundStaleName\(\))()` |

    String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will use this image in place of the provided or default trimblemaps\_foregroundDrawableStale.

     |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[backgroundStaleTintColor](./index.md#backgroundStaleTintColor\(\))()` |

    Defines the background stale color as an integer.

     |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[backgroundTintColor](./index.md#backgroundTintColor\(\))()` |

    Defines the background color as an integer.

     |
    | `int` | `[bearingDrawable](./index.md#bearingDrawable\(\))()` |

    Defines the drawable used for the bearing icon.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[bearingName](./index.md#bearingName\(\))()` |

    String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_bearingDrawable.

     |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[bearingTintColor](./index.md#bearingTintColor\(\))()` |

    Defines the bearing icon color as an integer.

     |
    | `static [LocationComponentOptions.Builder](../LocationComponentOptions.Builder/index.md)` | `[builder](./index.md#builder\(android.content.Context\))(android.content.Context context)` |

    Build a new instance of the [`LocationComponentOptions`](./index.md) class with all the attributes set automatically to their defined defaults in this library.

     |
    | `boolean` | `[compassAnimationEnabled](./index.md#compassAnimationEnabled\(\))()` |

    Enable or disable smooth animation of compass values for [`CameraMode`](../modes/CameraMode/index.md) and [`RenderMode`](../modes/RenderMode/index.md).

     |
    | `static [LocationComponentOptions](./index.md)` | `[createFromAttributes](./index.md#createFromAttributes\(android.content.Context,int\))(android.content.Context context, int styleRes)` |

    Construct a new Location Component Options class using the attributes found within a style resource.

     |
    | `int` | `[describeContents](./index.md#describeContents\(\))()` |   |
    | `float` | `[elevation](./index.md#elevation\(\))()` |

    Sets the base elevation of this view, in pixels.

     |
    | `boolean` | `[enableStaleState](./index.md#enableStaleState\(\))()` |

    Enable or disable to stale state mode.

     |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |   |
    | `int` | `[foregroundDrawable](./index.md#foregroundDrawable\(\))()` |

    Supply a Drawable that is to be rendered on top of all of the content in the Location LayerComponent layer stack.

     |
    | `int` | `[foregroundDrawableStale](./index.md#foregroundDrawableStale\(\))()` |

    Defines the drawable used for the stale foreground icon.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[foregroundName](./index.md#foregroundName\(\))()` |

    String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_foregroundDrawable.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[foregroundStaleName](./index.md#foregroundStaleName\(\))()` |

    String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_foregroundDrawableStale.

     |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[foregroundStaleTintColor](./index.md#foregroundStaleTintColor\(\))()` |

    Defines the foreground stale color as an integer.

     |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[foregroundTintColor](./index.md#foregroundTintColor\(\))()` |

    Defines the foreground color as an integer.

     |
    | `int` | `[gpsDrawable](./index.md#gpsDrawable\(\))()` |

    Defines the drawable used for the navigation state icon.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[gpsName](./index.md#gpsName\(\))()` |

    String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_gpsDrawable.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[layerAbove](./index.md#layerAbove\(\))()` |

    Gets the id of the layer that's referenced when placing the component on the map using [`Style.addLayerAbove(Layer, String)`](../../maps/Style/index.md#addLayerAbove\(com.trimblemaps.mapsdk.style.layers.Layer,java.lang.String\)).

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[layerBelow](./index.md#layerBelow\(\))()` |

    Gets the id of the layer that's referenced when placing the component on the map using [`Style.addLayerBelow(Layer, String)`](../../maps/Style/index.md#addLayerBelow\(com.trimblemaps.mapsdk.style.layers.Layer,java.lang.String\)).

     |
    | `float` | `[maxZoomIconScale](./index.md#maxZoomIconScale\(\))()` |

    The scale factor of the location icon when the map is zoomed in.

     |
    | `float` | `[minZoomIconScale](./index.md#minZoomIconScale\(\))()` |

    The scale factor of the location icon when the map is zoomed out.

     |
    | `int[]` | `[padding](./index.md#padding\(\))()` |

    Sets the distance from the edges of the map view’s frame to the edges of the map view’s logical viewport.

     |
    | `float` | `[pulseAlpha](./index.md#pulseAlpha\(\))()` |

    The opacity of the LocationComponent's circle as it pulses.

     |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[pulseColor](./index.md#pulseColor\(\))()` |

    Color of the LocationComponent's pulsing circle as it pulses.

     |
    | `[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")` | `[pulseEnabled](./index.md#pulseEnabled\(\))()` |

    Enable or disable the LocationComponent's pulsing circle.

     |
    | `[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")` | `[pulseFadeEnabled](./index.md#pulseFadeEnabled\(\))()` |

    Enable or disable fading of the LocationComponent's pulsing circle.

     |
    | `android.view.animation.Interpolator` | `[pulseInterpolator](./index.md#pulseInterpolator\(\))()` |

    The interpolator type of animation for the movement of the LocationComponent's circle

     |
    | `float` | `[pulseMaxRadius](./index.md#pulseMaxRadius\(\))()` |

    The maximum radius that a single pulse should expand the LocationComponent's pulsing circle to.

     |
    | `float` | `[pulseSingleDuration](./index.md#pulseSingleDuration\(\))()` |

    The number of milliseconds it takes for a single pulse of the LocationComponent's pulsing circle.

     |
    | `long` | `[staleStateTimeout](./index.md#staleStateTimeout\(\))()` |

    Set the delay before the location icon becomes stale.

     |
    | `[LocationComponentOptions.Builder](../LocationComponentOptions.Builder/index.md)` | `[toBuilder](./index.md#toBuilder\(\))()` |

    Takes the currently constructed [`LocationComponentOptions`](./index.md) object and provides it's builder with all the values set matching the values in this instance.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[toString](./index.md#toString\(\))()` |   |
    | `float` | `[trackingAnimationDurationMultiplier](./index.md#trackingAnimationDurationMultiplier\(\))()` |

    Get the tracking animation duration multiplier.

     |
    | `boolean` | `[trackingGesturesManagement](./index.md#trackingGesturesManagement\(\))()` |

    Returns whether gesture threshold should be adjusted when camera is in one of the tracking modes.

     |
    | `float` | `[trackingInitialMoveThreshold](./index.md#trackingInitialMoveThreshold\(\))()` |

    Minimum single pointer movement in pixels required to break camera tracking.

     |
    | `float` | `[trackingMultiFingerMoveThreshold](./index.md#trackingMultiFingerMoveThreshold\(\))()` |

    Minimum multi pointer movement in pixels required to break camera tracking (for example during scale gesture).

     |
    | `android.graphics.RectF` | `[trackingMultiFingerProtectedMoveArea](./index.md#trackingMultiFingerProtectedMoveArea\(\))()` |

    Protected multi pointer gesture area.

     |
    | `void` | `[writeToParcel](./index.md#writeToParcel\(android.os.Parcel,int\))(android.os.Parcel dest, int flags)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### CIRCLE\_PULSING\_MAX\_RADIUS\_DEFAULT

        ```
        public static final float CIRCLE_PULSING_MAX_RADIUS_DEFAULT
        ```

        Default maximum radius of the LocationComponent circle when it's pulsing.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.LocationComponentOptions.CIRCLE_PULSING_MAX_RADIUS_DEFAULT)

    -   ### CREATOR

        ```
        public static final android.os.Parcelable.Creator<LocationComponentOptions> CREATOR
        ```

-   ## Constructor Details

    -   ### LocationComponentOptions

        ```
        public LocationComponentOptions(float accuracyAlpha, int accuracyColor, int backgroundDrawableStale, @Nullable String backgroundStaleName, int foregroundDrawableStale, @Nullable String foregroundStaleName, int gpsDrawable, @Nullable String gpsName, int foregroundDrawable, @Nullable String foregroundName, int backgroundDrawable, @Nullable String backgroundName, int bearingDrawable, @Nullable String bearingName, @Nullable Integer bearingTintColor, @Nullable Integer foregroundTintColor, @Nullable Integer backgroundTintColor, @Nullable Integer foregroundStaleTintColor, @Nullable Integer backgroundStaleTintColor, float elevation, boolean enableStaleState, long staleStateTimeout, @Nullable int[] padding, float maxZoomIconScale, float minZoomIconScale, boolean trackingGesturesManagement, float trackingInitialMoveThreshold, float trackingMultiFingerMoveThreshold, android.graphics.RectF trackingMultiFingerProtectedMoveArea, String layerAbove, String layerBelow, float trackingAnimationDurationMultiplier, boolean compassAnimationEnabled, boolean accuracyAnimationEnabled, Boolean pulseEnabled, Boolean pulseFadeEnabled, Integer pulseColor, float pulseSingleDuration, float pulseMaxRadius, float pulseAlpha, @Nullable android.view.animation.Interpolator pulseInterpolator)
        ```

    -   ### LocationComponentOptions

        ```
        protected LocationComponentOptions(android.os.Parcel in)
        ```

-   ## Method Details

    -   ### createFromAttributes

        ```
        @NonNull public static LocationComponentOptions createFromAttributes(@NonNull android.content.Context context, @StyleRes int styleRes)
        ```

        Construct a new Location Component Options class using the attributes found within a style resource. It's important to note that you only need to define the attributes you plan to change and can safely ignore the other attributes which will be set to their default value.

        -   **Parameters:** `context` - your activity's context used for acquiring resources
        -   **Returns:** a new [`LocationComponentOptions`](./index.md) object with the settings you defined in your style resource

    -   ### toBuilder

        ```
        @NonNull public LocationComponentOptions.Builder toBuilder()
        ```

        Takes the currently constructed [`LocationComponentOptions`](./index.md) object and provides it's builder with all the values set matching the values in this instance. This allows you to modify a single attribute and then rebuild the object.

        -   **Returns:** the builder which contains the values defined in this current instance as defaults.

    -   ### builder

        ```
        @NonNull public static LocationComponentOptions.Builder builder(@NonNull android.content.Context context)
        ```

        Build a new instance of the [`LocationComponentOptions`](./index.md) class with all the attributes set automatically to their defined defaults in this library. This allows you to adjust a few attributes while leaving the rest alone and maintaining their default behavior.

        -   **Parameters:** `context` - your activities context used to acquire the style resource
        -   **Returns:** the builder which contains the default values defined by the style resource

    -   ### accuracyAlpha

        ```
        public float accuracyAlpha()
        ```

        Set the opacity of the accuracy view to a value from 0 to 1, where 0 means the accuracy view is completely transparent and 1 means the view is completely opaque. References style attribute R.styleable#LocationComponent\_accuracyAlpha

        -   **Returns:** the opacity of the accuracy view

    -   ### accuracyColor

        ```
        @ColorInt public int accuracyColor()
        ```

        Solid color to use as the accuracy view color property. References style attribute R.styleable#LocationComponent\_accuracyColor

        -   **Returns:** the color of the accuracy view

    -   ### backgroundDrawableStale

        ```
        @DrawableRes public int backgroundDrawableStale()
        ```

        Defines the drawable used for the stale background icon. References style attribute R.styleable#LocationComponent\_backgroundDrawableStale

        -   **Returns:** the drawable resource ID

    -   ### backgroundStaleName

        ```
        @Nullable public String backgroundStaleName()
        ```

        String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will use this image in place of the provided or default trimblemaps\_foregroundDrawableStale.

        A maki-icon name (example: "circle-15") may also be provided. These are images that can be loaded with certain styles. Note, this will fail if the provided icon name is not provided by the loaded map style.

        -   **Returns:** String icon or maki-icon name

    -   ### foregroundDrawableStale

        ```
        @DrawableRes public int foregroundDrawableStale()
        ```

        Defines the drawable used for the stale foreground icon. References style attribute R.styleable#LocationComponent\_foregroundDrawableStale

        -   **Returns:** the drawable resource ID

    -   ### foregroundStaleName

        ```
        @Nullable public String foregroundStaleName()
        ```

        String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_foregroundDrawableStale.

        A maki-icon name (example: "circle-15") may also be provided. These are images that can be loaded with certain styles. Note, this will fail if the provided icon name is not provided by the loaded map style.

        -   **Returns:** String icon or maki-icon name

    -   ### gpsDrawable

        ```
        @DrawableRes public int gpsDrawable()
        ```

        Defines the drawable used for the navigation state icon. References style attribute R.styleable#LocationComponent\_gpsDrawable

        -   **Returns:** the drawable resource ID

    -   ### gpsName

        ```
        @Nullable public String gpsName()
        ```

        String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_gpsDrawable.

        A maki-icon name (example: "circle-15") may also be provided. These are images that can be loaded with certain styles. Note, this will fail if the provided icon name is not provided by the loaded map style.

        -   **Returns:** String icon or maki-icon name

    -   ### foregroundDrawable

        ```
        @DrawableRes public int foregroundDrawable()
        ```

        Supply a Drawable that is to be rendered on top of all of the content in the Location LayerComponent layer stack. References style attribute R.styleable#LocationComponent\_foregroundDrawable

        -   **Returns:** the drawable resource used for the foreground layer

    -   ### foregroundName

        ```
        @Nullable public String foregroundName()
        ```

        String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_foregroundDrawable.

        A maki-icon name (example: "circle-15") may also be provided. These are images that can be loaded with certain styles. Note, this will fail if the provided icon name is not provided by the loaded map style.

        -   **Returns:** String icon or maki-icon name

    -   ### backgroundDrawable

        ```
        @DrawableRes public int backgroundDrawable()
        ```

        Defines the drawable used for the background state icon. References style attribute R.styleable#LocationComponent\_backgroundDrawable

        -   **Returns:** the drawable resource ID

    -   ### backgroundName

        ```
        @Nullable public String backgroundName()
        ```

        String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_backgroundDrawable.

        A maki-icon name (example: "circle-15") may also be provided. These are images that can be loaded with certain styles. Note, this will fail if the provided icon name is not provided by the loaded map style.

        -   **Returns:** String icon or maki-icon name

    -   ### bearingDrawable

        ```
        @DrawableRes public int bearingDrawable()
        ```

        Defines the drawable used for the bearing icon. References style attribute R.styleable#LocationComponent\_bearingDrawable

        -   **Returns:** the drawable resource ID

    -   ### bearingName

        ```
        @Nullable public String bearingName()
        ```

        String image name, identical to one used in the first parameter of [`Style.addImage(String, Bitmap)`](../../maps/Style/index.md#addImage\(java.lang.String,android.graphics.Bitmap\)), the component, will used this image in place of the provided or default trimblemaps\_bearingDrawable.

        A maki-icon name (example: "circle-15") may also be provided. These are images that can be loaded with certain styles. Note, this will fail if the provided icon name is not provided by the loaded map style.

        -   **Returns:** String icon or maki-icon name

    -   ### bearingTintColor

        ```
        @ColorInt @Nullable public Integer bearingTintColor()
        ```

        Defines the bearing icon color as an integer. References style attribute R.styleable#LocationComponent\_bearingTintColor

        -   **Returns:** the color integer resource

    -   ### foregroundTintColor

        ```
        @ColorInt @Nullable public Integer foregroundTintColor()
        ```

        Defines the foreground color as an integer. References style attribute R.styleable#LocationComponent\_foregroundTintColor

        -   **Returns:** the color integer resource

    -   ### backgroundTintColor

        ```
        @ColorInt @Nullable public Integer backgroundTintColor()
        ```

        Defines the background color as an integer. References style attribute R.styleable#LocationComponent\_backgroundTintColor

        -   **Returns:** the color integer resource

    -   ### foregroundStaleTintColor

        ```
        @ColorInt @Nullable public Integer foregroundStaleTintColor()
        ```

        Defines the foreground stale color as an integer. References style attribute R.styleable#LocationComponent\_foregroundStaleTintColor

        -   **Returns:** the color integer resource

    -   ### backgroundStaleTintColor

        ```
        @ColorInt @Nullable public Integer backgroundStaleTintColor()
        ```

        Defines the background stale color as an integer. References style attribute R.styleable#LocationComponent\_backgroundStaleTintColor

        -   **Returns:** the color integer resource

    -   ### elevation

        ```
        @Dimension public float elevation()
        ```

        Sets the base elevation of this view, in pixels. To turn off the shadow that appears under the location icon, set the elevation to 0. References style attribute R.styleable#LocationComponent\_elevation

        -   **Returns:** the elevation currently set for the location component icon

    -   ### enableStaleState

        ```
        public boolean enableStaleState()
        ```

        Enable or disable to stale state mode. This mode indicates to the user that the location being displayed on the map hasn't been updated in a specific amount of time. References style attribute R.styleable#LocationComponent\_enableStaleState

        -   **Returns:** whether the stale state mode is enabled or not

    -   ### staleStateTimeout

        ```
        public long staleStateTimeout()
        ```

        Set the delay before the location icon becomes stale. The timer begins approximately when a new location update comes in and using this defined time, if an update hasn't occured by the end, the location is considered stale. References style attribute R.styleable#LocationComponent\_staleStateDelay

        -   **Returns:** the duration in milliseconds which it should take before the location is considered stale

    -   ### padding

        ```
        @Nullable public int[] padding()
        ```

        Sets the distance from the edges of the map view’s frame to the edges of the map view’s logical viewport. When the value of this property is equal to {0,0,0,0}, viewport properties such as \`centerCoordinate\` assume a viewport that matches the map view’s frame. Otherwise, those properties are inset, excluding part of the frame from the viewport. For instance, if the only the top edge is inset, the map center is effectively shifted downward.

        -   **Returns:** integer array of padding values

    -   ### maxZoomIconScale

        ```
        public float maxZoomIconScale()
        ```

        The scale factor of the location icon when the map is zoomed in. Scaling is linear.

        -   **Returns:** icon scale factor

    -   ### minZoomIconScale

        ```
        public float minZoomIconScale()
        ```

        The scale factor of the location icon when the map is zoomed out. Scaling is linear.

        -   **Returns:** icon scale factor

    -   ### trackingGesturesManagement

        ```
        public boolean trackingGesturesManagement()
        ```

        Returns whether gesture threshold should be adjusted when camera is in one of the tracking modes. This will adjust the focal point and increase thresholds to enable camera manipulation, like zooming in and out, without breaking tracking.

        **Note**: If set to true, this can overwrite some of the gesture thresholds and the custom `AndroidGesturesManager` that was set with [`TrimbleMapsMap.setGesturesManager(AndroidGesturesManager, boolean, boolean)`](../../maps/TrimbleMapsMap/index.md#setGesturesManager\(com.trimblemaps.android.gestures.AndroidGesturesManager,boolean,boolean\)).

        -   **Returns:** true if gestures are adjusted when in one of the camera tracking modes, false otherwise
        -   **See Also:**
            -   [`LocationComponentOptions.Builder.trackingInitialMoveThreshold(float)`](../LocationComponentOptions.Builder/index.md#trackingInitialMoveThreshold\(float\))
            -   [`LocationComponentOptions.Builder.trackingMultiFingerMoveThreshold(float)`](../LocationComponentOptions.Builder/index.md#trackingMultiFingerMoveThreshold\(float\))
            -   [`LocationComponentOptions.Builder.trackingMultiFingerProtectedMoveArea(RectF)`](../LocationComponentOptions.Builder/index.md#trackingMultiFingerProtectedMoveArea\(android.graphics.RectF\))

    -   ### trackingInitialMoveThreshold

        ```
        public float trackingInitialMoveThreshold()
        ```

        Minimum single pointer movement in pixels required to break camera tracking.

        -   **Returns:** the minimum movement

    -   ### trackingMultiFingerMoveThreshold

        ```
        public float trackingMultiFingerMoveThreshold()
        ```

        Minimum multi pointer movement in pixels required to break camera tracking (for example during scale gesture).

        -   **Returns:** the minimum movement

    -   ### trackingMultiFingerProtectedMoveArea

        ```
        @Nullable public android.graphics.RectF trackingMultiFingerProtectedMoveArea()
        ```

        Protected multi pointer gesture area. When the camera is in a tracking mode, any multi finger gesture with focal point inside the provided screen coordinate rectangle is not going to break the tracking.

        Best paired with the [`LocationComponentOptions.Builder.trackingMultiFingerMoveThreshold(float)`](../LocationComponentOptions.Builder/index.md#trackingMultiFingerMoveThreshold\(float\)) set to 0 or a relatively small value to not interfere with gestures outside of the defined rectangle.

        -   **Returns:** the protected multi finger area while camera is tracking

    -   ### layerAbove

        ```
        public String layerAbove()
        ```

        Gets the id of the layer that's referenced when placing the component on the map using [`Style.addLayerAbove(Layer, String)`](../../maps/Style/index.md#addLayerAbove\(com.trimblemaps.mapsdk.style.layers.Layer,java.lang.String\)).

        The component is going to placed directly above this layer.

        -   **Returns:** layerAbove the id of the layer the component is going to placed directly above.

    -   ### layerBelow

        ```
        public String layerBelow()
        ```

        Gets the id of the layer that's referenced when placing the component on the map using [`Style.addLayerBelow(Layer, String)`](../../maps/Style/index.md#addLayerBelow\(com.trimblemaps.mapsdk.style.layers.Layer,java.lang.String\)).

        The component is going to placed directly below this layer.

        -   **Returns:** layerBelow the id of the layer the component is going to placed directly below.

    -   ### trackingAnimationDurationMultiplier

        ```
        public float trackingAnimationDurationMultiplier()
        ```

        Get the tracking animation duration multiplier.

        -   **Returns:** tracking animation duration multiplier

    -   ### compassAnimationEnabled

        ```
        public boolean compassAnimationEnabled()
        ```

        Enable or disable smooth animation of compass values for [`CameraMode`](../modes/CameraMode/index.md) and [`RenderMode`](../modes/RenderMode/index.md).

        -   **Returns:** whether smooth compass animation is enabled

    -   ### accuracyAnimationEnabled

        ```
        public boolean accuracyAnimationEnabled()
        ```

        Enable or disable smooth animation of the accuracy circle around the user's position.

        -   **Returns:** whether smooth animation of the accuracy circle is enabled

    -   ### pulseEnabled

        ```
        public Boolean pulseEnabled()
        ```

        Enable or disable the LocationComponent's pulsing circle.

        -   **Returns:** whether the LocationComponent's pulsing circle is enabled

    -   ### pulseFadeEnabled

        ```
        public Boolean pulseFadeEnabled()
        ```

        Enable or disable fading of the LocationComponent's pulsing circle. If it fades, the circle's opacity decreases as its radius increases.

        -   **Returns:** whether fading of the LocationComponent's pulsing circle is enabled

    -   ### pulseColor

        ```
        public Integer pulseColor()
        ```

        Color of the LocationComponent's pulsing circle as it pulses.

        -   **Returns:** the current set color of the circle

    -   ### pulseSingleDuration

        ```
        public float pulseSingleDuration()
        ```

        The number of milliseconds it takes for a single pulse of the LocationComponent's pulsing circle.

        -   **Returns:** the current set length of time for a single pulse

    -   ### pulseMaxRadius

        ```
        public float pulseMaxRadius()
        ```

        The maximum radius that a single pulse should expand the LocationComponent's pulsing circle to.

        -   **Returns:** the maximum radius that the pulsing circle will expand to.

    -   ### pulseAlpha

        ```
        public float pulseAlpha()
        ```

        The opacity of the LocationComponent's circle as it pulses. The expected range is 0 to 1. An opacity of 1 makes the layer fully visible.

        -   **Returns:** the current opacity of the LocationComponent's pulsing circle

    -   ### pulseInterpolator

        ```
        @Nullable public android.view.animation.Interpolator pulseInterpolator()
        ```

        The interpolator type of animation for the movement of the LocationComponent's circle

        -   **Returns:** the current set type of animation interpolator for the pulsing circle

    -   ### toString

        ```
        @NonNull public String toString()
        ```

        -   **Overrides:** `[toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### equals

        ```
        public boolean equals(Object o)
        ```

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### hashCode

        ```
        public int hashCode()
        ```

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### describeContents

        ```
        public int describeContents()
        ```

        -   **Specified by:** `describeContents` in interface `android.os.Parcelable`

    -   ### writeToParcel

        ```
        public void writeToParcel(android.os.Parcel dest, int flags)
        ```

        -   **Specified by:** `writeToParcel` in interface `android.os.Parcelable`
