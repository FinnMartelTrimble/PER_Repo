---
title: "Class Expression.Converter"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/expressions/Expression.Converter.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:59.064Z"
---
Package [com.trimblemaps.mapsdk.style.expressions](../package-summary/index.md)

# Class Expression.Converter

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.expressions.Expression.Converter

-   **Enclosing class:** [Expression](../Expression/index.md)

* * *

public static final class Expression.Converter extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Converts a JsonArray or a raw expression to a Java expression.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Converter](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static [Expression](../Expression/index.md)` | `[convert](./index.md#convert\(com.google.gson.JsonArray\))(com.google.gson.JsonArray jsonArray)` |
    Converts a JsonArray to an expression

     |
    | `static [Expression](../Expression/index.md)` | `[convert](./index.md#convert\(com.google.gson.JsonElement\))(com.google.gson.JsonElement jsonElement)` |

    Converts a JsonElement to an expression

     |
    | `static [Expression](../Expression/index.md)` | `[convert](./index.md#convert\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") rawExpression)` |

    Converts a raw expression to a DSL equivalent.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Converter

        ```
        public Converter()
        ```

-   ## Method Details

    -   ### convert

        ```
        public static Expression convert(@NonNull com.google.gson.JsonArray jsonArray)
        ```

        Converts a JsonArray to an expression

        -   **Parameters:** `jsonArray` - the json array to convert
        -   **Returns:** the expression

    -   ### convert

        ```
        public static Expression convert(@NonNull com.google.gson.JsonElement jsonElement)
        ```

        Converts a JsonElement to an expression

        -   **Parameters:** `jsonElement` - the json element to convert
        -   **Returns:** the expression

    -   ### convert

        ```
        public static Expression convert(@NonNull String rawExpression)
        ```

        Converts a raw expression to a DSL equivalent.

        -   **Parameters:** `rawExpression` - the raw expression to convert
        -   **Returns:** the resulting expression
