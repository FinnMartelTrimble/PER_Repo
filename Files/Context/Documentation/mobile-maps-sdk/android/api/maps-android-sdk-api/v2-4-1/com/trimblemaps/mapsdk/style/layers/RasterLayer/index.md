---
title: "Class RasterLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/RasterLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:29.451Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class RasterLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.RasterLayer

* * *

@UiThread public class RasterLayer extends [Layer](../Layer/index.md)

Raster map textures such as satellite imagery.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[RasterLayer](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |
    Creates a RasterLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getRasterBrightnessMax](./index.md#getRasterBrightnessMax\(\))()` |
    Get the RasterBrightnessMax property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getRasterBrightnessMaxTransition](./index.md#getRasterBrightnessMaxTransition\(\))()` |

    Get the RasterBrightnessMax property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getRasterBrightnessMin](./index.md#getRasterBrightnessMin\(\))()` |

    Get the RasterBrightnessMin property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getRasterBrightnessMinTransition](./index.md#getRasterBrightnessMinTransition\(\))()` |

    Get the RasterBrightnessMin property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getRasterContrast](./index.md#getRasterContrast\(\))()` |

    Get the RasterContrast property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getRasterContrastTransition](./index.md#getRasterContrastTransition\(\))()` |

    Get the RasterContrast property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getRasterFadeDuration](./index.md#getRasterFadeDuration\(\))()` |

    Get the RasterFadeDuration property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getRasterHueRotate](./index.md#getRasterHueRotate\(\))()` |

    Get the RasterHueRotate property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getRasterHueRotateTransition](./index.md#getRasterHueRotateTransition\(\))()` |

    Get the RasterHueRotate property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getRasterOpacity](./index.md#getRasterOpacity\(\))()` |

    Get the RasterOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getRasterOpacityTransition](./index.md#getRasterOpacityTransition\(\))()` |

    Get the RasterOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getRasterResampling](./index.md#getRasterResampling\(\))()` |

    Get the RasterResampling property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getRasterSaturation](./index.md#getRasterSaturation\(\))()` |

    Get the RasterSaturation property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getRasterSaturationTransition](./index.md#getRasterSaturationTransition\(\))()` |

    Get the RasterSaturation property transition options

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceId](./index.md#getSourceId\(\))()` |

    Get the source id.

     |
    | `protected void` | `[initialize](./index.md#initialize\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |   |
    | `void` | `[setRasterBrightnessMaxTransition](./index.md#setRasterBrightnessMaxTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the RasterBrightnessMax property transition options

     |
    | `void` | `[setRasterBrightnessMinTransition](./index.md#setRasterBrightnessMinTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the RasterBrightnessMin property transition options

     |
    | `void` | `[setRasterContrastTransition](./index.md#setRasterContrastTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the RasterContrast property transition options

     |
    | `void` | `[setRasterHueRotateTransition](./index.md#setRasterHueRotateTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the RasterHueRotate property transition options

     |
    | `void` | `[setRasterOpacityTransition](./index.md#setRasterOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the RasterOpacity property transition options

     |
    | `void` | `[setRasterSaturationTransition](./index.md#setRasterSaturationTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the RasterSaturation property transition options

     |
    | `void` | `[setSourceLayer](./index.md#setSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source layer.

     |
    | `[RasterLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |
    | `[RasterLayer](./index.md)` | `[withSourceLayer](./index.md#withSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source Layer.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### RasterLayer

        ```
        public RasterLayer(String layerId, String sourceId)
        ```

        Creates a RasterLayer.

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
        @NonNull public RasterLayer withSourceLayer(String sourceLayer)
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

    -   ### withProperties

        ```
        @NonNull public RasterLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getRasterOpacity

        ```
        @NonNull public PropertyValue<Float> getRasterOpacity()
        ```

        Get the RasterOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getRasterOpacityTransition

        ```
        @NonNull public TransitionOptions getRasterOpacityTransition()
        ```

        Get the RasterOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setRasterOpacityTransition

        ```
        public void setRasterOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the RasterOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getRasterHueRotate

        ```
        @NonNull public PropertyValue<Float> getRasterHueRotate()
        ```

        Get the RasterHueRotate property

        -   **Returns:** property wrapper value around Float

    -   ### getRasterHueRotateTransition

        ```
        @NonNull public TransitionOptions getRasterHueRotateTransition()
        ```

        Get the RasterHueRotate property transition options

        -   **Returns:** transition options for Float

    -   ### setRasterHueRotateTransition

        ```
        public void setRasterHueRotateTransition(@NonNull TransitionOptions options)
        ```

        Set the RasterHueRotate property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getRasterBrightnessMin

        ```
        @NonNull public PropertyValue<Float> getRasterBrightnessMin()
        ```

        Get the RasterBrightnessMin property

        -   **Returns:** property wrapper value around Float

    -   ### getRasterBrightnessMinTransition

        ```
        @NonNull public TransitionOptions getRasterBrightnessMinTransition()
        ```

        Get the RasterBrightnessMin property transition options

        -   **Returns:** transition options for Float

    -   ### setRasterBrightnessMinTransition

        ```
        public void setRasterBrightnessMinTransition(@NonNull TransitionOptions options)
        ```

        Set the RasterBrightnessMin property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getRasterBrightnessMax

        ```
        @NonNull public PropertyValue<Float> getRasterBrightnessMax()
        ```

        Get the RasterBrightnessMax property

        -   **Returns:** property wrapper value around Float

    -   ### getRasterBrightnessMaxTransition

        ```
        @NonNull public TransitionOptions getRasterBrightnessMaxTransition()
        ```

        Get the RasterBrightnessMax property transition options

        -   **Returns:** transition options for Float

    -   ### setRasterBrightnessMaxTransition

        ```
        public void setRasterBrightnessMaxTransition(@NonNull TransitionOptions options)
        ```

        Set the RasterBrightnessMax property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getRasterSaturation

        ```
        @NonNull public PropertyValue<Float> getRasterSaturation()
        ```

        Get the RasterSaturation property

        -   **Returns:** property wrapper value around Float

    -   ### getRasterSaturationTransition

        ```
        @NonNull public TransitionOptions getRasterSaturationTransition()
        ```

        Get the RasterSaturation property transition options

        -   **Returns:** transition options for Float

    -   ### setRasterSaturationTransition

        ```
        public void setRasterSaturationTransition(@NonNull TransitionOptions options)
        ```

        Set the RasterSaturation property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getRasterContrast

        ```
        @NonNull public PropertyValue<Float> getRasterContrast()
        ```

        Get the RasterContrast property

        -   **Returns:** property wrapper value around Float

    -   ### getRasterContrastTransition

        ```
        @NonNull public TransitionOptions getRasterContrastTransition()
        ```

        Get the RasterContrast property transition options

        -   **Returns:** transition options for Float

    -   ### setRasterContrastTransition

        ```
        public void setRasterContrastTransition(@NonNull TransitionOptions options)
        ```

        Set the RasterContrast property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getRasterResampling

        ```
        @NonNull public PropertyValue<String> getRasterResampling()
        ```

        Get the RasterResampling property

        -   **Returns:** property wrapper value around String

    -   ### getRasterFadeDuration

        ```
        @NonNull public PropertyValue<Float> getRasterFadeDuration()
        ```

        Get the RasterFadeDuration property

        -   **Returns:** property wrapper value around Float

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
