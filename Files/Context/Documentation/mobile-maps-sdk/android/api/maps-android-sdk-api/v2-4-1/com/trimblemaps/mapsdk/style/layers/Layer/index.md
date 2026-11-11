---
title: "Class Layer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/Layer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:09.325Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class Layer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.layers.Layer

-   **Direct Known Subclasses:** `[BackgroundLayer](../BackgroundLayer/index.md)`, `[CircleLayer](../CircleLayer/index.md)`, `[CustomLayer](../CustomLayer/index.md)`, `[FillExtrusionLayer](../FillExtrusionLayer/index.md)`, `[FillLayer](../FillLayer/index.md)`, `[HeatmapLayer](../HeatmapLayer/index.md)`, `[HillshadeLayer](../HillshadeLayer/index.md)`, `[LineLayer](../LineLayer/index.md)`, `[RasterLayer](../RasterLayer/index.md)`, `[SymbolLayer](../SymbolLayer/index.md)`

* * *

public abstract class Layer extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Base class for the different Layer types

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    |   | `[Layer](./index.md#%3Cinit%3E\(\))()` |   |
    | `protected` | `[Layer](./index.md#%3Cinit%3E\(long\))(long nativePtr)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[checkThread](./index.md#checkThread\(\))()` |
    Validates if layer interaction is happening on the UI thread

     |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getId](./index.md#getId\(\))()` |   |
    | `float` | `[getMaxZoom](./index.md#getMaxZoom\(\))()` |   |
    | `float` | `[getMinZoom](./index.md#getMinZoom\(\))()` |   |
    | `long` | `[getNativePtr](./index.md#getNativePtr\(\))()` |   |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getVisibility](./index.md#getVisibility\(\))()` |   |
    | `boolean` | `[isDetached](./index.md#isDetached\(\))()` |   |
    | `protected com.google.gson.JsonElement` | `[nativeGetFilter](./index.md#nativeGetFilter\(\))()` |   |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[nativeGetId](./index.md#nativeGetId\(\))()` |   |
    | `protected float` | `[nativeGetMaxZoom](./index.md#nativeGetMaxZoom\(\))()` |   |
    | `protected float` | `[nativeGetMinZoom](./index.md#nativeGetMinZoom\(\))()` |   |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[nativeGetSourceId](./index.md#nativeGetSourceId\(\))()` |   |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[nativeGetSourceLayer](./index.md#nativeGetSourceLayer\(\))()` |   |
    | `protected [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")` | `[nativeGetVisibility](./index.md#nativeGetVisibility\(\))()` |   |
    | `protected void` | `[nativeSetFilter](./index.md#nativeSetFilter\(java.lang.Object%5B%5D\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")[] filter)` |   |
    | `protected void` | `[nativeSetLayoutProperty](./index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") value)` |   |
    | `protected void` | `[nativeSetMaxZoom](./index.md#nativeSetMaxZoom\(float\))(float zoom)` |   |
    | `protected void` | `[nativeSetMinZoom](./index.md#nativeSetMinZoom\(float\))(float zoom)` |   |
    | `protected void` | `[nativeSetPaintProperty](./index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") value)` |   |
    | `protected void` | `[nativeSetSourceLayer](./index.md#nativeSetSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |   |
    | `void` | `[setDetached](./index.md#setDetached\(\))()` |   |
    | `void` | `[setMaxZoom](./index.md#setMaxZoom\(float\))(float zoom)` |   |
    | `void` | `[setMinZoom](./index.md#setMinZoom\(float\))(float zoom)` |   |
    | `void` | `[setProperties](./index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Layer

        ```
        protected Layer(long nativePtr)
        ```

    -   ### Layer

        ```
        public Layer()
        ```

-   ## Method Details

    -   ### checkThread

        ```
        protected void checkThread()
        ```

        Validates if layer interaction is happening on the UI thread

    -   ### setProperties

        ```
        public void setProperties(@NonNull PropertyValue<?>... properties)
        ```

    -   ### getId

        ```
        @NonNull public String getId()
        ```

    -   ### getVisibility

        ```
        @NonNull public PropertyValue<String> getVisibility()
        ```

    -   ### getMinZoom

        ```
        public float getMinZoom()
        ```

    -   ### getMaxZoom

        ```
        public float getMaxZoom()
        ```

    -   ### setMinZoom

        ```
        public void setMinZoom(float zoom)
        ```

    -   ### setMaxZoom

        ```
        public void setMaxZoom(float zoom)
        ```

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`

    -   ### nativeGetId

        ```
        @NonNull protected String nativeGetId()
        ```

    -   ### nativeGetVisibility

        ```
        @NonNull protected Object nativeGetVisibility()
        ```

    -   ### nativeSetLayoutProperty

        ```
        protected void nativeSetLayoutProperty(String name, Object value)
        ```

    -   ### nativeSetPaintProperty

        ```
        protected void nativeSetPaintProperty(String name, Object value)
        ```

    -   ### nativeSetFilter

        ```
        protected void nativeSetFilter(Object[] filter)
        ```

    -   ### nativeGetFilter

        ```
        @Nullable protected com.google.gson.JsonElement nativeGetFilter()
        ```

    -   ### nativeSetSourceLayer

        ```
        protected void nativeSetSourceLayer(String sourceLayer)
        ```

    -   ### nativeGetSourceLayer

        ```
        @NonNull protected String nativeGetSourceLayer()
        ```

    -   ### nativeGetSourceId

        ```
        @NonNull protected String nativeGetSourceId()
        ```

    -   ### nativeGetMinZoom

        ```
        protected float nativeGetMinZoom()
        ```

    -   ### nativeGetMaxZoom

        ```
        protected float nativeGetMaxZoom()
        ```

    -   ### nativeSetMinZoom

        ```
        protected void nativeSetMinZoom(float zoom)
        ```

    -   ### nativeSetMaxZoom

        ```
        protected void nativeSetMaxZoom(float zoom)
        ```

    -   ### getNativePtr

        ```
        public long getNativePtr()
        ```

    -   ### setDetached

        ```
        public void setDetached()
        ```

    -   ### isDetached

        ```
        public boolean isDetached()
        ```
