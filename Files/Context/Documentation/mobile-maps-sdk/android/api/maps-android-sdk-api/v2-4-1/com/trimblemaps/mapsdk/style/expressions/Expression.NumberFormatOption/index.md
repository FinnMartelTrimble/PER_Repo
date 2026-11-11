---
title: "Class Expression.NumberFormatOption"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/expressions/Expression.NumberFormatOption.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:01.803Z"
---
Package [com.trimblemaps.mapsdk.style.expressions](../package-summary/index.md)

# Class Expression.NumberFormatOption

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.expressions.Expression.NumberFormatOption

-   **Enclosing class:** [Expression](../Expression/index.md)

* * *

public static class Expression.NumberFormatOption extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Holds format options used in a [`Expression.numberFormat(Number, NumberFormatOption...)`](../Expression/index.md#numberFormat\(java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression.NumberFormatOption...\)) expression.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static [Expression.NumberFormatOption](./index.md)` | `[currency](./index.md#currency\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../Expression/index.md) string)` |
    Number formatting option for specifying the currency to use, an ISO 4217 code.

     |
    | `static [Expression.NumberFormatOption](./index.md)` | `[currency](./index.md#currency\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") string)` |

    Number formatting options for specifying the currency to use, an ISO 4217 code.

     |
    | `static [Expression.NumberFormatOption](./index.md)` | `[locale](./index.md#locale\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../Expression/index.md) string)` |

    Number formatting option for specifying the locale to use, as a BCP 47 language tag.

     |
    | `static [Expression.NumberFormatOption](./index.md)` | `[locale](./index.md#locale\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") string)` |

    Number formatting option for specifying the locale to use, as a BCP 47 language tag.

     |
    | `static [Expression.NumberFormatOption](./index.md)` | `[maxFractionDigits](./index.md#maxFractionDigits\(int\))(int number)` |

    Number formatting options for specifying the maximum fraction digits to include.

     |
    | `static [Expression.NumberFormatOption](./index.md)` | `[maxFractionDigits](./index.md#maxFractionDigits\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../Expression/index.md) number)` |

    Number formatting options for specifying the maximum fraction digits to include.

     |
    | `static [Expression.NumberFormatOption](./index.md)` | `[minFractionDigits](./index.md#minFractionDigits\(int\))(int number)` |

    Number formatting options for specifying the minimum fraction digits to include.

     |
    | `static [Expression.NumberFormatOption](./index.md)` | `[minFractionDigits](./index.md#minFractionDigits\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../Expression/index.md) number)` |

    Number formatting options for specifying the minimum fraction digits to include.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### locale

        ```
        @NonNull public static Expression.NumberFormatOption locale(@NonNull Expression string)
        ```

        Number formatting option for specifying the locale to use, as a BCP 47 language tag.

        -   **Parameters:** `string` - the locale to use while performing number formatting
        -   **Returns:** number format option

    -   ### locale

        ```
        @NonNull public static Expression.NumberFormatOption locale(@NonNull String string)
        ```

        Number formatting option for specifying the locale to use, as a BCP 47 language tag.

        -   **Parameters:** `string` - the locale to use while performing number formatting
        -   **Returns:** number format option

    -   ### currency

        ```
        @NonNull public static Expression.NumberFormatOption currency(@NonNull Expression string)
        ```

        Number formatting option for specifying the currency to use, an ISO 4217 code.

        -   **Parameters:** `string` - the currency to use while performing number formatting
        -   **Returns:** number format option

    -   ### currency

        ```
        @NonNull public static Expression.NumberFormatOption currency(@NonNull String string)
        ```

        Number formatting options for specifying the currency to use, an ISO 4217 code.

        -   **Parameters:** `string` - the currency to use while performing number formatting
        -   **Returns:** number format option

    -   ### minFractionDigits

        ```
        @NonNull public static Expression.NumberFormatOption minFractionDigits(@NonNull Expression number)
        ```

        Number formatting options for specifying the minimum fraction digits to include.

        -   **Parameters:** `number` - the amount of minimum fraction digits to include
        -   **Returns:** number format option

    -   ### minFractionDigits

        ```
        @NonNull public static Expression.NumberFormatOption minFractionDigits(int number)
        ```

        Number formatting options for specifying the minimum fraction digits to include.

        -   **Parameters:** `number` - the amount of minimum fraction digits to include
        -   **Returns:** number format option

    -   ### maxFractionDigits

        ```
        @NonNull public static Expression.NumberFormatOption maxFractionDigits(@NonNull Expression number)
        ```

        Number formatting options for specifying the maximum fraction digits to include.

        -   **Parameters:** `number` - the amount of minimum fraction digits to include
        -   **Returns:** number format option

    -   ### maxFractionDigits

        ```
        @NonNull public static Expression.NumberFormatOption maxFractionDigits(@NonNull int number)
        ```

        Number formatting options for specifying the maximum fraction digits to include.

        -   **Parameters:** `number` - the amount of minimum fraction digits to include
        -   **Returns:** number format option
