---
title: "Class AttributionParser.Options"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/attribution/AttributionParser.Options.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:10.143Z"
---
Package [com.trimblemaps.mapsdk.attribution](../package-summary/index.md)

# Class AttributionParser.Options

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.attribution.AttributionParser.Options

-   **Enclosing class:** [AttributionParser](../AttributionParser/index.md)

* * *

public static class AttributionParser.Options extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Builder to configure using an AttributionParser.

AttributionData, set with [`withAttributionData(String...)`](./index.md#withAttributionData\(java.lang.String...\)), is the only required property to build the underlying AttributionParser. Other properties include trimming the copyright sign, hiding attribution as improve this map and TrimbleMaps.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Options](./index.md#%3Cinit%3E\(android.content.Context\))(android.content.Context context)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[AttributionParser](../AttributionParser/index.md)` | `[build](./index.md#build\(\))()` |   |
    | `[AttributionParser.Options](./index.md)` | `[withAttributionData](./index.md#withAttributionData\(java.lang.String...\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")... attributionData)` |   |
    | `[AttributionParser.Options](./index.md)` | `[withCopyrightSign](./index.md#withCopyrightSign\(boolean\))(boolean withCopyrightSign)` |   |
    | `[AttributionParser.Options](./index.md)` | `[withImproveMap](./index.md#withImproveMap\(boolean\))(boolean withImproveMap)` |   |
    | `[AttributionParser.Options](./index.md)` | `[withMapboxAttribution](./index.md#withMapboxAttribution\(boolean\))(boolean withMapboxAttribution)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Options

        ```
        public Options(@NonNull android.content.Context context)
        ```

-   ## Method Details

    -   ### withAttributionData

        ```
        @NonNull public AttributionParser.Options withAttributionData(String... attributionData)
        ```

    -   ### withImproveMap

        ```
        @NonNull public AttributionParser.Options withImproveMap(boolean withImproveMap)
        ```

    -   ### withCopyrightSign

        ```
        @NonNull public AttributionParser.Options withCopyrightSign(boolean withCopyrightSign)
        ```

    -   ### withMapboxAttribution

        ```
        @NonNull public AttributionParser.Options withMapboxAttribution(boolean withMapboxAttribution)
        ```

    -   ### build

        ```
        @NonNull public AttributionParser build()
        ```
