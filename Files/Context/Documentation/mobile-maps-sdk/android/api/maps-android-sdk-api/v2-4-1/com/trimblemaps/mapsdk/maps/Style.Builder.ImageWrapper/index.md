---
title: "Class Style.Builder.ImageWrapper"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/Style.Builder.ImageWrapper.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:02.426Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class Style.Builder.ImageWrapper

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.Style.Builder.ImageWrapper

-   **Enclosing class:** [Style.Builder](../Style.Builder/index.md)

* * *

public static class Style.Builder.ImageWrapper extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[ImageWrapper](./index.md#%3Cinit%3E\(java.lang.String,android.graphics.Bitmap,boolean\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.Bitmap bitmap, boolean sdf)` |   |
    | `[ImageWrapper](./index.md#%3Cinit%3E\(java.lang.String,android.graphics.Bitmap,boolean,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") id, android.graphics.Bitmap bitmap, boolean sdf, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static [Style.Builder.ImageWrapper](./index.md)[]` | `[convertToImageArray](./index.md#convertToImageArray\(java.util.HashMap,boolean\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> bitmapHashMap, boolean sdf)` |   |
    | `static [Style.Builder.ImageWrapper](./index.md)[]` | `[convertToImageArray](./index.md#convertToImageArray\(java.util.HashMap,boolean,java.util.List,java.util.List,com.trimblemaps.mapsdk.maps.ImageContent\))([HashMap](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang"),android.graphics.Bitmap> bitmapHashMap, boolean sdf, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchX, [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)> stretchY, [ImageContent](../ImageContent/index.md) content)` |   |
    | `android.graphics.Bitmap` | `[getBitmap](./index.md#getBitmap\(\))()` |   |
    | `[ImageContent](../ImageContent/index.md)` | `[getContent](./index.md#getContent\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getId](./index.md#getId\(\))()` |   |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)>` | `[getStretchX](./index.md#getStretchX\(\))()` |   |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[ImageStretches](../ImageStretches/index.md)>` | `[getStretchY](./index.md#getStretchY\(\))()` |   |
    | `boolean` | `[isSdf](./index.md#isSdf\(\))()` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### ImageWrapper

        ```
        public ImageWrapper(String id, android.graphics.Bitmap bitmap, boolean sdf)
        ```

    -   ### ImageWrapper

        ```
        public ImageWrapper(String id, android.graphics.Bitmap bitmap, boolean sdf, List<ImageStretches> stretchX, List<ImageStretches> stretchY, ImageContent content)
        ```

-   ## Method Details

    -   ### getBitmap

        ```
        public android.graphics.Bitmap getBitmap()
        ```

    -   ### getId

        ```
        public String getId()
        ```

    -   ### isSdf

        ```
        public boolean isSdf()
        ```

    -   ### getStretchX

        ```
        public List<ImageStretches> getStretchX()
        ```

    -   ### getStretchY

        ```
        public List<ImageStretches> getStretchY()
        ```

    -   ### getContent

        ```
        public ImageContent getContent()
        ```

    -   ### convertToImageArray

        ```
        public static Style.Builder.ImageWrapper[] convertToImageArray(HashMap<String,android.graphics.Bitmap> bitmapHashMap, boolean sdf)
        ```

    -   ### convertToImageArray

        ```
        public static Style.Builder.ImageWrapper[] convertToImageArray(HashMap<String,android.graphics.Bitmap> bitmapHashMap, boolean sdf, List<ImageStretches> stretchX, List<ImageStretches> stretchY, ImageContent content)
        ```
