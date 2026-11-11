---
title: "Class LineLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/LineLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:10.573Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class LineLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.LineLayer

* * *

@UiThread public class LineLayer extends [Layer](../Layer/index.md)

A stroked line.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[LineLayer](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |
    Creates a LineLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[Expression](../../expressions/Expression/index.md)` | `[getFilter](./index.md#getFilter\(\))()` |
    Get a single expression filter.

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getLineBlur](./index.md#getLineBlur\(\))()` |

    Get the LineBlur property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLineBlurTransition](./index.md#getLineBlurTransition\(\))()` |

    Get the LineBlur property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getLineCap](./index.md#getLineCap\(\))()` |

    Get the LineCap property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getLineColor](./index.md#getLineColor\(\))()` |

    Get the LineColor property

     |
    | `int` | `[getLineColorAsInt](./index.md#getLineColorAsInt\(\))()` |

    The color with which the line will be drawn.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLineColorTransition](./index.md#getLineColorTransition\(\))()` |

    Get the LineColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getLineDasharray](./index.md#getLineDasharray\(\))()` |

    Get the LineDasharray property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLineDasharrayTransition](./index.md#getLineDasharrayTransition\(\))()` |

    Get the LineDasharray property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getLineGapWidth](./index.md#getLineGapWidth\(\))()` |

    Get the LineGapWidth property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLineGapWidthTransition](./index.md#getLineGapWidthTransition\(\))()` |

    Get the LineGapWidth property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getLineGradient](./index.md#getLineGradient\(\))()` |

    Get the LineGradient property

     |
    | `int` | `[getLineGradientAsInt](./index.md#getLineGradientAsInt\(\))()` |

    Defines a gradient with which to color a line feature.

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getLineJoin](./index.md#getLineJoin\(\))()` |

    Get the LineJoin property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getLineMiterLimit](./index.md#getLineMiterLimit\(\))()` |

    Get the LineMiterLimit property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getLineOffset](./index.md#getLineOffset\(\))()` |

    Get the LineOffset property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLineOffsetTransition](./index.md#getLineOffsetTransition\(\))()` |

    Get the LineOffset property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getLineOpacity](./index.md#getLineOpacity\(\))()` |

    Get the LineOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLineOpacityTransition](./index.md#getLineOpacityTransition\(\))()` |

    Get the LineOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getLinePattern](./index.md#getLinePattern\(\))()` |

    Get the LinePattern property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLinePatternTransition](./index.md#getLinePatternTransition\(\))()` |

    Get the LinePattern property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getLineRoundLimit](./index.md#getLineRoundLimit\(\))()` |

    Get the LineRoundLimit property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getLineSortKey](./index.md#getLineSortKey\(\))()` |

    Get the LineSortKey property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getLineTranslate](./index.md#getLineTranslate\(\))()` |

    Get the LineTranslate property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getLineTranslateAnchor](./index.md#getLineTranslateAnchor\(\))()` |

    Get the LineTranslateAnchor property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLineTranslateTransition](./index.md#getLineTranslateTransition\(\))()` |

    Get the LineTranslate property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getLineWidth](./index.md#getLineWidth\(\))()` |

    Get the LineWidth property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getLineWidthTransition](./index.md#getLineWidthTransition\(\))()` |

    Get the LineWidth property transition options

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceId](./index.md#getSourceId\(\))()` |

    Get the source id.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceLayer](./index.md#getSourceLayer\(\))()` |

    Get the source layer.

     |
    | `protected void` | `[initialize](./index.md#initialize\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |   |
    | `void` | `[setFilter](./index.md#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `void` | `[setLineBlurTransition](./index.md#setLineBlurTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LineBlur property transition options

     |
    | `void` | `[setLineColorTransition](./index.md#setLineColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LineColor property transition options

     |
    | `void` | `[setLineDasharrayTransition](./index.md#setLineDasharrayTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LineDasharray property transition options

     |
    | `void` | `[setLineGapWidthTransition](./index.md#setLineGapWidthTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LineGapWidth property transition options

     |
    | `void` | `[setLineOffsetTransition](./index.md#setLineOffsetTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LineOffset property transition options

     |
    | `void` | `[setLineOpacityTransition](./index.md#setLineOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LineOpacity property transition options

     |
    | `void` | `[setLinePatternTransition](./index.md#setLinePatternTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LinePattern property transition options

     |
    | `void` | `[setLineTranslateTransition](./index.md#setLineTranslateTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LineTranslate property transition options

     |
    | `void` | `[setLineWidthTransition](./index.md#setLineWidthTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the LineWidth property transition options

     |
    | `void` | `[setSourceLayer](./index.md#setSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source layer.

     |
    | `[LineLayer](./index.md)` | `[withFilter](./index.md#withFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `[LineLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |
    | `[LineLayer](./index.md)` | `[withSourceLayer](./index.md#withSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source Layer.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### LineLayer

        ```
        public LineLayer(String layerId, String sourceId)
        ```

        Creates a LineLayer.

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
        @NonNull public LineLayer withSourceLayer(String sourceLayer)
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
        @NonNull public LineLayer withFilter(@NonNull Expression filter)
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
        @NonNull public LineLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getLineCap

        ```
        @NonNull public PropertyValue<String> getLineCap()
        ```

        Get the LineCap property

        -   **Returns:** property wrapper value around String

    -   ### getLineJoin

        ```
        @NonNull public PropertyValue<String> getLineJoin()
        ```

        Get the LineJoin property

        -   **Returns:** property wrapper value around String

    -   ### getLineMiterLimit

        ```
        @NonNull public PropertyValue<Float> getLineMiterLimit()
        ```

        Get the LineMiterLimit property

        -   **Returns:** property wrapper value around Float

    -   ### getLineRoundLimit

        ```
        @NonNull public PropertyValue<Float> getLineRoundLimit()
        ```

        Get the LineRoundLimit property

        -   **Returns:** property wrapper value around Float

    -   ### getLineSortKey

        ```
        @NonNull public PropertyValue<Float> getLineSortKey()
        ```

        Get the LineSortKey property

        -   **Returns:** property wrapper value around Float

    -   ### getLineOpacity

        ```
        @NonNull public PropertyValue<Float> getLineOpacity()
        ```

        Get the LineOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getLineOpacityTransition

        ```
        @NonNull public TransitionOptions getLineOpacityTransition()
        ```

        Get the LineOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setLineOpacityTransition

        ```
        public void setLineOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the LineOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getLineColor

        ```
        @NonNull public PropertyValue<String> getLineColor()
        ```

        Get the LineColor property

        -   **Returns:** property wrapper value around String

    -   ### getLineColorAsInt

        ```
        @ColorInt public int getLineColorAsInt()
        ```

        The color with which the line will be drawn.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getLineColorTransition

        ```
        @NonNull public TransitionOptions getLineColorTransition()
        ```

        Get the LineColor property transition options

        -   **Returns:** transition options for String

    -   ### setLineColorTransition

        ```
        public void setLineColorTransition(@NonNull TransitionOptions options)
        ```

        Set the LineColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getLineTranslate

        ```
        @NonNull public PropertyValue<Float[]> getLineTranslate()
        ```

        Get the LineTranslate property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getLineTranslateTransition

        ```
        @NonNull public TransitionOptions getLineTranslateTransition()
        ```

        Get the LineTranslate property transition options

        -   **Returns:** transition options for Float\[\]

    -   ### setLineTranslateTransition

        ```
        public void setLineTranslateTransition(@NonNull TransitionOptions options)
        ```

        Set the LineTranslate property transition options

        -   **Parameters:** `options` - transition options for Float\[\]

    -   ### getLineTranslateAnchor

        ```
        @NonNull public PropertyValue<String> getLineTranslateAnchor()
        ```

        Get the LineTranslateAnchor property

        -   **Returns:** property wrapper value around String

    -   ### getLineWidth

        ```
        @NonNull public PropertyValue<Float> getLineWidth()
        ```

        Get the LineWidth property

        -   **Returns:** property wrapper value around Float

    -   ### getLineWidthTransition

        ```
        @NonNull public TransitionOptions getLineWidthTransition()
        ```

        Get the LineWidth property transition options

        -   **Returns:** transition options for Float

    -   ### setLineWidthTransition

        ```
        public void setLineWidthTransition(@NonNull TransitionOptions options)
        ```

        Set the LineWidth property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getLineGapWidth

        ```
        @NonNull public PropertyValue<Float> getLineGapWidth()
        ```

        Get the LineGapWidth property

        -   **Returns:** property wrapper value around Float

    -   ### getLineGapWidthTransition

        ```
        @NonNull public TransitionOptions getLineGapWidthTransition()
        ```

        Get the LineGapWidth property transition options

        -   **Returns:** transition options for Float

    -   ### setLineGapWidthTransition

        ```
        public void setLineGapWidthTransition(@NonNull TransitionOptions options)
        ```

        Set the LineGapWidth property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getLineOffset

        ```
        @NonNull public PropertyValue<Float> getLineOffset()
        ```

        Get the LineOffset property

        -   **Returns:** property wrapper value around Float

    -   ### getLineOffsetTransition

        ```
        @NonNull public TransitionOptions getLineOffsetTransition()
        ```

        Get the LineOffset property transition options

        -   **Returns:** transition options for Float

    -   ### setLineOffsetTransition

        ```
        public void setLineOffsetTransition(@NonNull TransitionOptions options)
        ```

        Set the LineOffset property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getLineBlur

        ```
        @NonNull public PropertyValue<Float> getLineBlur()
        ```

        Get the LineBlur property

        -   **Returns:** property wrapper value around Float

    -   ### getLineBlurTransition

        ```
        @NonNull public TransitionOptions getLineBlurTransition()
        ```

        Get the LineBlur property transition options

        -   **Returns:** transition options for Float

    -   ### setLineBlurTransition

        ```
        public void setLineBlurTransition(@NonNull TransitionOptions options)
        ```

        Set the LineBlur property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getLineDasharray

        ```
        @NonNull public PropertyValue<Float[]> getLineDasharray()
        ```

        Get the LineDasharray property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getLineDasharrayTransition

        ```
        @NonNull public TransitionOptions getLineDasharrayTransition()
        ```

        Get the LineDasharray property transition options

        -   **Returns:** transition options for Float\[\]

    -   ### setLineDasharrayTransition

        ```
        public void setLineDasharrayTransition(@NonNull TransitionOptions options)
        ```

        Set the LineDasharray property transition options

        -   **Parameters:** `options` - transition options for Float\[\]

    -   ### getLinePattern

        ```
        @NonNull public PropertyValue<String> getLinePattern()
        ```

        Get the LinePattern property

        -   **Returns:** property wrapper value around String

    -   ### getLinePatternTransition

        ```
        @NonNull public TransitionOptions getLinePatternTransition()
        ```

        Get the LinePattern property transition options

        -   **Returns:** transition options for String

    -   ### setLinePatternTransition

        ```
        public void setLinePatternTransition(@NonNull TransitionOptions options)
        ```

        Set the LinePattern property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getLineGradient

        ```
        @NonNull public PropertyValue<String> getLineGradient()
        ```

        Get the LineGradient property

        -   **Returns:** property wrapper value around String

    -   ### getLineGradientAsInt

        ```
        @ColorInt public int getLineGradientAsInt()
        ```

        Defines a gradient with which to color a line feature. Can only be used with GeoJSON sources that specify \`"lineMetrics": true\`.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
