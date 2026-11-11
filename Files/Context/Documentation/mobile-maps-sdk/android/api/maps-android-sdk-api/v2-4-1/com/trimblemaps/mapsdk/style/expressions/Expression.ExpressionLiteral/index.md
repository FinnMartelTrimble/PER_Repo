---
title: "Class Expression.ExpressionLiteral"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/expressions/Expression.ExpressionLiteral.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:59.428Z"
---
Package [com.trimblemaps.mapsdk.style.expressions](../package-summary/index.md)

# Class Expression.ExpressionLiteral

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.expressions.Expression](../Expression/index.md)

com.trimblemaps.mapsdk.style.expressions.Expression.ExpressionLiteral

-   **Enclosing class:** [Expression](../Expression/index.md)

* * *

public static class Expression.ExpressionLiteral extends [Expression](../Expression/index.md)

ExpressionLiteral wraps an object to be used as a literal in an expression.

ExpressionLiteral is created with [`Expression.literal(Number)`](../Expression/index.md#literal\(java.lang.Object\)), [`Expression.literal(boolean)`](../Expression/index.md#literal\(boolean\)), [`Expression.literal(String)`](../Expression/index.md#literal\(java.lang.Object\)) and [`Expression.literal(Object)`](../Expression/index.md#literal\(java.lang.Object\)).

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from class com.trimblemaps.mapsdk.style.expressions.[Expression](../Expression/index.md)

    `[Expression.Array](../Expression.Array/index.md), [Expression.Converter](../Expression.Converter/index.md), [Expression.ExpressionLiteral](./index.md), [Expression.FormatEntry](../Expression.FormatEntry/index.md), [Expression.FormatOption](../Expression.FormatOption/index.md), [Expression.Interpolator](../Expression.Interpolator/index.md), [Expression.NumberFormatOption](../Expression.NumberFormatOption/index.md), [Expression.Stop](../Expression.Stop/index.md)`

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `protected [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")` | `[literal](./index.md#literal)` |   |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[ExpressionLiteral](./index.md#%3Cinit%3E\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") object)` |
    Create an expression literal.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |
    Indicates whether some other object is "equal to" this one.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |

    Returns a hash code value for the expression literal.

     |
    | `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")[]` | `[toArray](./index.md#toArray\(\))()` |

    Converts the expression to Object array representation.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[toString](./index.md#toString\(\))()` |

    Returns a string representation of the expression literal.

     |
    | `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")` | `[toValue](./index.md#toValue\(\))()` |

    Get the literal object.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.expressions.[Expression](../Expression/index.md)

    `[abs](../Expression/index.md#abs\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [abs](../Expression/index.md#abs\(java.lang.Number\)), [accumulated](../Expression/index.md#accumulated\(\)), [acos](../Expression/index.md#acos\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [acos](../Expression/index.md#acos\(java.lang.Number\)), [all](../Expression/index.md#all\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [any](../Expression/index.md#any\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [array](../Expression/index.md#array\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [asin](../Expression/index.md#asin\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [asin](../Expression/index.md#asin\(java.lang.Number\)), [at](../Expression/index.md#at\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [at](../Expression/index.md#at\(java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression\)), [atan](../Expression/index.md#atan\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [atan](../Expression/index.md#atan\(java.lang.Number\)), [bool](../Expression/index.md#bool\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [ceil](../Expression/index.md#ceil\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [ceil](../Expression/index.md#ceil\(java.lang.Number\)), [coalesce](../Expression/index.md#coalesce\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [collator](../Expression/index.md#collator\(boolean,boolean\)), [collator](../Expression/index.md#collator\(boolean,boolean,java.util.Locale\)), [collator](../Expression/index.md#collator\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [collator](../Expression/index.md#collator\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [color](../Expression/index.md#color\(int\)), [concat](../Expression/index.md#concat\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [concat](../Expression/index.md#concat\(java.lang.String...\)), [cos](../Expression/index.md#cos\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [cos](../Expression/index.md#cos\(java.lang.Number\)), [cubicBezier](../Expression/index.md#cubicBezier\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [cubicBezier](../Expression/index.md#cubicBezier\(java.lang.Number,java.lang.Number,java.lang.Number,java.lang.Number\)), [distance](../Expression/index.md#distance\(com.trimblemaps.geojson.GeoJson\)), [division](../Expression/index.md#division\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [division](../Expression/index.md#division\(java.lang.Number,java.lang.Number\)), [downcase](../Expression/index.md#downcase\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [downcase](../Expression/index.md#downcase\(java.lang.String\)), [e](../Expression/index.md#e\(\)), [eq](../Expression/index.md#eq\(com.trimblemaps.mapsdk.style.expressions.Expression,boolean\)), [eq](../Expression/index.md#eq\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [eq](../Expression/index.md#eq\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [eq](../Expression/index.md#eq\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.Number\)), [eq](../Expression/index.md#eq\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String\)), [eq](../Expression/index.md#eq\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [exponential](../Expression/index.md#exponential\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [exponential](../Expression/index.md#exponential\(java.lang.Number\)), [floor](../Expression/index.md#floor\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [floor](../Expression/index.md#floor\(java.lang.Number\)), [format](../Expression/index.md#format\(com.trimblemaps.mapsdk.style.expressions.Expression.FormatEntry...\)), [formatEntry](../Expression/index.md#formatEntry\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [formatEntry](../Expression/index.md#formatEntry\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression.FormatOption...\)), [formatEntry](../Expression/index.md#formatEntry\(java.lang.String\)), [formatEntry](../Expression/index.md#formatEntry\(java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression.FormatOption...\)), [geometryType](../Expression/index.md#geometryType\(\)), [get](../Expression/index.md#get\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [get](../Expression/index.md#get\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [get](../Expression/index.md#get\(java.lang.String\)), [get](../Expression/index.md#get\(java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [gt](../Expression/index.md#gt\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [gt](../Expression/index.md#gt\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [gt](../Expression/index.md#gt\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.Number\)), [gt](../Expression/index.md#gt\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String\)), [gt](../Expression/index.md#gt\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [gte](../Expression/index.md#gte\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [gte](../Expression/index.md#gte\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [gte](../Expression/index.md#gte\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.Number\)), [gte](../Expression/index.md#gte\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String\)), [gte](../Expression/index.md#gte\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [has](../Expression/index.md#has\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [has](../Expression/index.md#has\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [has](../Expression/index.md#has\(java.lang.String\)), [has](../Expression/index.md#has\(java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [heatmapDensity](../Expression/index.md#heatmapDensity\(\)), [id](../Expression/index.md#id\(\)), [image](../Expression/index.md#image\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [in](../Expression/index.md#in\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [in](../Expression/index.md#in\(java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression\)), [in](../Expression/index.md#in\(java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [indexOf](../Expression/index.md#indexOf\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [indexOf](../Expression/index.md#indexOf\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [interpolate](../Expression/index.md#interpolate\(com.trimblemaps.mapsdk.style.expressions.Expression.Interpolator,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression...\)), [interpolate](../Expression/index.md#interpolate\(com.trimblemaps.mapsdk.style.expressions.Expression.Interpolator,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression.Stop...\)), [isSupportedScript](../Expression/index.md#isSupportedScript\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [isSupportedScript](../Expression/index.md#isSupportedScript\(java.lang.String\)), [length](../Expression/index.md#length\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [length](../Expression/index.md#length\(java.lang.String\)), [let](../Expression/index.md#let\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [linear](../Expression/index.md#linear\(\)), [lineProgress](../Expression/index.md#lineProgress\(\)), [literal](../Expression/index.md#literal\(boolean\)), [literal](../Expression/index.md#literal\(java.lang.Number\)), [literal](../Expression/index.md#literal\(java.lang.Object\)), [literal](../Expression/index.md#literal\(java.lang.Object%5B%5D\)), [literal](../Expression/index.md#literal\(java.lang.String\)), [ln](../Expression/index.md#ln\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [ln](../Expression/index.md#ln\(java.lang.Number\)), [ln2](../Expression/index.md#ln2\(\)), [log10](../Expression/index.md#log10\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [log10](../Expression/index.md#log10\(java.lang.Number\)), [log2](../Expression/index.md#log2\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [log2](../Expression/index.md#log2\(java.lang.Number\)), [lt](../Expression/index.md#lt\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [lt](../Expression/index.md#lt\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [lt](../Expression/index.md#lt\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.Number\)), [lt](../Expression/index.md#lt\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String\)), [lt](../Expression/index.md#lt\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [lte](../Expression/index.md#lte\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [lte](../Expression/index.md#lte\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [lte](../Expression/index.md#lte\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.Number\)), [lte](../Expression/index.md#lte\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String\)), [lte](../Expression/index.md#lte\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [match](../Expression/index.md#match\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [match](../Expression/index.md#match\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression.Stop...\)), [max](../Expression/index.md#max\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [max](../Expression/index.md#max\(java.lang.Number...\)), [min](../Expression/index.md#min\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [min](../Expression/index.md#min\(java.lang.Number...\)), [mod](../Expression/index.md#mod\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [mod](../Expression/index.md#mod\(java.lang.Number,java.lang.Number\)), [neq](../Expression/index.md#neq\(com.trimblemaps.mapsdk.style.expressions.Expression,boolean\)), [neq](../Expression/index.md#neq\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [neq](../Expression/index.md#neq\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [neq](../Expression/index.md#neq\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.Number\)), [neq](../Expression/index.md#neq\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String\)), [neq](../Expression/index.md#neq\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.String,com.trimblemaps.mapsdk.style.expressions.Expression\)), [not](../Expression/index.md#not\(boolean\)), [not](../Expression/index.md#not\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [number](../Expression/index.md#number\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [numberFormat](../Expression/index.md#numberFormat\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression.NumberFormatOption...\)), [numberFormat](../Expression/index.md#numberFormat\(java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression.NumberFormatOption...\)), [object](../Expression/index.md#object\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [pi](../Expression/index.md#pi\(\)), [pow](../Expression/index.md#pow\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [pow](../Expression/index.md#pow\(java.lang.Number,java.lang.Number\)), [product](../Expression/index.md#product\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [product](../Expression/index.md#product\(java.lang.Number...\)), [properties](../Expression/index.md#properties\(\)), [raw](../Expression/index.md#raw\(java.lang.String\)), [resolvedLocale](../Expression/index.md#resolvedLocale\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [rgb](../Expression/index.md#rgb\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [rgb](../Expression/index.md#rgb\(java.lang.Number,java.lang.Number,java.lang.Number\)), [rgba](../Expression/index.md#rgba\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [rgba](../Expression/index.md#rgba\(java.lang.Number,java.lang.Number,java.lang.Number,java.lang.Number\)), [round](../Expression/index.md#round\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [round](../Expression/index.md#round\(java.lang.Number\)), [sin](../Expression/index.md#sin\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [sin](../Expression/index.md#sin\(java.lang.Number\)), [slice](../Expression/index.md#slice\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [slice](../Expression/index.md#slice\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [sqrt](../Expression/index.md#sqrt\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [sqrt](../Expression/index.md#sqrt\(java.lang.Number\)), [step](../Expression/index.md#step\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression...\)), [step](../Expression/index.md#step\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression.Stop...\)), [step](../Expression/index.md#step\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression...\)), [step](../Expression/index.md#step\(com.trimblemaps.mapsdk.style.expressions.Expression,java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression.Stop...\)), [step](../Expression/index.md#step\(java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression...\)), [step](../Expression/index.md#step\(java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression.Stop...\)), [step](../Expression/index.md#step\(java.lang.Number,java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression...\)), [step](../Expression/index.md#step\(java.lang.Number,java.lang.Number,com.trimblemaps.mapsdk.style.expressions.Expression.Stop...\)), [stop](../Expression/index.md#stop\(java.lang.Object,java.lang.Object\)), [string](../Expression/index.md#string\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [subtract](../Expression/index.md#subtract\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [subtract](../Expression/index.md#subtract\(com.trimblemaps.mapsdk.style.expressions.Expression,com.trimblemaps.mapsdk.style.expressions.Expression\)), [subtract](../Expression/index.md#subtract\(java.lang.Number\)), [subtract](../Expression/index.md#subtract\(java.lang.Number,java.lang.Number\)), [sum](../Expression/index.md#sum\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [sum](../Expression/index.md#sum\(java.lang.Number...\)), [switchCase](../Expression/index.md#switchCase\(com.trimblemaps.mapsdk.style.expressions.Expression...\)), [tan](../Expression/index.md#tan\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [tan](../Expression/index.md#tan\(java.lang.Number\)), [toBool](../Expression/index.md#toBool\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [toColor](../Expression/index.md#toColor\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [toNumber](../Expression/index.md#toNumber\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [toRgba](../Expression/index.md#toRgba\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [toString](../Expression/index.md#toString\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [typeOf](../Expression/index.md#typeOf\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [upcase](../Expression/index.md#upcase\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [upcase](../Expression/index.md#upcase\(java.lang.String\)), [var](../Expression/index.md#var\(com.trimblemaps.mapsdk.style.expressions.Expression\)), [var](../Expression/index.md#var\(java.lang.String\)), [within](../Expression/index.md#within\(com.trimblemaps.geojson.Polygon\)), [zoom](../Expression/index.md#zoom\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### literal

        ```
        protected Object literal
        ```

-   ## Constructor Details

    -   ### ExpressionLiteral

        ```
        public ExpressionLiteral(@NonNull Object object)
        ```

        Create an expression literal.

        -   **Parameters:** `object` - the object to be treated as literal

-   ## Method Details

    -   ### toValue

        ```
        public Object toValue()
        ```

        Get the literal object.

        -   **Returns:** the literal object

    -   ### toArray

        ```
        @NonNull public Object[] toArray()
        ```

        Description copied from class: `[Expression](../Expression/index.md#toArray\(\))`

        Converts the expression to Object array representation.

        The output will later be converted to a JSON Object array.

        -   **Overrides:** `[toArray](../Expression/index.md#toArray\(\))` in class `[Expression](../Expression/index.md)`
        -   **Returns:** the converted object array expression

    -   ### toString

        ```
        public String toString()
        ```

        Returns a string representation of the expression literal.

        -   **Overrides:** `[toString](../Expression/index.md#toString\(\))` in class `[Expression](../Expression/index.md)`
        -   **Returns:** a string representation of the object.

    -   ### equals

        ```
        public boolean equals(@Nullable Object o)
        ```

        Indicates whether some other object is "equal to" this one.

        -   **Overrides:** `[equals](../Expression/index.md#equals\(java.lang.Object\))` in class `[Expression](../Expression/index.md)`
        -   **Parameters:** `o` - the other object
        -   **Returns:** true if equal, false if not

    -   ### hashCode

        ```
        public int hashCode()
        ```

        Returns a hash code value for the expression literal.

        -   **Overrides:** `[hashCode](../Expression/index.md#hashCode\(\))` in class `[Expression](../Expression/index.md)`
        -   **Returns:** a hash code value for this expression literal
