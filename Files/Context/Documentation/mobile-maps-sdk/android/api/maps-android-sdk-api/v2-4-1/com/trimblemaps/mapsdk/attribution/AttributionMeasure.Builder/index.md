---
title: "Class AttributionMeasure.Builder"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/attribution/AttributionMeasure.Builder.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:08.030Z"
---
Package [com.trimblemaps.mapsdk.attribution](../package-summary/index.md)

# Class AttributionMeasure.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.attribution.AttributionMeasure.Builder

-   **Enclosing class:** [AttributionMeasure](../AttributionMeasure/index.md)

* * *

public static class AttributionMeasure.Builder extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Builder](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[AttributionMeasure](../AttributionMeasure/index.md)` | `[build](./index.md#build\(\))()` |   |
    | `[AttributionMeasure.Builder](./index.md)` | `[setLogo](./index.md#setLogo\(android.graphics.Bitmap\))(android.graphics.Bitmap logo)` |   |
    | `[AttributionMeasure.Builder](./index.md)` | `[setLogoSmall](./index.md#setLogoSmall\(android.graphics.Bitmap\))(android.graphics.Bitmap logoSmall)` |   |
    | `[AttributionMeasure.Builder](./index.md)` | `[setMarginPadding](./index.md#setMarginPadding\(float\))(float marginPadding)` |   |
    | `[AttributionMeasure.Builder](./index.md)` | `[setSnapshot](./index.md#setSnapshot\(android.graphics.Bitmap\))(android.graphics.Bitmap snapshot)` |   |
    | `[AttributionMeasure.Builder](./index.md)` | `[setTextView](./index.md#setTextView\(android.widget.TextView\))(android.widget.TextView textView)` |   |
    | `[AttributionMeasure.Builder](./index.md)` | `[setTextViewShort](./index.md#setTextViewShort\(android.widget.TextView\))(android.widget.TextView textViewShort)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Builder

        ```
        public Builder()
        ```

-   ## Method Details

    -   ### setSnapshot

        ```
        @NonNull public AttributionMeasure.Builder setSnapshot(android.graphics.Bitmap snapshot)
        ```

    -   ### setLogo

        ```
        @NonNull public AttributionMeasure.Builder setLogo(android.graphics.Bitmap logo)
        ```

    -   ### setLogoSmall

        ```
        @NonNull public AttributionMeasure.Builder setLogoSmall(android.graphics.Bitmap logoSmall)
        ```

    -   ### setTextView

        ```
        @NonNull public AttributionMeasure.Builder setTextView(android.widget.TextView textView)
        ```

    -   ### setTextViewShort

        ```
        @NonNull public AttributionMeasure.Builder setTextViewShort(android.widget.TextView textViewShort)
        ```

    -   ### setMarginPadding

        ```
        @NonNull public AttributionMeasure.Builder setMarginPadding(float marginPadding)
        ```

    -   ### build

        ```
        @NonNull public AttributionMeasure build()
        ```
