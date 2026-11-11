---
title: "Class Style"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/Style.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:00.870Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class Style

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.Style

* * *

public class Style extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

The proxy object for current map style.

To create new instances of this object, create a new instance using a [`Style.Builder`](../Style.Builder/index.md) and load the style with TrimbleMapsMap. This object is returned from [`TrimbleMapsMap.getStyle()`](../TrimbleMapsMap/index.md#getStyle\(\)) once the style has been loaded by underlying map.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static class`  | `[Style.Builder](../Style.Builder/index.md)` |
    Builder for composing a style object.

     |
    | `static interface`  | `[Style.OnStyleLoaded](../Style.OnStyleLoaded/index.md)` |

    Callback to be invoked when a style has finished loading.

     |
    | `static class`  | `[Style.TrimbleMobileStyle](../Style.TrimbleMobileStyle/index.md)` |   |
    | `static class`  | `[Style.TrimbleStyle](../Style.TrimbleStyle/index.md)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[addImage](./index.md#addImage\(java.lang.String,android.graphics.Bitmap\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.Bitmap image)` |
    Adds an image to be used in the map's style

     |
    | `void` | `[addImage](./index.md#addImage\(java.lang.String,android.graphics.Bitmap,boolean\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.Bitmap bitmap, boolean sdf)` |

    Adds an image to be used in the map's style

     |
    | `void` | `[addImage](./index.md#addImage\(java.lang.String,android.graphics.Bitmap,boolean,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.Bitmap bitmap, boolean sdf, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds an image to be used in the map's style

     |
    | `void` | `[addImage](./index.md#addImage\(java.lang.String,android.graphics.Bitmap,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.Bitmap image, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds an image to be used in the map's style

     |
    | `void` | `[addImage](./index.md#addImage\(java.lang.String,android.graphics.drawable.Drawable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.drawable.Drawable drawable)` |

    Adds an drawable to be converted into a bitmap to be used in the map's style

     |
    | `void` | `[addImage](./index.md#addImage\(java.lang.String,android.graphics.drawable.Drawable,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.drawable.Drawable drawable, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds an drawable to be converted into a bitmap to be used in the map's style

     |
    | `void` | `[addImageAsync](./index.md#addImageAsync\(java.lang.String,android.graphics.Bitmap\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.Bitmap image)` |

    Adds an image asynchronously, to be used in the map's style.

     |
    | `void` | `[addImageAsync](./index.md#addImageAsync\(java.lang.String,android.graphics.Bitmap,boolean\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.Bitmap bitmap, boolean sdf)` |

    Adds an image asynchronously, to be used in the map's style.

     |
    | `void` | `[addImageAsync](./index.md#addImageAsync\(java.lang.String,android.graphics.Bitmap,boolean,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.Bitmap bitmap, boolean sdf, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds an image asynchronously, to be used in the map's style.

     |
    | `void` | `[addImageAsync](./index.md#addImageAsync\(java.lang.String,android.graphics.Bitmap,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.Bitmap image, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds an image asynchronously, to be used in the map's style.

     |
    | `void` | `[addImageAsync](./index.md#addImageAsync\(java.lang.String,android.graphics.drawable.Drawable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.drawable.Drawable drawable)` |

    Adds an drawable asynchronously, to be converted into a bitmap to be used in the map's style.

     |
    | `void` | `[addImageAsync](./index.md#addImageAsync\(java.lang.String,android.graphics.drawable.Drawable,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, android.graphics.drawable.Drawable drawable, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds an drawable asynchronously, to be converted into a bitmap to be used in the map's style.

     |
    | `void` | `[addImages](./index.md#addImages\(java.util.HashMap\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> images)` |

    Adds images to be used in the map's style.

     |
    | `void` | `[addImages](./index.md#addImages\(java.util.HashMap,boolean\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> images, boolean sdf)` |

    Adds images to be used in the map's style.

     |
    | `void` | `[addImages](./index.md#addImages\(java.util.HashMap,boolean,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> images, boolean sdf, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds images to be used in the map's style.

     |
    | `void` | `[addImages](./index.md#addImages\(java.util.HashMap,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> images, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds images to be used in the map's style.

     |
    | `void` | `[addImagesAsync](./index.md#addImagesAsync\(java.util.HashMap\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> images)` |

    Adds images asynchronously, to be used in the map's style.

     |
    | `void` | `[addImagesAsync](./index.md#addImagesAsync\(java.util.HashMap,boolean\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> images, boolean sdf)` |

    Adds images asynchronously, to be used in the map's style.

     |
    | `void` | `[addImagesAsync](./index.md#addImagesAsync\(java.util.HashMap,boolean,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> images, boolean sdf, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds images asynchronously, to be used in the map's style.

     |
    | `void` | `[addImagesAsync](./index.md#addImagesAsync\(java.util.HashMap,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> images, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Adds images asynchronously, to be used in the map's style.

     |
    | `void` | `[addLayer](./index.md#addLayer\(com.trimblemaps.mapsdk.style.layers.Layer\))([Layer](../../style/layers/Layer/index.md) layer)` |

    Adds the layer to the map.

     |
    | `void` | `[addLayerAbove](./index.md#addLayerAbove\(com.trimblemaps.mapsdk.style.layers.Layer,java.lang.String\))([Layer](../../style/layers/Layer/index.md) layer, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") above)` |

    Adds the layer to the map.

     |
    | `void` | `[addLayerAt](./index.md#addLayerAt\(com.trimblemaps.mapsdk.style.layers.Layer,int\))([Layer](../../style/layers/Layer/index.md) layer, int index)` |

    Adds the layer to the map at the specified index.

     |
    | `void` | `[addLayerBelow](./index.md#addLayerBelow\(com.trimblemaps.mapsdk.style.layers.Layer,java.lang.String\))([Layer](../../style/layers/Layer/index.md) layer, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") below)` |

    Adds the layer to the map.

     |
    | `void` | `[addSource](./index.md#addSource\(com.trimblemaps.mapsdk.style.sources.Source\))([Source](../../style/sources/Source/index.md) source)` |

    Adds the source to the map.

     |
    | `android.graphics.Bitmap` | `[getImage](./index.md#getImage\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)` |

    Get an image from the map's style using an id.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getJson](./index.md#getJson\(\))()` |

    Returns the current style json.

     |
    | `[Layer](../../style/layers/Layer/index.md)` | `[getLayer](./index.md#getLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)` |

    Get the layer by id

     |
    | `<T extends [Layer](../../style/layers/Layer/index.md)>   T` | `[getLayerAs](./index.md#getLayerAs\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId)` |

    Tries to cast the Layer to T, throws ClassCastException if it's another type.

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Layer](../../style/layers/Layer/index.md)>` | `[getLayers](./index.md#getLayers\(\))()` |

    Retrieve all the layers in the style

     |
    | `[Light](../../style/light/Light/index.md)` | `[getLight](./index.md#getLight\(\))()` |

    Get the light source used to change lighting conditions on extruded fill layers.

     |
    | `static [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getPredefinedStyle](./index.md#getPredefinedStyle\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name)` |

    Get predefined style by name

     |
    | `static [DefaultStyle](../../util/DefaultStyle/index.md)[]` | `[getPredefinedStyles](./index.md#getPredefinedStyles\(\))()` |

    Get predefined styles

     |
    | `[Source](../../style/sources/Source/index.md)` | `[getSource](./index.md#getSource\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id)` |

    Retrieve a source by id

     |
    | `<T extends [Source](../../style/sources/Source/index.md)>   T` | `[getSourceAs](./index.md#getSourceAs\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |

    Tries to cast the Source to T, throws ClassCastException if it's another type.

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Source](../../style/sources/Source/index.md)>` | `[getSources](./index.md#getSources\(\))()` |

    Retrieve all the sources in the style

     |
    | `[TransitionOptions](../../style/layers/TransitionOptions/index.md)` | `[getTransition](./index.md#getTransition\(\))()` |

    Get the transition options for style changes.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getUri](./index.md#getUri\(\))()` |

    Returns the current style uri.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getUrl](./index.md#getUrl\(\))()` |

    Deprecated.

    use [`getUri()`](./index.md#getUri\(\)) instead

     |
    | `boolean` | `[isFullyLoaded](./index.md#isFullyLoaded\(\))()` |

    Returns true if the style is fully loaded.

     |
    | `void` | `[removeImage](./index.md#removeImage\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name)` |

    Removes an image from the map's style.

     |
    | `boolean` | `[removeLayer](./index.md#removeLayer\(com.trimblemaps.mapsdk.style.layers.Layer\))([Layer](../../style/layers/Layer/index.md) layer)` |

    Removes the layer.

     |
    | `boolean` | `[removeLayer](./index.md#removeLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId)` |

    Removes the layer.

     |
    | `boolean` | `[removeLayerAt](./index.md#removeLayerAt\(int\))(int index)` |

    Removes the layer.

     |
    | `boolean` | `[removeSource](./index.md#removeSource\(com.trimblemaps.mapsdk.style.sources.Source\))([Source](../../style/sources/Source/index.md) source)` |

    Removes the source, preserving the reference for re-use

     |
    | `boolean` | `[removeSource](./index.md#removeSource\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |

    Removes the source from the style.

     |
    | `void` | `[setTransition](./index.md#setTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../../style/layers/TransitionOptions/index.md) transitionOptions)` |

    Set the transition options for style changes.

     |
    | `static [Image](../Image/index.md)` | `[toImage](./index.md#toImage\(com.trimblemaps.mapsdk.maps.Style.Builder.ImageWrapper\))([Style.Builder.ImageWrapper](../Style.Builder.ImageWrapper/index.md) imageWrapper)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getUrl

        ```
        @NonNull @Deprecated public String getUrl()
        ```

        Deprecated.

        use [`getUri()`](./index.md#getUri\(\)) instead

        Returns the current style url.

        -   **Returns:** the style url

    -   ### getUri

        ```
        @NonNull public String getUri()
        ```

        Returns the current style uri.

        -   **Returns:** the style uri

    -   ### getJson

        ```
        @NonNull public String getJson()
        ```

        Returns the current style json.

        -   **Returns:** the style json

    -   ### getSources

        ```
        @NonNull public List<Source> getSources()
        ```

        Retrieve all the sources in the style

        -   **Returns:** all the sources in the current style

    -   ### addSource

        ```
        public void addSource(@NonNull Source source)
        ```

        Adds the source to the map. The source must be newly created and not added to the map before

        -   **Parameters:** `source` - the source to add

    -   ### getSource

        ```
        @Nullable public Source getSource(String id)
        ```

        Retrieve a source by id

        -   **Parameters:** `id` - the source's id
        -   **Returns:** the source if present in the current style

    -   ### getSourceAs

        ```
        @Nullable public <T extends Source> T getSourceAs(@NonNull String sourceId)
        ```

        Tries to cast the Source to T, throws ClassCastException if it's another type.

        -   **Type Parameters:** `T` - the generic type of a Source
        -   **Parameters:** `sourceId` - the id used to look up a layer
        -   **Returns:** the casted Source, null if another type

    -   ### removeSource

        ```
        public boolean removeSource(@NonNull String sourceId)
        ```

        Removes the source from the style.

        -   **Parameters:** `sourceId` - the source to remove
        -   **Returns:** true if the source was removed, false otherwise

    -   ### removeSource

        ```
        public boolean removeSource(@NonNull Source source)
        ```

        Removes the source, preserving the reference for re-use

        -   **Parameters:** `source` - the source to remove
        -   **Returns:** true if the source was removed, false otherwise

    -   ### addLayer

        ```
        public void addLayer(@NonNull Layer layer)
        ```

        Adds the layer to the map. The layer must be newly created and not added to the map before

        -   **Parameters:** `layer` - the layer to add

    -   ### addLayerBelow

        ```
        public void addLayerBelow(@NonNull Layer layer, @NonNull String below)
        ```

        Adds the layer to the map. The layer must be newly created and not added to the map before

        -   **Parameters:** `layer` - the layer to add

    -   ### addLayerAbove

        ```
        public void addLayerAbove(@NonNull Layer layer, @NonNull String above)
        ```

        Adds the layer to the map. The layer must be newly created and not added to the map before

        -   **Parameters:** `layer` - the layer to add

    -   ### addLayerAt

        ```
        public void addLayerAt(@NonNull Layer layer, @IntRange(from=0L) int index)
        ```

        Adds the layer to the map at the specified index. The layer must be newly created and not added to the map before

        -   **Parameters:** `layer` - the layer to add

    -   ### getLayer

        ```
        @Nullable public Layer getLayer(@NonNull String id)
        ```

        Get the layer by id

        -   **Parameters:** `id` - the layer's id
        -   **Returns:** the layer, if present in the style

    -   ### getLayerAs

        ```
        @Nullable public <T extends Layer> T getLayerAs(@NonNull String layerId)
        ```

        Tries to cast the Layer to T, throws ClassCastException if it's another type.

        -   **Type Parameters:** `T` - the generic attribute of a Layer
        -   **Parameters:** `layerId` - the layer id used to look up a layer
        -   **Returns:** the casted Layer, null if another type

    -   ### getLayers

        ```
        @NonNull public List<Layer> getLayers()
        ```

        Retrieve all the layers in the style

        -   **Returns:** all the layers in the current style

    -   ### removeLayer

        ```
        public boolean removeLayer(@NonNull String layerId)
        ```

        Removes the layer. Any references to the layer become invalid and should not be used anymore

        -   **Parameters:** `layerId` - the layer to remove
        -   **Returns:** true if the layer was removed, false otherwise

    -   ### removeLayer

        ```
        public boolean removeLayer(@NonNull Layer layer)
        ```

        Removes the layer. The reference is re-usable after this and can be re-added

        -   **Parameters:** `layer` - the layer to remove
        -   **Returns:** true if the layer was removed, false otherwise

    -   ### removeLayerAt

        ```
        public boolean removeLayerAt(@IntRange(from=0L) int index)
        ```

        Removes the layer. Any other references to the layer become invalid and should not be used anymore

        -   **Parameters:** `index` - the layer index
        -   **Returns:** true if the layer was removed, false otherwise

    -   ### addImage

        ```
        public void addImage(@NonNull String name, @NonNull android.graphics.Bitmap image)
        ```

        Adds an image to be used in the map's style

        -   **Parameters:** `name` - the name of the image

    -   ### addImage

        ```
        public void addImage(@NonNull String name, @NonNull android.graphics.Bitmap image, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds an image to be used in the map's style

        -   **Parameters:** `name` - the name of the image

    -   ### addImage

        ```
        public void addImage(@NonNull String name, @NonNull android.graphics.drawable.Drawable drawable)
        ```

        Adds an drawable to be converted into a bitmap to be used in the map's style

        -   **Parameters:** `name` - the name of the image

    -   ### addImage

        ```
        public void addImage(@NonNull String name, @NonNull android.graphics.drawable.Drawable drawable, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds an drawable to be converted into a bitmap to be used in the map's style

        -   **Parameters:** `name` - the name of the image

    -   ### addImage

        ```
        public void addImage(@NonNull String name, @NonNull android.graphics.Bitmap bitmap, boolean sdf)
        ```

        Adds an image to be used in the map's style

        -   **Parameters:** `name` - the name of the image

    -   ### addImage

        ```
        public void addImage(@NonNull String name, @NonNull android.graphics.Bitmap bitmap, boolean sdf, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds an image to be used in the map's style

        -   **Parameters:** `name` - the name of the image

    -   ### addImageAsync

        ```
        public void addImageAsync(@NonNull String name, @NonNull android.graphics.Bitmap image)
        ```

        Adds an image asynchronously, to be used in the map's style.

        -   **Parameters:** `name` - the name of the image

    -   ### addImageAsync

        ```
        public void addImageAsync(@NonNull String name, @NonNull android.graphics.Bitmap image, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds an image asynchronously, to be used in the map's style.

        -   **Parameters:** `name` - the name of the image

    -   ### addImageAsync

        ```
        public void addImageAsync(@NonNull String name, @NonNull android.graphics.drawable.Drawable drawable)
        ```

        Adds an drawable asynchronously, to be converted into a bitmap to be used in the map's style.

        -   **Parameters:** `name` - the name of the image

    -   ### addImageAsync

        ```
        public void addImageAsync(@NonNull String name, @NonNull android.graphics.drawable.Drawable drawable, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds an drawable asynchronously, to be converted into a bitmap to be used in the map's style.

        -   **Parameters:** `name` - the name of the image

    -   ### addImageAsync

        ```
        public void addImageAsync(@NonNull String name, @NonNull android.graphics.Bitmap bitmap, boolean sdf)
        ```

        Adds an image asynchronously, to be used in the map's style.

        -   **Parameters:** `name` - the name of the image

    -   ### addImageAsync

        ```
        public void addImageAsync(@NonNull String name, @NonNull android.graphics.Bitmap bitmap, boolean sdf, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds an image asynchronously, to be used in the map's style.

        -   **Parameters:** `name` - the name of the image

    -   ### addImages

        ```
        public void addImages(@NonNull HashMap<String,android.graphics.Bitmap> images)
        ```

        Adds images to be used in the map's style.

        -   **Parameters:** `images` - the map of images to add

    -   ### addImages

        ```
        public void addImages(@NonNull HashMap<String,android.graphics.Bitmap> images, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds images to be used in the map's style.

        -   **Parameters:** `images` - the map of images to add

    -   ### addImages

        ```
        public void addImages(@NonNull HashMap<String,android.graphics.Bitmap> images, boolean sdf)
        ```

        Adds images to be used in the map's style.

        -   **Parameters:** `images` - the map of images to add

    -   ### addImages

        ```
        public void addImages(@NonNull HashMap<String,android.graphics.Bitmap> images, boolean sdf, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds images to be used in the map's style.

        -   **Parameters:** `images` - the map of images to add

    -   ### addImagesAsync

        ```
        public void addImagesAsync(@NonNull HashMap<String,android.graphics.Bitmap> images)
        ```

        Adds images asynchronously, to be used in the map's style.

        -   **Parameters:** `images` - the map of images to add

    -   ### addImagesAsync

        ```
        public void addImagesAsync(@NonNull HashMap<String,android.graphics.Bitmap> images, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds images asynchronously, to be used in the map's style.

        -   **Parameters:** `images` - the map of images to add

    -   ### addImagesAsync

        ```
        public void addImagesAsync(@NonNull HashMap<String,android.graphics.Bitmap> images, boolean sdf)
        ```

        Adds images asynchronously, to be used in the map's style.

        -   **Parameters:** `images` - the map of images to add

    -   ### addImagesAsync

        ```
        public void addImagesAsync(@NonNull HashMap<String,android.graphics.Bitmap> images, boolean sdf, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Adds images asynchronously, to be used in the map's style.

        -   **Parameters:** `images` - the map of images to add

    -   ### removeImage

        ```
        public void removeImage(@NonNull String name)
        ```

        Removes an image from the map's style.

        -   **Parameters:** `name` - the name of the image to remove

    -   ### getImage

        ```
        @Nullable public android.graphics.Bitmap getImage(@NonNull String id)
        ```

        Get an image from the map's style using an id.

        -   **Parameters:** `id` - the id of the image
        -   **Returns:** the image bitmap

    -   ### setTransition

        ```
        public void setTransition(@NonNull TransitionOptions transitionOptions)
        ```

        Set the transition options for style changes.

        If not set, any changes take effect without animation, besides symbols, which will fade in/out with a default duration after symbol collision detection.

        To disable symbols fade in/out animation, pass transition options with equal to false.

        Both and will also change the behavior of the symbols fade in/out animation if the placement transition is enabled.

        -   **Parameters:** `transitionOptions` - the transition options

    -   ### getTransition

        ```
        @NonNull public TransitionOptions getTransition()
        ```

        Get the transition options for style changes.

        By default, any changes take effect without animation, besides symbols, which will fade in/out with a default duration after symbol collision detection.

        To disable symbols fade in/out animation, pass transition options with `TransitionOptions.enablePlacementTransitions` equal to false into [`setTransition(TransitionOptions)`](./index.md#setTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\)).

        Both `TransitionOptions.duration` and `TransitionOptions.delay` will also change the behavior of the symbols fade in/out animation if the placement transition is enabled.

        -   **Returns:** TransitionOptions the transition options

    -   ### getLight

        ```
        @Nullable public Light getLight()
        ```

        Get the light source used to change lighting conditions on extruded fill layers.

        -   **Returns:** the global light source

    -   ### isFullyLoaded

        ```
        public boolean isFullyLoaded()
        ```

        Returns true if the style is fully loaded. Returns false if style hasn't been fully loaded or a new style is underway of being loaded.

        -   **Returns:** True if fully loaded, false otherwise

    -   ### toImage

        ```
        public static Image toImage(Style.Builder.ImageWrapper imageWrapper)
        ```

    -   ### getPredefinedStyles

        ```
        public static DefaultStyle[] getPredefinedStyles()
        ```

        Get predefined styles

        -   **Returns:** The list of predefined styles

    -   ### getPredefinedStyle

        ```
        @NonNull public static String getPredefinedStyle(String name)
        ```

        Get predefined style by name

        -   **Returns:** The predefined style definition
