---
title: "Class HeatmapLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/HeatmapLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:07.981Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class HeatmapLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.HeatmapLayer

* * *

@UiThread public class HeatmapLayer extends [Layer](../Layer/index.md)

A heatmap.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[HeatmapLayer](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |
    Creates a HeatmapLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[Expression](../../expressions/Expression/index.md)` | `[getFilter](./index.md#getFilter\(\))()` |
    Get a single expression filter.

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getHeatmapColor](./index.md#getHeatmapColor\(\))()` |

    Get the HeatmapColor property

     |
    | `int` | `[getHeatmapColorAsInt](./index.md#getHeatmapColorAsInt\(\))()` |

    Defines the color of each pixel based on its density value in a heatmap.

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getHeatmapIntensity](./index.md#getHeatmapIntensity\(\))()` |

    Get the HeatmapIntensity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getHeatmapIntensityTransition](./index.md#getHeatmapIntensityTransition\(\))()` |

    Get the HeatmapIntensity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getHeatmapOpacity](./index.md#getHeatmapOpacity\(\))()` |

    Get the HeatmapOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getHeatmapOpacityTransition](./index.md#getHeatmapOpacityTransition\(\))()` |

    Get the HeatmapOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getHeatmapRadius](./index.md#getHeatmapRadius\(\))()` |

    Get the HeatmapRadius property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getHeatmapRadiusTransition](./index.md#getHeatmapRadiusTransition\(\))()` |

    Get the HeatmapRadius property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getHeatmapWeight](./index.md#getHeatmapWeight\(\))()` |

    Get the HeatmapWeight property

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
    | `void` | `[setHeatmapIntensityTransition](./index.md#setHeatmapIntensityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the HeatmapIntensity property transition options

     |
    | `void` | `[setHeatmapOpacityTransition](./index.md#setHeatmapOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the HeatmapOpacity property transition options

     |
    | `void` | `[setHeatmapRadiusTransition](./index.md#setHeatmapRadiusTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the HeatmapRadius property transition options

     |
    | `void` | `[setSourceLayer](./index.md#setSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source layer.

     |
    | `[HeatmapLayer](./index.md)` | `[withFilter](./index.md#withFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `[HeatmapLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |
    | `[HeatmapLayer](./index.md)` | `[withSourceLayer](./index.md#withSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source Layer.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### HeatmapLayer

        ```
        public HeatmapLayer(String layerId, String sourceId)
        ```

        Creates a HeatmapLayer.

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
        @NonNull public HeatmapLayer withSourceLayer(String sourceLayer)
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
        @NonNull public HeatmapLayer withFilter(@NonNull Expression filter)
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
        @NonNull public HeatmapLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getHeatmapRadius

        ```
        @NonNull public PropertyValue<Float> getHeatmapRadius()
        ```

        Get the HeatmapRadius property

        -   **Returns:** property wrapper value around Float

    -   ### getHeatmapRadiusTransition

        ```
        @NonNull public TransitionOptions getHeatmapRadiusTransition()
        ```

        Get the HeatmapRadius property transition options

        -   **Returns:** transition options for Float

    -   ### setHeatmapRadiusTransition

        ```
        public void setHeatmapRadiusTransition(@NonNull TransitionOptions options)
        ```

        Set the HeatmapRadius property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getHeatmapWeight

        ```
        @NonNull public PropertyValue<Float> getHeatmapWeight()
        ```

        Get the HeatmapWeight property

        -   **Returns:** property wrapper value around Float

    -   ### getHeatmapIntensity

        ```
        @NonNull public PropertyValue<Float> getHeatmapIntensity()
        ```

        Get the HeatmapIntensity property

        -   **Returns:** property wrapper value around Float

    -   ### getHeatmapIntensityTransition

        ```
        @NonNull public TransitionOptions getHeatmapIntensityTransition()
        ```

        Get the HeatmapIntensity property transition options

        -   **Returns:** transition options for Float

    -   ### setHeatmapIntensityTransition

        ```
        public void setHeatmapIntensityTransition(@NonNull TransitionOptions options)
        ```

        Set the HeatmapIntensity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getHeatmapColor

        ```
        @NonNull public PropertyValue<String> getHeatmapColor()
        ```

        Get the HeatmapColor property

        -   **Returns:** property wrapper value around String

    -   ### getHeatmapColorAsInt

        ```
        @ColorInt public int getHeatmapColorAsInt()
        ```

        Defines the color of each pixel based on its density value in a heatmap. Should be an expression that uses \`\["heatmap-density"\]\` as input.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getHeatmapOpacity

        ```
        @NonNull public PropertyValue<Float> getHeatmapOpacity()
        ```

        Get the HeatmapOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getHeatmapOpacityTransition

        ```
        @NonNull public TransitionOptions getHeatmapOpacityTransition()
        ```

        Get the HeatmapOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setHeatmapOpacityTransition

        ```
        public void setHeatmapOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the HeatmapOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
