---
title: "Class Style.Builder"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/Style.Builder.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:01.144Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class Style.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.Style.Builder

-   **Enclosing class:** [Style](../Style/index.md)

* * *

public static class Style.Builder extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Builder for composing a style object.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static class`  | `[Style.Builder.ImageWrapper](../Style.Builder.ImageWrapper/index.md)` |   |
    | `class`  | `[Style.Builder.LayerAboveWrapper](../Style.Builder.LayerAboveWrapper/index.md)` |   |
    | `class`  | `[Style.Builder.LayerAtWrapper](../Style.Builder.LayerAtWrapper/index.md)` |   |
    | `class`  | `[Style.Builder.LayerBelowWrapper](../Style.Builder.LayerBelowWrapper/index.md)` |   |
    | `class`  | `[Style.Builder.LayerWrapper](../Style.Builder.LayerWrapper/index.md)` |   |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Builder](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[Style.Builder](./index.md)` | `[fromJson](./index.md#fromJson\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") styleJson)` |
    Will load a new map style from a json string.

     |
    | `[Style.Builder](./index.md)` | `[fromUri](./index.md#fromUri\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") uri)` |

    Will loads a new map style asynchronous from the specified URI.

     |
    | `[Style.Builder](./index.md)` | `[fromUrl](./index.md#fromUrl\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") url)` |

    Deprecated.

    use [`fromUri(String)`](./index.md#fromUri\(java.lang.String\)) instead

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Style.Builder.ImageWrapper](../Style.Builder.ImageWrapper/index.md)>` | `[getImages](./index.md#getImages\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getJson](./index.md#getJson\(\))()` |   |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Style.Builder.LayerWrapper](../Style.Builder.LayerWrapper/index.md)>` | `[getLayers](./index.md#getLayers\(\))()` |   |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Source](../../style/sources/Source/index.md)>` | `[getSources](./index.md#getSources\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getUri](./index.md#getUri\(\))()` |   |
    | `[Style.Builder](./index.md)` | `[withBitmapImages](./index.md#withBitmapImages\(boolean,android.util.Pair...\))(boolean sdf, android.util.Pair<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap>... values)` |

    Will add the images when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withBitmapImages](./index.md#withBitmapImages\(android.util.Pair...\))(android.util.Pair<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap>... values)` |

    Will add the images when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withDrawableImages](./index.md#withDrawableImages\(boolean,android.util.Pair...\))(boolean sdf, android.util.Pair<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.drawable.Drawable>... values)` |

    Will add the drawables as images when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withDrawableImages](./index.md#withDrawableImages\(android.util.Pair...\))(android.util.Pair<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.drawable.Drawable>... values)` |

    Will add the drawables as images when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withImage](./index.md#withImage\(java.lang.String,android.graphics.Bitmap\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.Bitmap image)` |

    Will add the image when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withImage](./index.md#withImage\(java.lang.String,android.graphics.Bitmap,boolean\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.Bitmap image, boolean sdf)` |

    Will add the image when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withImage](./index.md#withImage\(java.lang.String,android.graphics.Bitmap,boolean,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.Bitmap image, boolean sdf, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Will add the image when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withImage](./index.md#withImage\(java.lang.String,android.graphics.Bitmap,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.Bitmap image, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Will add the image when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withImage](./index.md#withImage\(java.lang.String,android.graphics.drawable.Drawable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.drawable.Drawable drawable)` |

    Will add the drawable as image when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withImage](./index.md#withImage\(java.lang.String,android.graphics.drawable.Drawable,boolean\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.drawable.Drawable drawable, boolean sdf)` |

    Will add the drawable as image when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withImage](./index.md#withImage\(java.lang.String,android.graphics.drawable.Drawable,boolean,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.drawable.Drawable drawable, boolean sdf, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Will add the drawable as image when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withImage](./index.md#withImage\(java.lang.String,android.graphics.drawable.Drawable,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.drawable.Drawable drawable, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |

    Will add the drawable as image when the map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withLayer](./index.md#withLayer\(com.trimblemaps.mapsdk.style.layers.Layer\))([Layer](../../style/layers/Layer/index.md) layer)` |

    Will add the layer when the style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withLayerAbove](./index.md#withLayerAbove\(com.trimblemaps.mapsdk.style.layers.Layer,java.lang.String\))([Layer](../../style/layers/Layer/index.md) layer, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") aboveLayerId)` |

    Will add the layer when the style has loaded above a specified layer id.

     |
    | `[Style.Builder](./index.md)` | `[withLayerAt](./index.md#withLayerAt\(com.trimblemaps.mapsdk.style.layers.Layer,int\))([Layer](../../style/layers/Layer/index.md) layer, int index)` |

    Will add the layer when the style has loaded at a specified index.

     |
    | `[Style.Builder](./index.md)` | `[withLayerBelow](./index.md#withLayerBelow\(com.trimblemaps.mapsdk.style.layers.Layer,java.lang.String\))([Layer](../../style/layers/Layer/index.md) layer, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)` |

    Will add the layer when the style has loaded below a specified layer id.

     |
    | `[Style.Builder](./index.md)` | `[withLayers](./index.md#withLayers\(com.trimblemaps.mapsdk.style.layers.Layer...\))([Layer](../../style/layers/Layer/index.md)... layers)` |

    Will add the layers when the style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withSource](./index.md#withSource\(com.trimblemaps.mapsdk.style.sources.Source\))([Source](../../style/sources/Source/index.md) source)` |

    Will add the source when map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withSources](./index.md#withSources\(com.trimblemaps.mapsdk.style.sources.Source...\))([Source](../../style/sources/Source/index.md)... sources)` |

    Will add the sources when map style has loaded.

     |
    | `[Style.Builder](./index.md)` | `[withTransition](./index.md#withTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../../style/layers/TransitionOptions/index.md) transition)` |

    Will add the transition when the map style has loaded.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Builder

        ```
        public Builder()
        ```

-   ## Method Details

    -   ### fromUrl

        ```
        @Deprecated @NonNull public Style.Builder fromUrl(@NonNull String url)
        ```

        Deprecated.

        use [`fromUri(String)`](./index.md#fromUri\(java.lang.String\)) instead

        Will loads a new map style asynchronous from the specified URL.

        `url` can take the following forms:

        -   `http://...` or `https://...`: loads the style over the Internet from any web server.
        -   `asset://...`: loads the style from the APK `assets/` directory. This is used to load a style bundled with your app.
        -   `file://...`: loads the style from a file path. This is used to load a style from disk.

        This method is asynchronous and will return before the style finishes loading. If you wish to wait for the map to finish loading, listen to the [`MapView.OnDidFinishLoadingStyleListener`](../MapView.OnDidFinishLoadingStyleListener/index.md) callback or provide an [`Style.OnStyleLoaded`](../Style.OnStyleLoaded/index.md) callback when setting the style on TrimbleMapsMap.

        If the style fails to load or an invalid style URL is set, the map view will become blank. An error message will be logged in the Android logcat and [`MapView.OnDidFailLoadingMapListener`](../MapView.OnDidFailLoadingMapListener/index.md) callback will be triggered.

        -   **Parameters:** `url` - The URL of the map style
        -   **Returns:** this
        -   **See Also:**
            -   [`Style`](../Style/index.md)

    -   ### fromUri

        ```
        @NonNull public Style.Builder fromUri(@NonNull String uri)
        ```

        Will loads a new map style asynchronous from the specified URI.

        `uri` can take the following forms:

        -   `http://...` or `https://...`: loads the style over the Internet from any web server.
        -   `asset://...`: loads the style from the APK `assets/` directory. This is used to load a style bundled with your app.
        -   `file://...`: loads the style from a file path. This is used to load a style from disk.

        This method is asynchronous and will return before the style finishes loading. If you wish to wait for the map to finish loading, listen to the [`MapView.OnDidFinishLoadingStyleListener`](../MapView.OnDidFinishLoadingStyleListener/index.md) callback or use [`TrimbleMapsMap.setStyle(String, OnStyleLoaded)`](../TrimbleMapsMap/index.md#setStyle\(java.lang.String,com.trimblemaps.mapsdk.maps.Style.OnStyleLoaded\)) instead.

        If the style fails to load or an invalid style URI is set, the map view will become blank. An error message will be logged in the Android logcat and [`MapView.OnDidFailLoadingMapListener`](../MapView.OnDidFailLoadingMapListener/index.md) callback will be triggered.

        -   **Parameters:** `uri` - The URI of the map style
        -   **Returns:** this
        -   **See Also:**
            -   [`Style`](../Style/index.md)

    -   ### fromJson

        ```
        @NonNull public Style.Builder fromJson(@NonNull String styleJson)
        ```

        Will load a new map style from a json string.

        If the style fails to load or an invalid style URI is set, the map view will become blank. An error message will be logged in the Android logcat and [`MapView.OnDidFailLoadingMapListener`](../MapView.OnDidFailLoadingMapListener/index.md) callback will be triggered.

        -   **Returns:** this

    -   ### withSource

        ```
        @NonNull public Style.Builder withSource(@NonNull Source source)
        ```

        Will add the source when map style has loaded.

        -   **Parameters:** `source` - the source to add
        -   **Returns:** this

    -   ### withSources

        ```
        @NonNull public Style.Builder withSources(@NonNull Source... sources)
        ```

        Will add the sources when map style has loaded.

        -   **Parameters:** `sources` - the sources to add
        -   **Returns:** this

    -   ### withLayer

        ```
        @NonNull public Style.Builder withLayer(@NonNull Layer layer)
        ```

        Will add the layer when the style has loaded.

        -   **Parameters:** `layer` - the layer to be added
        -   **Returns:** this

    -   ### withLayers

        ```
        @NonNull public Style.Builder withLayers(@NonNull Layer... layers)
        ```

        Will add the layers when the style has loaded.

        -   **Parameters:** `layers` - the layers to be added
        -   **Returns:** this

    -   ### withLayerAt

        ```
        @NonNull public Style.Builder withLayerAt(@NonNull Layer layer, int index)
        ```

        Will add the layer when the style has loaded at a specified index.

        -   **Parameters:** `layer` - the layer to be added
        -   **Returns:** this

    -   ### withLayerAbove

        ```
        @NonNull public Style.Builder withLayerAbove(@NonNull Layer layer, @NonNull String aboveLayerId)
        ```

        Will add the layer when the style has loaded above a specified layer id.

        -   **Parameters:** `layer` - the layer to be added
        -   **Returns:** this

    -   ### withLayerBelow

        ```
        @NonNull public Style.Builder withLayerBelow(@NonNull Layer layer, @NonNull String belowLayerId)
        ```

        Will add the layer when the style has loaded below a specified layer id.

        -   **Parameters:** `layer` - the layer to be added
        -   **Returns:** this

    -   ### withTransition

        ```
        @NonNull public Style.Builder withTransition(@NonNull TransitionOptions transition)
        ```

        Will add the transition when the map style has loaded.

        -   **Parameters:** `transition` - the transition to be added
        -   **Returns:** this

    -   ### withImage

        ```
        @NonNull public Style.Builder withImage(@NonNull String id, @NonNull android.graphics.drawable.Drawable drawable)
        ```

        Will add the drawable as image when the map style has loaded.

        -   **Parameters:** `id` - the id for the image
        -   **Returns:** this

    -   ### withImage

        ```
        @NonNull public Style.Builder withImage(@NonNull String id, @NonNull android.graphics.drawable.Drawable drawable, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Will add the drawable as image when the map style has loaded.

        -   **Parameters:** `id` - the id for the image
        -   **Returns:** this

    -   ### withDrawableImages

        ```
        @NonNull public Style.Builder withDrawableImages(@NonNull android.util.Pair<String,android.graphics.drawable.Drawable>... values)
        ```

        Will add the drawables as images when the map style has loaded.

        -   **Parameters:** `values` - pairs, where first is the id for te image and second is the drawable
        -   **Returns:** this

    -   ### withImage

        ```
        @NonNull public Style.Builder withImage(@NonNull String id, @NonNull android.graphics.Bitmap image)
        ```

        Will add the image when the map style has loaded.

        -   **Parameters:** `id` - the id for the image
        -   **Returns:** this

    -   ### withImage

        ```
        @NonNull public Style.Builder withImage(@NonNull String id, @NonNull android.graphics.Bitmap image, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Will add the image when the map style has loaded.

        -   **Parameters:** `id` - the id for the image
        -   **Returns:** this

    -   ### withBitmapImages

        ```
        @NonNull public Style.Builder withBitmapImages(@NonNull android.util.Pair<String,android.graphics.Bitmap>... values)
        ```

        Will add the images when the map style has loaded.

        -   **Parameters:** `values` - pairs, where first is the id for te image and second is the bitmap
        -   **Returns:** this

    -   ### withImage

        ```
        @NonNull public Style.Builder withImage(@NonNull String id, @NonNull android.graphics.drawable.Drawable drawable, boolean sdf)
        ```

        Will add the drawable as image when the map style has loaded.

        -   **Parameters:** `id` - the id for the image
        -   **Returns:** this

    -   ### withImage

        ```
        @NonNull public Style.Builder withImage(@NonNull String id, @NonNull android.graphics.drawable.Drawable drawable, boolean sdf, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Will add the drawable as image when the map style has loaded.

        -   **Parameters:** `id` - the id for the image
        -   **Returns:** this

    -   ### withDrawableImages

        ```
        @NonNull public Style.Builder withDrawableImages(boolean sdf, @NonNull android.util.Pair<String,android.graphics.drawable.Drawable>... values)
        ```

        Will add the drawables as images when the map style has loaded.

        -   **Parameters:** `sdf` - the flag indicating image is an SDF or template image
        -   **Returns:** this

    -   ### withImage

        ```
        @NonNull public Style.Builder withImage(@NonNull String id, @NonNull android.graphics.Bitmap image, boolean sdf)
        ```

        Will add the image when the map style has loaded.

        -   **Parameters:** `id` - the id for the image
        -   **Returns:** this

    -   ### withImage

        ```
        @NonNull public Style.Builder withImage(@NonNull String id, @NonNull android.graphics.Bitmap image, boolean sdf, @NonNull List<ImageStretches> stretchX, @NonNull List<ImageStretches> stretchY, @Nullable ImageContent content)
        ```

        Will add the image when the map style has loaded.

        -   **Parameters:** `id` - the id for the image
        -   **Returns:** this

    -   ### withBitmapImages

        ```
        @NonNull public Style.Builder withBitmapImages(boolean sdf, @NonNull android.util.Pair<String,android.graphics.Bitmap>... values)
        ```

        Will add the images when the map style has loaded.

        -   **Parameters:** `sdf` - the flag indicating image is an SDF or template image
        -   **Returns:** this

    -   ### getUri

        ```
        public String getUri()
        ```

    -   ### getJson

        ```
        public String getJson()
        ```

    -   ### getSources

        ```
        public List<Source> getSources()
        ```

    -   ### getLayers

        ```
        public List<Style.Builder.LayerWrapper> getLayers()
        ```

    -   ### getImages

        ```
        public List<Style.Builder.ImageWrapper> getImages()
        ```
