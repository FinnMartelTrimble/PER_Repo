---
title: "Class CircleLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/CircleLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:05.467Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class CircleLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.CircleLayer

* * *

@UiThread public class CircleLayer extends [Layer](../Layer/index.md)

A filled circle.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[CircleLayer](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |
    Creates a CircleLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getCircleBlur](./index.md#getCircleBlur\(\))()` |
    Get the CircleBlur property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getCircleBlurTransition](./index.md#getCircleBlurTransition\(\))()` |

    Get the CircleBlur property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getCircleColor](./index.md#getCircleColor\(\))()` |

    Get the CircleColor property

     |
    | `int` | `[getCircleColorAsInt](./index.md#getCircleColorAsInt\(\))()` |

    The fill color of the circle.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getCircleColorTransition](./index.md#getCircleColorTransition\(\))()` |

    Get the CircleColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getCircleOpacity](./index.md#getCircleOpacity\(\))()` |

    Get the CircleOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getCircleOpacityTransition](./index.md#getCircleOpacityTransition\(\))()` |

    Get the CircleOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getCirclePitchAlignment](./index.md#getCirclePitchAlignment\(\))()` |

    Get the CirclePitchAlignment property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getCirclePitchScale](./index.md#getCirclePitchScale\(\))()` |

    Get the CirclePitchScale property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getCircleRadius](./index.md#getCircleRadius\(\))()` |

    Get the CircleRadius property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getCircleRadiusTransition](./index.md#getCircleRadiusTransition\(\))()` |

    Get the CircleRadius property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getCircleSortKey](./index.md#getCircleSortKey\(\))()` |

    Get the CircleSortKey property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getCircleStrokeColor](./index.md#getCircleStrokeColor\(\))()` |

    Get the CircleStrokeColor property

     |
    | `int` | `[getCircleStrokeColorAsInt](./index.md#getCircleStrokeColorAsInt\(\))()` |

    The stroke color of the circle.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getCircleStrokeColorTransition](./index.md#getCircleStrokeColorTransition\(\))()` |

    Get the CircleStrokeColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getCircleStrokeOpacity](./index.md#getCircleStrokeOpacity\(\))()` |

    Get the CircleStrokeOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getCircleStrokeOpacityTransition](./index.md#getCircleStrokeOpacityTransition\(\))()` |

    Get the CircleStrokeOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getCircleStrokeWidth](./index.md#getCircleStrokeWidth\(\))()` |

    Get the CircleStrokeWidth property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getCircleStrokeWidthTransition](./index.md#getCircleStrokeWidthTransition\(\))()` |

    Get the CircleStrokeWidth property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getCircleTranslate](./index.md#getCircleTranslate\(\))()` |

    Get the CircleTranslate property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getCircleTranslateAnchor](./index.md#getCircleTranslateAnchor\(\))()` |

    Get the CircleTranslateAnchor property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getCircleTranslateTransition](./index.md#getCircleTranslateTransition\(\))()` |

    Get the CircleTranslate property transition options

     |
    | `[Expression](../../expressions/Expression/index.md)` | `[getFilter](./index.md#getFilter\(\))()` |

    Get a single expression filter.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceId](./index.md#getSourceId\(\))()` |

    Get the source id.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceLayer](./index.md#getSourceLayer\(\))()` |

    Get the source layer.

     |
    | `protected void` | `[initialize](./index.md#initialize\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |   |
    | `void` | `[setCircleBlurTransition](./index.md#setCircleBlurTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the CircleBlur property transition options

     |
    | `void` | `[setCircleColorTransition](./index.md#setCircleColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the CircleColor property transition options

     |
    | `void` | `[setCircleOpacityTransition](./index.md#setCircleOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the CircleOpacity property transition options

     |
    | `void` | `[setCircleRadiusTransition](./index.md#setCircleRadiusTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the CircleRadius property transition options

     |
    | `void` | `[setCircleStrokeColorTransition](./index.md#setCircleStrokeColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the CircleStrokeColor property transition options

     |
    | `void` | `[setCircleStrokeOpacityTransition](./index.md#setCircleStrokeOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the CircleStrokeOpacity property transition options

     |
    | `void` | `[setCircleStrokeWidthTransition](./index.md#setCircleStrokeWidthTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the CircleStrokeWidth property transition options

     |
    | `void` | `[setCircleTranslateTransition](./index.md#setCircleTranslateTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the CircleTranslate property transition options

     |
    | `void` | `[setFilter](./index.md#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `void` | `[setSourceLayer](./index.md#setSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source layer.

     |
    | `[CircleLayer](./index.md)` | `[withFilter](./index.md#withFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `[CircleLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |
    | `[CircleLayer](./index.md)` | `[withSourceLayer](./index.md#withSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source Layer.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### CircleLayer

        ```
        public CircleLayer(String layerId, String sourceId)
        ```

        Creates a CircleLayer.

        -   **Parameters:** `layerId` - the id of the layer

-   ## Method Details

    -   ### initialize

        ```
        protected void initialize(String layerId, String sourceId)
        ```

    -   ### setSourceLayer

        ```
        public void setSourceLayer(String sourceLayer)
        ```

        Set the source layer.

        -   **Parameters:** `sourceLayer` - the source layer to set

    -   ### withSourceLayer

        ```
        @NonNull public CircleLayer withSourceLayer(String sourceLayer)
        ```

        Set the source Layer.

        -   **Parameters:** `sourceLayer` - the source layer to set
        -   **Returns:** This

    -   ### getSourceId

        ```
        @NonNull public String getSourceId()
        ```

        Get the source id.

        -   **Returns:** id of the source

    -   ### getSourceLayer

        ```
        @NonNull public String getSourceLayer()
        ```

        Get the source layer.

        -   **Returns:** sourceLayer the source layer to get

    -   ### setFilter

        ```
        public void setFilter(@NonNull Expression filter)
        ```

        Set a single expression filter.

        -   **Parameters:** `filter` - the expression filter to set

    -   ### withFilter

        ```
        @NonNull public CircleLayer withFilter(@NonNull Expression filter)
        ```

        Set a single expression filter.

        -   **Parameters:** `filter` - the expression filter to set
        -   **Returns:** This

    -   ### getFilter

        ```
        @Nullable public Expression getFilter()
        ```

        Get a single expression filter.

        -   **Returns:** the expression filter to get

    -   ### withProperties

        ```
        @NonNull public CircleLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getCircleSortKey

        ```
        @NonNull public PropertyValue<Float> getCircleSortKey()
        ```

        Get the CircleSortKey property

        -   **Returns:** property wrapper value around Float

    -   ### getCircleRadius

        ```
        @NonNull public PropertyValue<Float> getCircleRadius()
        ```

        Get the CircleRadius property

        -   **Returns:** property wrapper value around Float

    -   ### getCircleRadiusTransition

        ```
        @NonNull public TransitionOptions getCircleRadiusTransition()
        ```

        Get the CircleRadius property transition options

        -   **Returns:** transition options for Float

    -   ### setCircleRadiusTransition

        ```
        public void setCircleRadiusTransition(@NonNull TransitionOptions options)
        ```

        Set the CircleRadius property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getCircleColor

        ```
        @NonNull public PropertyValue<String> getCircleColor()
        ```

        Get the CircleColor property

        -   **Returns:** property wrapper value around String

    -   ### getCircleColorAsInt

        ```
        @ColorInt public int getCircleColorAsInt()
        ```

        The fill color of the circle.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getCircleColorTransition

        ```
        @NonNull public TransitionOptions getCircleColorTransition()
        ```

        Get the CircleColor property transition options

        -   **Returns:** transition options for String

    -   ### setCircleColorTransition

        ```
        public void setCircleColorTransition(@NonNull TransitionOptions options)
        ```

        Set the CircleColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getCircleBlur

        ```
        @NonNull public PropertyValue<Float> getCircleBlur()
        ```

        Get the CircleBlur property

        -   **Returns:** property wrapper value around Float

    -   ### getCircleBlurTransition

        ```
        @NonNull public TransitionOptions getCircleBlurTransition()
        ```

        Get the CircleBlur property transition options

        -   **Returns:** transition options for Float

    -   ### setCircleBlurTransition

        ```
        public void setCircleBlurTransition(@NonNull TransitionOptions options)
        ```

        Set the CircleBlur property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getCircleOpacity

        ```
        @NonNull public PropertyValue<Float> getCircleOpacity()
        ```

        Get the CircleOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getCircleOpacityTransition

        ```
        @NonNull public TransitionOptions getCircleOpacityTransition()
        ```

        Get the CircleOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setCircleOpacityTransition

        ```
        public void setCircleOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the CircleOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getCircleTranslate

        ```
        @NonNull public PropertyValue<Float[]> getCircleTranslate()
        ```

        Get the CircleTranslate property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getCircleTranslateTransition

        ```
        @NonNull public TransitionOptions getCircleTranslateTransition()
        ```

        Get the CircleTranslate property transition options

        -   **Returns:** transition options for Float\[\]

    -   ### setCircleTranslateTransition

        ```
        public void setCircleTranslateTransition(@NonNull TransitionOptions options)
        ```

        Set the CircleTranslate property transition options

        -   **Parameters:** `options` - transition options for Float\[\]

    -   ### getCircleTranslateAnchor

        ```
        @NonNull public PropertyValue<String> getCircleTranslateAnchor()
        ```

        Get the CircleTranslateAnchor property

        -   **Returns:** property wrapper value around String

    -   ### getCirclePitchScale

        ```
        @NonNull public PropertyValue<String> getCirclePitchScale()
        ```

        Get the CirclePitchScale property

        -   **Returns:** property wrapper value around String

    -   ### getCirclePitchAlignment

        ```
        @NonNull public PropertyValue<String> getCirclePitchAlignment()
        ```

        Get the CirclePitchAlignment property

        -   **Returns:** property wrapper value around String

    -   ### getCircleStrokeWidth

        ```
        @NonNull public PropertyValue<Float> getCircleStrokeWidth()
        ```

        Get the CircleStrokeWidth property

        -   **Returns:** property wrapper value around Float

    -   ### getCircleStrokeWidthTransition

        ```
        @NonNull public TransitionOptions getCircleStrokeWidthTransition()
        ```

        Get the CircleStrokeWidth property transition options

        -   **Returns:** transition options for Float

    -   ### setCircleStrokeWidthTransition

        ```
        public void setCircleStrokeWidthTransition(@NonNull TransitionOptions options)
        ```

        Set the CircleStrokeWidth property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getCircleStrokeColor

        ```
        @NonNull public PropertyValue<String> getCircleStrokeColor()
        ```

        Get the CircleStrokeColor property

        -   **Returns:** property wrapper value around String

    -   ### getCircleStrokeColorAsInt

        ```
        @ColorInt public int getCircleStrokeColorAsInt()
        ```

        The stroke color of the circle.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getCircleStrokeColorTransition

        ```
        @NonNull public TransitionOptions getCircleStrokeColorTransition()
        ```

        Get the CircleStrokeColor property transition options

        -   **Returns:** transition options for String

    -   ### setCircleStrokeColorTransition

        ```
        public void setCircleStrokeColorTransition(@NonNull TransitionOptions options)
        ```

        Set the CircleStrokeColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getCircleStrokeOpacity

        ```
        @NonNull public PropertyValue<Float> getCircleStrokeOpacity()
        ```

        Get the CircleStrokeOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getCircleStrokeOpacityTransition

        ```
        @NonNull public TransitionOptions getCircleStrokeOpacityTransition()
        ```

        Get the CircleStrokeOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setCircleStrokeOpacityTransition

        ```
        public void setCircleStrokeOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the CircleStrokeOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
