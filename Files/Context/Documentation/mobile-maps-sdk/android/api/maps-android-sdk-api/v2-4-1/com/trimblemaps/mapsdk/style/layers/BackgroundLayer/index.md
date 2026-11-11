---
title: "Class BackgroundLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/BackgroundLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:04.168Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class BackgroundLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.BackgroundLayer

* * *

@UiThread public class BackgroundLayer extends [Layer](../Layer/index.md)

The background color or pattern of the map.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[BackgroundLayer](./index.md#%3Cinit%3E\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId)` |
    Creates a BackgroundLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getBackgroundColor](./index.md#getBackgroundColor\(\))()` |
    Get the BackgroundColor property

     |
    | `int` | `[getBackgroundColorAsInt](./index.md#getBackgroundColorAsInt\(\))()` |

    The color with which the background will be drawn.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getBackgroundColorTransition](./index.md#getBackgroundColorTransition\(\))()` |

    Get the BackgroundColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getBackgroundOpacity](./index.md#getBackgroundOpacity\(\))()` |

    Get the BackgroundOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getBackgroundOpacityTransition](./index.md#getBackgroundOpacityTransition\(\))()` |

    Get the BackgroundOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getBackgroundPattern](./index.md#getBackgroundPattern\(\))()` |

    Get the BackgroundPattern property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getBackgroundPatternTransition](./index.md#getBackgroundPatternTransition\(\))()` |

    Get the BackgroundPattern property transition options

     |
    | `protected void` | `[initialize](./index.md#initialize\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId)` |   |
    | `void` | `[setBackgroundColorTransition](./index.md#setBackgroundColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the BackgroundColor property transition options

     |
    | `void` | `[setBackgroundOpacityTransition](./index.md#setBackgroundOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the BackgroundOpacity property transition options

     |
    | `void` | `[setBackgroundPatternTransition](./index.md#setBackgroundPatternTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the BackgroundPattern property transition options

     |
    | `[BackgroundLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### BackgroundLayer

        ```
        public BackgroundLayer(String layerId)
        ```

        Creates a BackgroundLayer.

        -   **Parameters:** `layerId` - the id of the layer

-   ## Method Details

    -   ### initialize

        ```
        protected void initialize(String layerId)
        ```

    -   ### withProperties

        ```
        @NonNull public BackgroundLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getBackgroundColor

        ```
        @NonNull public PropertyValue<String> getBackgroundColor()
        ```

        Get the BackgroundColor property

        -   **Returns:** property wrapper value around String

    -   ### getBackgroundColorAsInt

        ```
        @ColorInt public int getBackgroundColorAsInt()
        ```

        The color with which the background will be drawn.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getBackgroundColorTransition

        ```
        @NonNull public TransitionOptions getBackgroundColorTransition()
        ```

        Get the BackgroundColor property transition options

        -   **Returns:** transition options for String

    -   ### setBackgroundColorTransition

        ```
        public void setBackgroundColorTransition(@NonNull TransitionOptions options)
        ```

        Set the BackgroundColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getBackgroundPattern

        ```
        @NonNull public PropertyValue<String> getBackgroundPattern()
        ```

        Get the BackgroundPattern property

        -   **Returns:** property wrapper value around String

    -   ### getBackgroundPatternTransition

        ```
        @NonNull public TransitionOptions getBackgroundPatternTransition()
        ```

        Get the BackgroundPattern property transition options

        -   **Returns:** transition options for String

    -   ### setBackgroundPatternTransition

        ```
        public void setBackgroundPatternTransition(@NonNull TransitionOptions options)
        ```

        Set the BackgroundPattern property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getBackgroundOpacity

        ```
        @NonNull public PropertyValue<Float> getBackgroundOpacity()
        ```

        Get the BackgroundOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getBackgroundOpacityTransition

        ```
        @NonNull public TransitionOptions getBackgroundOpacityTransition()
        ```

        Get the BackgroundOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setBackgroundOpacityTransition

        ```
        public void setBackgroundOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the BackgroundOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
