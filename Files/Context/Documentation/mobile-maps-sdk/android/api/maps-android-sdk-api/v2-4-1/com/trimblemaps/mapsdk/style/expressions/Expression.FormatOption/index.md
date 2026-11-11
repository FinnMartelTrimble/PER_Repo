---
title: "Class Expression.FormatOption"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/expressions/Expression.FormatOption.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:00.554Z"
---
Package [com.trimblemaps.mapsdk.style.expressions](../package-summary/index.md)

# Class Expression.FormatOption

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.expressions.Expression.FormatOption

-   **Enclosing class:** [Expression](../Expression/index.md)

* * *

public static class Expression.FormatOption extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Holds format options used in a [`Expression.formatEntry(Expression, FormatOption...)`](../Expression/index.md#formatEntry\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression.FormatOption...\)) that builds a [`Expression.format(FormatEntry...)`](../Expression/index.md#format\(com.trimblemaps.mapsdk.style.expressions.Expression.FormatEntry...\)) expression.

If an option is not set, it defaults to the base value defined for the symbol.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static [Expression.FormatOption](./index.md)` | `[formatFontScale](./index.md#formatFontScale\(double\))(double scale)` |
    If set, the font-scale argument specifies a scaling factor relative to the text-size specified in the root layout properties.

     |
    | `static [Expression.FormatOption](./index.md)` | `[formatFontScale](./index.md#formatFontScale\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../Expression/index.md) expression)` |

    If set, the font-scale argument specifies a scaling factor relative to the text-size specified in the root layout properties.

     |
    | `static [Expression.FormatOption](./index.md)` | `[formatTextColor](./index.md#formatTextColor\(int\))(int color)` |

    If set, the text-color argument overrides the color specified by the root paint properties.

     |
    | `static [Expression.FormatOption](./index.md)` | `[formatTextColor](./index.md#formatTextColor\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../Expression/index.md) expression)` |

    If set, the text-color argument overrides the color specified by the root paint properties.

     |
    | `static [Expression.FormatOption](./index.md)` | `[formatTextFont](./index.md#formatTextFont\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../Expression/index.md) expression)` |

    If set, the text-font argument overrides the font specified by the root layout properties.

     |
    | `static [Expression.FormatOption](./index.md)` | `[formatTextFont](./index.md#formatTextFont\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] fontStack)` |

    If set, the text-font argument overrides the font specified by the root layout properties.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### formatFontScale

        ```
        @NonNull public static Expression.FormatOption formatFontScale(@NonNull Expression expression)
        ```

        If set, the font-scale argument specifies a scaling factor relative to the text-size specified in the root layout properties.

        "font-scale" is required to be of a resulting type number.

        -   **Parameters:** `expression` - expression
        -   **Returns:** format option

    -   ### formatFontScale

        ```
        @NonNull public static Expression.FormatOption formatFontScale(double scale)
        ```

        If set, the font-scale argument specifies a scaling factor relative to the text-size specified in the root layout properties.

        "font-scale" is required to be of a resulting type number.

        -   **Parameters:** `scale` - value
        -   **Returns:** format option

    -   ### formatTextFont

        ```
        @NonNull public static Expression.FormatOption formatTextFont(@NonNull Expression expression)
        ```

        If set, the text-font argument overrides the font specified by the root layout properties.

        "text-font" is required to be a literal array.

        The requested font stack has to be a part of the used style. For more information see [the documentation](https://www.mapbox.com/help/define-font-stack/).

        -   **Parameters:** `expression` - expression
        -   **Returns:** format option

    -   ### formatTextFont

        ```
        @NonNull public static Expression.FormatOption formatTextFont(@NonNull String[] fontStack)
        ```

        If set, the text-font argument overrides the font specified by the root layout properties.

        "text-font" is required to be a literal array.

        The requested font stack has to be a part of the used style. For more information see [the documentation](https://www.mapbox.com/help/define-font-stack/).

        -   **Parameters:** `fontStack` - value
        -   **Returns:** format option

    -   ### formatTextColor

        ```
        @NonNull public static Expression.FormatOption formatTextColor(@NonNull Expression expression)
        ```

        If set, the text-color argument overrides the color specified by the root paint properties.

        -   **Parameters:** `expression` - expression
        -   **Returns:** format option

    -   ### formatTextColor

        ```
        @NonNull public static Expression.FormatOption formatTextColor(@ColorInt int color)
        ```

        If set, the text-color argument overrides the color specified by the root paint properties.

        -   **Parameters:** `color` - value
        -   **Returns:** format option
