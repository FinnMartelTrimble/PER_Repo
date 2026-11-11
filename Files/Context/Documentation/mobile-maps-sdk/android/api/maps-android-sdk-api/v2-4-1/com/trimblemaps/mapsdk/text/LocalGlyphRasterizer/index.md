---
title: "Class LocalGlyphRasterizer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/text/LocalGlyphRasterizer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:36.058Z"
---
Package [com.trimblemaps.mapsdk.text](../package-summary/index.md)

# Class LocalGlyphRasterizer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.text.LocalGlyphRasterizer

* * *

public class LocalGlyphRasterizer extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

LocalGlyphRasterizer is the Android-specific platform implementation used by the portable local\_glyph\_rasterizer.hpp

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected android.graphics.Bitmap` | `[drawGlyphBitmap](./index.md#drawGlyphBitmap\(java.lang.String,boolean,char\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") fontFamily, boolean bold, char glyphID)` |
    Uses Android-native drawing code to rasterize a single glyph to a square `Bitmap` which can be returned to portable code for transformation into a Signed Distance Field glyph.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### drawGlyphBitmap

        ```
        @WorkerThread protected android.graphics.Bitmap drawGlyphBitmap(String fontFamily, boolean bold, char glyphID)
        ```

        Uses Android-native drawing code to rasterize a single glyph to a square `Bitmap` which can be returned to portable code for transformation into a Signed Distance Field glyph.

        -   **Parameters:** `fontFamily` - Font family string to pass to Typeface.create
        -   **Returns:** Return a `Bitmap` to be displayed in the requested tile.
