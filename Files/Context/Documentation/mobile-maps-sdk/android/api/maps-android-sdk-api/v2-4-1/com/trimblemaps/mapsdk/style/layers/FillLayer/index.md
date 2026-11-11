---
title: "Class FillLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/FillLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:07.018Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class FillLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.FillLayer

* * *

@UiThread public class FillLayer extends [Layer](../Layer/index.md)

A filled polygon with an optional stroked border.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[FillLayer](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |
    Creates a FillLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getFillAntialias](./index.md#getFillAntialias\(\))()` |
    Get the FillAntialias property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getFillColor](./index.md#getFillColor\(\))()` |

    Get the FillColor property

     |
    | `int` | `[getFillColorAsInt](./index.md#getFillColorAsInt\(\))()` |

    The color of the filled part of this layer.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillColorTransition](./index.md#getFillColorTransition\(\))()` |

    Get the FillColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getFillOpacity](./index.md#getFillOpacity\(\))()` |

    Get the FillOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillOpacityTransition](./index.md#getFillOpacityTransition\(\))()` |

    Get the FillOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getFillOutlineColor](./index.md#getFillOutlineColor\(\))()` |

    Get the FillOutlineColor property

     |
    | `int` | `[getFillOutlineColorAsInt](./index.md#getFillOutlineColorAsInt\(\))()` |

    The outline color of the fill.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillOutlineColorTransition](./index.md#getFillOutlineColorTransition\(\))()` |

    Get the FillOutlineColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getFillPattern](./index.md#getFillPattern\(\))()` |

    Get the FillPattern property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillPatternTransition](./index.md#getFillPatternTransition\(\))()` |

    Get the FillPattern property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getFillSortKey](./index.md#getFillSortKey\(\))()` |

    Get the FillSortKey property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getFillTranslate](./index.md#getFillTranslate\(\))()` |

    Get the FillTranslate property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getFillTranslateAnchor](./index.md#getFillTranslateAnchor\(\))()` |

    Get the FillTranslateAnchor property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getFillTranslateTransition](./index.md#getFillTranslateTransition\(\))()` |

    Get the FillTranslate property transition options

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
    | `void` | `[setFillColorTransition](./index.md#setFillColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillColor property transition options

     |
    | `void` | `[setFillOpacityTransition](./index.md#setFillOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillOpacity property transition options

     |
    | `void` | `[setFillOutlineColorTransition](./index.md#setFillOutlineColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillOutlineColor property transition options

     |
    | `void` | `[setFillPatternTransition](./index.md#setFillPatternTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillPattern property transition options

     |
    | `void` | `[setFillTranslateTransition](./index.md#setFillTranslateTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the FillTranslate property transition options

     |
    | `void` | `[setFilter](./index.md#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `void` | `[setSourceLayer](./index.md#setSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source layer.

     |
    | `[FillLayer](./index.md)` | `[withFilter](./index.md#withFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `[FillLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |
    | `[FillLayer](./index.md)` | `[withSourceLayer](./index.md#withSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source Layer.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### FillLayer

        ```
        public FillLayer(String layerId, String sourceId)
        ```

        Creates a FillLayer.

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
        @NonNull public FillLayer withSourceLayer(String sourceLayer)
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
        @NonNull public FillLayer withFilter(@NonNull Expression filter)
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
        @NonNull public FillLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getFillSortKey

        ```
        @NonNull public PropertyValue<Float> getFillSortKey()
        ```

        Get the FillSortKey property

        -   **Returns:** property wrapper value around Float

    -   ### getFillAntialias

        ```
        @NonNull public PropertyValue<Boolean> getFillAntialias()
        ```

        Get the FillAntialias property

        -   **Returns:** property wrapper value around Boolean

    -   ### getFillOpacity

        ```
        @NonNull public PropertyValue<Float> getFillOpacity()
        ```

        Get the FillOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getFillOpacityTransition

        ```
        @NonNull public TransitionOptions getFillOpacityTransition()
        ```

        Get the FillOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setFillOpacityTransition

        ```
        public void setFillOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the FillOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getFillColor

        ```
        @NonNull public PropertyValue<String> getFillColor()
        ```

        Get the FillColor property

        -   **Returns:** property wrapper value around String

    -   ### getFillColorAsInt

        ```
        @ColorInt public int getFillColorAsInt()
        ```

        The color of the filled part of this layer. This color can be specified as \`rgba\` with an alpha component and the color's opacity will not affect the opacity of the 1px stroke, if it is used.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getFillColorTransition

        ```
        @NonNull public TransitionOptions getFillColorTransition()
        ```

        Get the FillColor property transition options

        -   **Returns:** transition options for String

    -   ### setFillColorTransition

        ```
        public void setFillColorTransition(@NonNull TransitionOptions options)
        ```

        Set the FillColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getFillOutlineColor

        ```
        @NonNull public PropertyValue<String> getFillOutlineColor()
        ```

        Get the FillOutlineColor property

        -   **Returns:** property wrapper value around String

    -   ### getFillOutlineColorAsInt

        ```
        @ColorInt public int getFillOutlineColorAsInt()
        ```

        The outline color of the fill. Matches the value of \`fill-color\` if unspecified.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getFillOutlineColorTransition

        ```
        @NonNull public TransitionOptions getFillOutlineColorTransition()
        ```

        Get the FillOutlineColor property transition options

        -   **Returns:** transition options for String

    -   ### setFillOutlineColorTransition

        ```
        public void setFillOutlineColorTransition(@NonNull TransitionOptions options)
        ```

        Set the FillOutlineColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getFillTranslate

        ```
        @NonNull public PropertyValue<Float[]> getFillTranslate()
        ```

        Get the FillTranslate property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getFillTranslateTransition

        ```
        @NonNull public TransitionOptions getFillTranslateTransition()
        ```

        Get the FillTranslate property transition options

        -   **Returns:** transition options for Float\[\]

    -   ### setFillTranslateTransition

        ```
        public void setFillTranslateTransition(@NonNull TransitionOptions options)
        ```

        Set the FillTranslate property transition options

        -   **Parameters:** `options` - transition options for Float\[\]

    -   ### getFillTranslateAnchor

        ```
        @NonNull public PropertyValue<String> getFillTranslateAnchor()
        ```

        Get the FillTranslateAnchor property

        -   **Returns:** property wrapper value around String

    -   ### getFillPattern

        ```
        @NonNull public PropertyValue<String> getFillPattern()
        ```

        Get the FillPattern property

        -   **Returns:** property wrapper value around String

    -   ### getFillPatternTransition

        ```
        @NonNull public TransitionOptions getFillPatternTransition()
        ```

        Get the FillPattern property transition options

        -   **Returns:** transition options for String

    -   ### setFillPatternTransition

        ```
        public void setFillPatternTransition(@NonNull TransitionOptions options)
        ```

        Set the FillPattern property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
