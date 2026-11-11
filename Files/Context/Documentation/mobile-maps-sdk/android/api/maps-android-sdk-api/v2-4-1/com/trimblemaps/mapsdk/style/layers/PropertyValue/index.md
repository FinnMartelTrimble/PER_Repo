---
title: "Class PropertyValue<T>"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/PropertyValue.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:28.258Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class PropertyValue<T>

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.layers.PropertyValue<T>

-   **Direct Known Subclasses:** `[LayoutPropertyValue](../LayoutPropertyValue/index.md)`, `[PaintPropertyValue](../PaintPropertyValue/index.md)`

* * *

public class PropertyValue<T> extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Properties for Layer

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[name](./index.md#name)` |   |
    | `final [T](./index.md)` | `[value](./index.md#value)` |   |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[PropertyValue](./index.md#%3Cinit%3E\(java.lang.String,T\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name, [T](./index.md) value)` |
    Not part of the public API.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |   |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[getColorInt](./index.md#getColorInt\(\))()` |
    Get the color int value of the property if the value is a color.

     |
    | `[Expression](../../expressions/Expression/index.md)` | `[getExpression](./index.md#getExpression\(\))()` |

    Get the expression of the property.

     |
    | `[T](./index.md)` | `[getValue](./index.md#getValue\(\))()` |

    Get the value of the property.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |   |
    | `boolean` | `[isExpression](./index.md#isExpression\(\))()` |

    Returns if this is a expression.

     |
    | `boolean` | `[isNull](./index.md#isNull\(\))()` |

    Returns if this is null

     |
    | `boolean` | `[isValue](./index.md#isValue\(\))()` |

    Returns if this is a value.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[toString](./index.md#toString\(\))()` |

    Get the string representation of a property value.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### name

        ```
        @NonNull public final String name
        ```

    -   ### value

        ```
        public final T value
        ```

-   ## Constructor Details

    -   ### PropertyValue

        ```
        public PropertyValue(@NonNull String name, T value)
        ```

        Not part of the public API.

        -   **Parameters:** `name` - the property name
        -   **See Also:**
            -   [`for construction of PropertyValues`](../PropertyFactory/index.md)

-   ## Method Details

    -   ### isNull

        ```
        public boolean isNull()
        ```

        Returns if this is null

        -   **Returns:** true if this is null, false if not

    -   ### isExpression

        ```
        public boolean isExpression()
        ```

        Returns if this is a expression.

        -   **Returns:** true if this is a expression, false if not

    -   ### getExpression

        ```
        @Nullable public Expression getExpression()
        ```

        Get the expression of the property.

        -   **Returns:** the property expression

    -   ### isValue

        ```
        public boolean isValue()
        ```

        Returns if this is a value.

        -   **Returns:** true if is a value, false if not

    -   ### getValue

        ```
        @Nullable public T getValue()
        ```

        Get the value of the property.

        -   **Returns:** the property value

    -   ### getColorInt

        ```
        @ColorInt @Nullable public Integer getColorInt()
        ```

        Get the color int value of the property if the value is a color.

        -   **Returns:** the color int value of the property, null if not a color value

    -   ### toString

        ```
        public String toString()
        ```

        Get the string representation of a property value.

        -   **Overrides:** `[toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Returns:** the string representation

    -   ### equals

        ```
        public boolean equals(Object o)
        ```

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### hashCode

        ```
        public int hashCode()
        ```

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
