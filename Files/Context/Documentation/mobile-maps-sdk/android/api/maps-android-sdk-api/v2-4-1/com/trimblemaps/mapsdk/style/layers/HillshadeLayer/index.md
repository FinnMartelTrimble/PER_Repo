---
title: "Class HillshadeLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/HillshadeLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:08.354Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class HillshadeLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.HillshadeLayer

* * *

@UiThread public class HillshadeLayer extends [Layer](../Layer/index.md)

Client-side hillshading visualization based on DEM data. Currently, the implementation only supports Mapbox Terrain RGB and Mapzen Terrarium tiles.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[HillshadeLayer](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |
    Creates a HillshadeLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getHillshadeAccentColor](./index.md#getHillshadeAccentColor\(\))()` |
    Get the HillshadeAccentColor property

     |
    | `int` | `[getHillshadeAccentColorAsInt](./index.md#getHillshadeAccentColorAsInt\(\))()` |

    The shading color used to accentuate rugged terrain like sharp cliffs and gorges.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getHillshadeAccentColorTransition](./index.md#getHillshadeAccentColorTransition\(\))()` |

    Get the HillshadeAccentColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getHillshadeExaggeration](./index.md#getHillshadeExaggeration\(\))()` |

    Get the HillshadeExaggeration property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getHillshadeExaggerationTransition](./index.md#getHillshadeExaggerationTransition\(\))()` |

    Get the HillshadeExaggeration property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getHillshadeHighlightColor](./index.md#getHillshadeHighlightColor\(\))()` |

    Get the HillshadeHighlightColor property

     |
    | `int` | `[getHillshadeHighlightColorAsInt](./index.md#getHillshadeHighlightColorAsInt\(\))()` |

    The shading color of areas that faces towards the light source.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getHillshadeHighlightColorTransition](./index.md#getHillshadeHighlightColorTransition\(\))()` |

    Get the HillshadeHighlightColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getHillshadeIlluminationAnchor](./index.md#getHillshadeIlluminationAnchor\(\))()` |

    Get the HillshadeIlluminationAnchor property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getHillshadeIlluminationDirection](./index.md#getHillshadeIlluminationDirection\(\))()` |

    Get the HillshadeIlluminationDirection property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getHillshadeShadowColor](./index.md#getHillshadeShadowColor\(\))()` |

    Get the HillshadeShadowColor property

     |
    | `int` | `[getHillshadeShadowColorAsInt](./index.md#getHillshadeShadowColorAsInt\(\))()` |

    The shading color of areas that face away from the light source.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getHillshadeShadowColorTransition](./index.md#getHillshadeShadowColorTransition\(\))()` |

    Get the HillshadeShadowColor property transition options

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceId](./index.md#getSourceId\(\))()` |

    Get the source id.

     |
    | `protected void` | `[initialize](./index.md#initialize\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |   |
    | `void` | `[setHillshadeAccentColorTransition](./index.md#setHillshadeAccentColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the HillshadeAccentColor property transition options

     |
    | `void` | `[setHillshadeExaggerationTransition](./index.md#setHillshadeExaggerationTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the HillshadeExaggeration property transition options

     |
    | `void` | `[setHillshadeHighlightColorTransition](./index.md#setHillshadeHighlightColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the HillshadeHighlightColor property transition options

     |
    | `void` | `[setHillshadeShadowColorTransition](./index.md#setHillshadeShadowColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the HillshadeShadowColor property transition options

     |
    | `void` | `[setSourceLayer](./index.md#setSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source layer.

     |
    | `[HillshadeLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |
    | `[HillshadeLayer](./index.md)` | `[withSourceLayer](./index.md#withSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source Layer.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### HillshadeLayer

        ```
        public HillshadeLayer(String layerId, String sourceId)
        ```

        Creates a HillshadeLayer.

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
        @NonNull public HillshadeLayer withSourceLayer(String sourceLayer)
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
        @NonNull public HillshadeLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getHillshadeIlluminationDirection

        ```
        @NonNull public PropertyValue<Float> getHillshadeIlluminationDirection()
        ```

        Get the HillshadeIlluminationDirection property

        -   **Returns:** property wrapper value around Float

    -   ### getHillshadeIlluminationAnchor

        ```
        @NonNull public PropertyValue<String> getHillshadeIlluminationAnchor()
        ```

        Get the HillshadeIlluminationAnchor property

        -   **Returns:** property wrapper value around String

    -   ### getHillshadeExaggeration

        ```
        @NonNull public PropertyValue<Float> getHillshadeExaggeration()
        ```

        Get the HillshadeExaggeration property

        -   **Returns:** property wrapper value around Float

    -   ### getHillshadeExaggerationTransition

        ```
        @NonNull public TransitionOptions getHillshadeExaggerationTransition()
        ```

        Get the HillshadeExaggeration property transition options

        -   **Returns:** transition options for Float

    -   ### setHillshadeExaggerationTransition

        ```
        public void setHillshadeExaggerationTransition(@NonNull TransitionOptions options)
        ```

        Set the HillshadeExaggeration property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getHillshadeShadowColor

        ```
        @NonNull public PropertyValue<String> getHillshadeShadowColor()
        ```

        Get the HillshadeShadowColor property

        -   **Returns:** property wrapper value around String

    -   ### getHillshadeShadowColorAsInt

        ```
        @ColorInt public int getHillshadeShadowColorAsInt()
        ```

        The shading color of areas that face away from the light source.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getHillshadeShadowColorTransition

        ```
        @NonNull public TransitionOptions getHillshadeShadowColorTransition()
        ```

        Get the HillshadeShadowColor property transition options

        -   **Returns:** transition options for String

    -   ### setHillshadeShadowColorTransition

        ```
        public void setHillshadeShadowColorTransition(@NonNull TransitionOptions options)
        ```

        Set the HillshadeShadowColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getHillshadeHighlightColor

        ```
        @NonNull public PropertyValue<String> getHillshadeHighlightColor()
        ```

        Get the HillshadeHighlightColor property

        -   **Returns:** property wrapper value around String

    -   ### getHillshadeHighlightColorAsInt

        ```
        @ColorInt public int getHillshadeHighlightColorAsInt()
        ```

        The shading color of areas that faces towards the light source.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getHillshadeHighlightColorTransition

        ```
        @NonNull public TransitionOptions getHillshadeHighlightColorTransition()
        ```

        Get the HillshadeHighlightColor property transition options

        -   **Returns:** transition options for String

    -   ### setHillshadeHighlightColorTransition

        ```
        public void setHillshadeHighlightColorTransition(@NonNull TransitionOptions options)
        ```

        Set the HillshadeHighlightColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getHillshadeAccentColor

        ```
        @NonNull public PropertyValue<String> getHillshadeAccentColor()
        ```

        Get the HillshadeAccentColor property

        -   **Returns:** property wrapper value around String

    -   ### getHillshadeAccentColorAsInt

        ```
        @ColorInt public int getHillshadeAccentColorAsInt()
        ```

        The shading color used to accentuate rugged terrain like sharp cliffs and gorges.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getHillshadeAccentColorTransition

        ```
        @NonNull public TransitionOptions getHillshadeAccentColorTransition()
        ```

        Get the HillshadeAccentColor property transition options

        -   **Returns:** transition options for String

    -   ### setHillshadeAccentColorTransition

        ```
        public void setHillshadeAccentColorTransition(@NonNull TransitionOptions options)
        ```

        Set the HillshadeAccentColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
