---
title: "Class FillExtrusionLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/FillExtrusionLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:06.663Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class FillExtrusionLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.FillExtrusionLayer

* * *

@UiThread public class FillExtrusionLayer extends [Layer](../Layer/index.md)

An extruded (3D) polygon.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[FillExtrusionLayer](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |
    Creates a FillExtrusionLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getFillExtrusionBase](./index.md#getFillExtrusionBase\(\))()` |
    Get the FillExtrusionBase property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillExtrusionBaseTransition](./index.md#getFillExtrusionBaseTransition\(\))()` |

    Get the FillExtrusionBase property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getFillExtrusionColor](./index.md#getFillExtrusionColor\(\))()` |

    Get the FillExtrusionColor property

     |
    | `int` | `[getFillExtrusionColorAsInt](./index.md#getFillExtrusionColorAsInt\(\))()` |

    The base color of the extruded fill.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillExtrusionColorTransition](./index.md#getFillExtrusionColorTransition\(\))()` |

    Get the FillExtrusionColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getFillExtrusionHeight](./index.md#getFillExtrusionHeight\(\))()` |

    Get the FillExtrusionHeight property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillExtrusionHeightTransition](./index.md#getFillExtrusionHeightTransition\(\))()` |

    Get the FillExtrusionHeight property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getFillExtrusionOpacity](./index.md#getFillExtrusionOpacity\(\))()` |

    Get the FillExtrusionOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillExtrusionOpacityTransition](./index.md#getFillExtrusionOpacityTransition\(\))()` |

    Get the FillExtrusionOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getFillExtrusionPattern](./index.md#getFillExtrusionPattern\(\))()` |

    Get the FillExtrusionPattern property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillExtrusionPatternTransition](./index.md#getFillExtrusionPatternTransition\(\))()` |

    Get the FillExtrusionPattern property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getFillExtrusionTranslate](./index.md#getFillExtrusionTranslate\(\))()` |

    Get the FillExtrusionTranslate property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getFillExtrusionTranslateAnchor](./index.md#getFillExtrusionTranslateAnchor\(\))()` |

    Get the FillExtrusionTranslateAnchor property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillExtrusionTranslateTransition](./index.md#getFillExtrusionTranslateTransition\(\))()` |

    Get the FillExtrusionTranslate property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getFillExtrusionVerticalGradient](./index.md#getFillExtrusionVerticalGradient\(\))()` |

    Get the FillExtrusionVerticalGradient property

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
    | `void` | `[setFillExtrusionBaseTransition](./index.md#setFillExtrusionBaseTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillExtrusionBase property transition options

     |
    | `void` | `[setFillExtrusionColorTransition](./index.md#setFillExtrusionColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillExtrusionColor property transition options

     |
    | `void` | `[setFillExtrusionHeightTransition](./index.md#setFillExtrusionHeightTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillExtrusionHeight property transition options

     |
    | `void` | `[setFillExtrusionOpacityTransition](./index.md#setFillExtrusionOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillExtrusionOpacity property transition options

     |
    | `void` | `[setFillExtrusionPatternTransition](./index.md#setFillExtrusionPatternTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillExtrusionPattern property transition options

     |
    | `void` | `[setFillExtrusionTranslateTransition](./index.md#setFillExtrusionTranslateTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillExtrusionTranslate property transition options

     |
    | `void` | `[setFilter](./index.md#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `void` | `[setSourceLayer](./index.md#setSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source layer.

     |
    | `[FillExtrusionLayer](./index.md)` | `[withFilter](./index.md#withFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `[FillExtrusionLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |
    | `[FillExtrusionLayer](./index.md)` | `[withSourceLayer](./index.md#withSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source Layer.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### FillExtrusionLayer

        ```
        public FillExtrusionLayer(String layerId, String sourceId)
        ```

        Creates a FillExtrusionLayer.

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
        @NonNull public FillExtrusionLayer withSourceLayer(String sourceLayer)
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
        @NonNull public FillExtrusionLayer withFilter(@NonNull Expression filter)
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
        @NonNull public FillExtrusionLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getFillExtrusionOpacity

        ```
        @NonNull public PropertyValue<Float> getFillExtrusionOpacity()
        ```

        Get the FillExtrusionOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getFillExtrusionOpacityTransition

        ```
        @NonNull public TransitionOptions getFillExtrusionOpacityTransition()
        ```

        Get the FillExtrusionOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setFillExtrusionOpacityTransition

        ```
        public void setFillExtrusionOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the FillExtrusionOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getFillExtrusionColor

        ```
        @NonNull public PropertyValue<String> getFillExtrusionColor()
        ```

        Get the FillExtrusionColor property

        -   **Returns:** property wrapper value around String

    -   ### getFillExtrusionColorAsInt

        ```
        @ColorInt public int getFillExtrusionColorAsInt()
        ```

        The base color of the extruded fill. The extrusion's surfaces will be shaded differently based on this color in combination with the root \`light\` settings. If this color is specified as \`rgba\` with an alpha component, the alpha component will be ignored; use \`fill-extrusion-opacity\` to set layer opacity.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getFillExtrusionColorTransition

        ```
        @NonNull public TransitionOptions getFillExtrusionColorTransition()
        ```

        Get the FillExtrusionColor property transition options

        -   **Returns:** transition options for String

    -   ### setFillExtrusionColorTransition

        ```
        public void setFillExtrusionColorTransition(@NonNull TransitionOptions options)
        ```

        Set the FillExtrusionColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getFillExtrusionTranslate

        ```
        @NonNull public PropertyValue<Float[]> getFillExtrusionTranslate()
        ```

        Get the FillExtrusionTranslate property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getFillExtrusionTranslateTransition

        ```
        @NonNull public TransitionOptions getFillExtrusionTranslateTransition()
        ```

        Get the FillExtrusionTranslate property transition options

        -   **Returns:** transition options for Float\[\]

    -   ### setFillExtrusionTranslateTransition

        ```
        public void setFillExtrusionTranslateTransition(@NonNull TransitionOptions options)
        ```

        Set the FillExtrusionTranslate property transition options

        -   **Parameters:** `options` - transition options for Float\[\]

    -   ### getFillExtrusionTranslateAnchor

        ```
        @NonNull public PropertyValue<String> getFillExtrusionTranslateAnchor()
        ```

        Get the FillExtrusionTranslateAnchor property

        -   **Returns:** property wrapper value around String

    -   ### getFillExtrusionPattern

        ```
        @NonNull public PropertyValue<String> getFillExtrusionPattern()
        ```

        Get the FillExtrusionPattern property

        -   **Returns:** property wrapper value around String

    -   ### getFillExtrusionPatternTransition

        ```
        @NonNull public TransitionOptions getFillExtrusionPatternTransition()
        ```

        Get the FillExtrusionPattern property transition options

        -   **Returns:** transition options for String

    -   ### setFillExtrusionPatternTransition

        ```
        public void setFillExtrusionPatternTransition(@NonNull TransitionOptions options)
        ```

        Set the FillExtrusionPattern property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getFillExtrusionHeight

        ```
        @NonNull public PropertyValue<Float> getFillExtrusionHeight()
        ```

        Get the FillExtrusionHeight property

        -   **Returns:** property wrapper value around Float

    -   ### getFillExtrusionHeightTransition

        ```
        @NonNull public TransitionOptions getFillExtrusionHeightTransition()
        ```

        Get the FillExtrusionHeight property transition options

        -   **Returns:** transition options for Float

    -   ### setFillExtrusionHeightTransition

        ```
        public void setFillExtrusionHeightTransition(@NonNull TransitionOptions options)
        ```

        Set the FillExtrusionHeight property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getFillExtrusionBase

        ```
        @NonNull public PropertyValue<Float> getFillExtrusionBase()
        ```

        Get the FillExtrusionBase property

        -   **Returns:** property wrapper value around Float

    -   ### getFillExtrusionBaseTransition

        ```
        @NonNull public TransitionOptions getFillExtrusionBaseTransition()
        ```

        Get the FillExtrusionBase property transition options

        -   **Returns:** transition options for Float

    -   ### setFillExtrusionBaseTransition

        ```
        public void setFillExtrusionBaseTransition(@NonNull TransitionOptions options)
        ```

        Set the FillExtrusionBase property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getFillExtrusionVerticalGradient

        ```
        @NonNull public PropertyValue<Boolean> getFillExtrusionVerticalGradient()
        ```

        Get the FillExtrusionVerticalGradient property

        -   **Returns:** property wrapper value around Boolean

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
