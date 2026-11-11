---
title: "Class FormattedSection"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/types/FormattedSection.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:34.708Z"
---
Package [com.trimblemaps.mapsdk.style.types](../package-summary/index.md)

# Class FormattedSection

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.types.FormattedSection

* * *

public class FormattedSection extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

A component of the `Formatted`.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[FormattedSection](./index.md#%3Cinit%3E\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") text)` |
    Creates a formatted section.

     |
    | `[FormattedSection](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") text, [Number](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Number.html "class or interface in java.lang") fontScale)` |

    Deprecated.

    use [`FormattedSection(String)`](./index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

     |
    | `[FormattedSection](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") text, [Number](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Number.html "class or interface in java.lang") fontScale, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] fontStack)` |

    Deprecated.

    use [`FormattedSection(String)`](./index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

     |
    | `[FormattedSection](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") text, [Number](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Number.html "class or interface in java.lang") fontScale, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] fontStack, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textColor)` |

    Creates a formatted section.

     |
    | `[FormattedSection](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") text, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] fontStack)` |

    Deprecated.

    use [`FormattedSection(String)`](./index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |   |
    | `[Number](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Number.html "class or interface in java.lang")` | `[getFontScale](./index.md#getFontScale\(\))()` |
    Returns displayed text's font scale.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]` | `[getFontStack](./index.md#getFontStack\(\))()` |

    Returns the font stack with main and fallback fonts.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getText](./index.md#getText\(\))()` |

    Returns the displayed text.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getTextColor](./index.md#getTextColor\(\))()` |

    Returns the text color.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |   |
    | `void` | `[setFontScale](./index.md#setFontScale\(java.lang.Number\))([Number](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Number.html "class or interface in java.lang") fontScale)` |

    Set font scale.

     |
    | `void` | `[setFontStack](./index.md#setFontStack\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] fontStack)` |

    Set main and fallback fonts that are a part of the style.

     |
    | `void` | `[setTextColor](./index.md#setTextColor\(int\))(int textColor)` |

    Set the text color.

     |
    | `void` | `[setTextColor](./index.md#setTextColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textColor)` |

    Set text color.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[toString](./index.md#toString\(\))()` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### FormattedSection

        ```
        public FormattedSection(@NonNull String text)
        ```

        Creates a formatted section.

        -   **Parameters:** `text` - displayed string

    -   ### FormattedSection

        ```
        public FormattedSection(@NonNull String text, @Nullable Number fontScale, @Nullable String[] fontStack, @Nullable String textColor)
        ```

        Creates a formatted section.

        -   **Parameters:** `text` - displayed string

    -   ### FormattedSection

        ```
        @Deprecated public FormattedSection(@NonNull String text, @Nullable Number fontScale, @Nullable String[] fontStack)
        ```

        Deprecated.

        use [`FormattedSection(String)`](./index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

        Creates a formatted section.

        -   **Parameters:** `text` - displayed string

    -   ### FormattedSection

        ```
        @Deprecated public FormattedSection(@NonNull String text, @Nullable Number fontScale)
        ```

        Deprecated.

        use [`FormattedSection(String)`](./index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

        Creates a formatted section.

        -   **Parameters:** `text` - displayed string

    -   ### FormattedSection

        ```
        @Deprecated public FormattedSection(@NonNull String text, @Nullable String[] fontStack)
        ```

        Deprecated.

        use [`FormattedSection(String)`](./index.md#%3Cinit%3E\(java.lang.String\)) and setters or [`FormattedSection(String, Number, String[], String)`](./index.md#%3Cinit%3E\(java.lang.String,java.lang.Number,java.lang.String%5B%5D,java.lang.String\)) instead

        Creates a formatted section.

        -   **Parameters:** `text` - displayed string

-   ## Method Details

    -   ### getText

        ```
        @NonNull public String getText()
        ```

        Returns the displayed text.

        -   **Returns:** text

    -   ### getFontScale

        ```
        @Nullable public Number getFontScale()
        ```

        Returns displayed text's font scale.

        -   **Returns:** font scale

    -   ### getFontStack

        ```
        @Nullable public String[] getFontStack()
        ```

        Returns the font stack with main and fallback fonts.

        -   **Returns:** font stack

    -   ### getTextColor

        ```
        public String getTextColor()
        ```

        Returns the text color.

        -   **Returns:** text color

    -   ### setFontScale

        ```
        public void setFontScale(@Nullable Number fontScale)
        ```

        Set font scale. Setting to null will fall back to style's default settings.

        -   **Parameters:** `fontScale` - fontScale

    -   ### setFontStack

        ```
        public void setFontStack(@Nullable String[] fontStack)
        ```

        Set main and fallback fonts that are a part of the style. Setting null will fall back to style's default settings.

        The requested font stack has to be a part of the used style. For more information see [the documentation](https://www.mapbox.com/help/define-font-stack/).

        -   **Parameters:** `fontStack` - fontStack

    -   ### setTextColor

        ```
        public void setTextColor(@Nullable String textColor)
        ```

        Set text color. Setting to null will fall back to style's default settings. Value of red, green, blue components must range between 0 and 255, an alpha component must range between 0 and 1.

        For more information see [the documentation](https://docs.mapbox.com/mapbox-gl-js/style-spec/#types-color).

        -   **Parameters:** `textColor` - text color

    -   ### setTextColor

        ```
        public void setTextColor(@ColorInt int textColor)
        ```

        Set the text color.

        -   **Parameters:** `textColor` - text color.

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

    -   ### toString

        ```
        public String toString()
        ```

        -   **Overrides:** `[toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
