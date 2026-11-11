---
title: "Class TrimbleMapComponent"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TrimbleMapComponent.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:08.857Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class TrimbleMapComponent

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.maps.MapComponent](../MapComponent/index.md)

com.trimblemaps.mapsdk.maps.TrimbleMapComponent

* * *

@UiThread public class TrimbleMapComponent extends [MapComponent](../MapComponent/index.md)

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[TrimbleMapComponent](./index.md#%3Cinit%3E\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") componentType)` |
    Creates a BackgroundLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `protected void` | `[initialize](./index.md#initialize\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") componentType)` |   |

    ### Methods inherited from class com.trimblemaps.mapsdk.maps.[MapComponent](../MapComponent/index.md)

    `[checkThread](../MapComponent/index.md#checkThread\(\)), [getFilter](../MapComponent/index.md#getFilter\(\)), [getLayerIds](../MapComponent/index.md#getLayerIds\(\)), [getNativePtr](../MapComponent/index.md#getNativePtr\(\)), [getSourceIds](../MapComponent/index.md#getSourceIds\(\)), [getVisibility](../MapComponent/index.md#getVisibility\(\)), [isDetached](../MapComponent/index.md#isDetached\(\)), [nativeGetFilter](../MapComponent/index.md#nativeGetFilter\(\)), [nativeGetLayerIds](../MapComponent/index.md#nativeGetLayerIds\(\)), [nativeGetSourceIds](../MapComponent/index.md#nativeGetSourceIds\(\)), [nativeGetVisibility](../MapComponent/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../MapComponent/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetVisibility](../MapComponent/index.md#nativeSetVisibility\(boolean\)), [nativeToggleVisibility](../MapComponent/index.md#nativeToggleVisibility\(\)), [setDetached](../MapComponent/index.md#setDetached\(\)), [setFilter](../MapComponent/index.md#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [setVisibility](../MapComponent/index.md#setVisibility\(boolean\)), [toggleVisibility](../MapComponent/index.md#toggleVisibility\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### TrimbleMapComponent

        ```
        public TrimbleMapComponent(String componentType)
        ```

        Creates a BackgroundLayer.

-   ## Method Details

    -   ### initialize

        ```
        protected void initialize(String componentType)
        ```

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../MapComponent/index.md#finalize\(\))` in class `[MapComponent](../MapComponent/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`
