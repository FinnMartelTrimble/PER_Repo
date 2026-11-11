---
title: "Class MapComponent"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapComponent.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:43.392Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class MapComponent

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.MapComponent

-   **Direct Known Subclasses:** `[TrimbleMapComponent](../TrimbleMapComponent/index.md)`

* * *

public class MapComponent extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    |   | `[MapComponent](./index.md#%3Cinit%3E\(\))()` |   |
    | `protected` | `[MapComponent](./index.md#%3Cinit%3E\(long\))(long nativePtr)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[checkThread](./index.md#checkThread\(\))()` |
    Validates if component interaction is happening on the UI thread

     |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[Expression](../../style/expressions/Expression/index.md)` | `[getFilter](./index.md#getFilter\(\))()` |

    Get a single expression filter.

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getLayerIds](./index.md#getLayerIds\(\))()` |   |
    | `long` | `[getNativePtr](./index.md#getNativePtr\(\))()` |   |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getSourceIds](./index.md#getSourceIds\(\))()` |   |
    | `boolean` | `[getVisibility](./index.md#getVisibility\(\))()` |   |
    | `boolean` | `[isDetached](./index.md#isDetached\(\))()` |   |
    | `protected com.google.gson.JsonElement` | `[nativeGetFilter](./index.md#nativeGetFilter\(\))()` |   |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]` | `[nativeGetLayerIds](./index.md#nativeGetLayerIds\(\))()` |   |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]` | `[nativeGetSourceIds](./index.md#nativeGetSourceIds\(\))()` |   |
    | `protected boolean` | `[nativeGetVisibility](./index.md#nativeGetVisibility\(\))()` |   |
    | `protected void` | `[nativeSetFilter](./index.md#nativeSetFilter\(java.lang.Object%5B%5D\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")[] filter)` |   |
    | `protected void` | `[nativeSetVisibility](./index.md#nativeSetVisibility\(boolean\))(boolean isVisible)` |   |
    | `protected void` | `[nativeToggleVisibility](./index.md#nativeToggleVisibility\(\))()` |   |
    | `void` | `[setDetached](./index.md#setDetached\(\))()` |   |
    | `void` | `[setFilter](./index.md#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../style/expressions/Expression/index.md) filter)` |   |
    | `void` | `[setVisibility](./index.md#setVisibility\(boolean\))(boolean visibility)` |   |
    | `void` | `[toggleVisibility](./index.md#toggleVisibility\(\))()` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### MapComponent

        ```
        protected MapComponent(long nativePtr)
        ```

    -   ### MapComponent

        ```
        public MapComponent()
        ```

-   ## Method Details

    -   ### checkThread

        ```
        protected void checkThread()
        ```

        Validates if component interaction is happening on the UI thread

    -   ### setVisibility

        ```
        public void setVisibility(boolean visibility)
        ```

    -   ### getVisibility

        ```
        public boolean getVisibility()
        ```

    -   ### toggleVisibility

        ```
        public void toggleVisibility()
        ```

    -   ### getFilter

        ```
        @Nullable public Expression getFilter()
        ```

        Get a single expression filter.

        -   **Returns:** the expression filter to get

    -   ### setFilter

        ```
        public void setFilter(@Nullable Expression filter)
        ```

    -   ### getLayerIds

        ```
        public List<String> getLayerIds()
        ```

    -   ### getSourceIds

        ```
        public List<String> getSourceIds()
        ```

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`

    -   ### nativeSetVisibility

        ```
        protected void nativeSetVisibility(boolean isVisible)
        ```

    -   ### nativeGetVisibility

        ```
        protected boolean nativeGetVisibility()
        ```

    -   ### nativeSetFilter

        ```
        protected void nativeSetFilter(Object[] filter)
        ```

    -   ### nativeGetFilter

        ```
        @Nullable protected com.google.gson.JsonElement nativeGetFilter()
        ```

    -   ### nativeToggleVisibility

        ```
        protected void nativeToggleVisibility()
        ```

    -   ### nativeGetLayerIds

        ```
        protected String[] nativeGetLayerIds()
        ```

    -   ### nativeGetSourceIds

        ```
        protected String[] nativeGetSourceIds()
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
