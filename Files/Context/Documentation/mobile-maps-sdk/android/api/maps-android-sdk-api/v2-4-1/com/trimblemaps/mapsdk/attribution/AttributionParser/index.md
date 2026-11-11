---
title: "Class AttributionParser"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/attribution/AttributionParser.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:09.262Z"
---
Package [com.trimblemaps.mapsdk.attribution](../package-summary/index.md)

# Class AttributionParser

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.attribution.AttributionParser

* * *

public class AttributionParser extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Responsible for parsing attribution data coming from Sources and MapSnapshot.

Exposes multiple configuration options to manipulate data being parsed. Use the Options object to build these configurations.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static class`  | `[AttributionParser.Options](../AttributionParser.Options/index.md)` |
    Builder to configure using an AttributionParser.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[createAttributionString](./index.md#createAttributionString\(\))()` |
    Get parsed attribution string.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[createAttributionString](./index.md#createAttributionString\(boolean\))(boolean shortenedOutput)` |

    Get parsed attribution string.

     |
    | `[Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html "class or interface in java.util")<[Attribution](../Attribution/index.md)>` | `[getAttributions](./index.md#getAttributions\(\))()` |

    Get parsed attributions.

     |
    | `protected void` | `[parse](./index.md#parse\(\))()` |

    Main attribution for configuration

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getAttributions

        ```
        @NonNull public Set<Attribution> getAttributions()
        ```

        Get parsed attributions.

        -   **Returns:** the attributions

    -   ### createAttributionString

        ```
        @NonNull public String createAttributionString()
        ```

        Get parsed attribution string.

        -   **Returns:** the parsed attribution string

    -   ### createAttributionString

        ```
        @NonNull public String createAttributionString(boolean shortenedOutput)
        ```

        Get parsed attribution string.

        -   **Parameters:** `shortenedOutput` - if attribution string should contain shortened output
        -   **Returns:** the parsed attribution string

    -   ### parse

        ```
        protected void parse()
        ```

        Main attribution for configuration
