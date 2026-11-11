---
title: "Class ColorUtils"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/ColorUtils.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:41.165Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class ColorUtils

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.utils.ColorUtils

* * *

public class ColorUtils extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Color utility class.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[ColorUtils](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static float[]` | `[colorToGlRgbaArray](./index.md#colorToGlRgbaArray\(int\))(int color)` |
    Converts Android color int to GL rgba float array.

     |
    | `static float[]` | `[colorToRgbaArray](./index.md#colorToRgbaArray\(int\))(int color)` |

    Converts Android color int to rgba float array.

     |
    | `static [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[colorToRgbaString](./index.md#colorToRgbaString\(int\))(int color)` |

    Converts Android color int to "rbga(r, g, b, a)" String equivalent.

     |
    | `static int` | `[getAccentColor](./index.md#getAccentColor\(android.content.Context\))(android.content.Context context)` |

    Returns a color integer associated as accent color from a theme based on a Context.

     |
    | `static int` | `[getPrimaryColor](./index.md#getPrimaryColor\(android.content.Context\))(android.content.Context context)` |

    Returns a color integer associated as primary color from a theme based on a Context.

     |
    | `static int` | `[getPrimaryDarkColor](./index.md#getPrimaryDarkColor\(android.content.Context\))(android.content.Context context)` |

    Returns a color integer associated as primary dark color from a theme based on a Context.

     |
    | `static android.content.res.ColorStateList` | `[getSelector](./index.md#getSelector\(int\))(int color)` |

    Returns a color state list associated with a theme based on a Context.

     |
    | `static int` | `[rgbaToColor](./index.md#rgbaToColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)` |

    Convert an rgba string to a Color int.

     |
    | `static void` | `[setTintList](./index.md#setTintList\(android.widget.ImageView,int\))(android.widget.ImageView imageView, int tintColor)` |

    Set a color tint list to the Drawable of an ImageView.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### ColorUtils

        ```
        public ColorUtils()
        ```

-   ## Method Details

    -   ### getPrimaryColor

        ```
        @ColorInt public static int getPrimaryColor(@NonNull android.content.Context context)
        ```

        Returns a color integer associated as primary color from a theme based on a Context.

        -   **Parameters:** `context` - The context used to style the color attributes.
        -   **Returns:** The primary color value of current theme in the form 0xAARRGGBB.

    -   ### getPrimaryDarkColor

        ```
        @ColorInt public static int getPrimaryDarkColor(@NonNull android.content.Context context)
        ```

        Returns a color integer associated as primary dark color from a theme based on a Context.

        -   **Parameters:** `context` - The context used to style the color attributes.
        -   **Returns:** The primary dark color value of current theme in the form 0xAARRGGBB.

    -   ### getAccentColor

        ```
        @ColorInt public static int getAccentColor(@NonNull android.content.Context context)
        ```

        Returns a color integer associated as accent color from a theme based on a Context.

        -   **Parameters:** `context` - The context used to style the color attributes.
        -   **Returns:** The accent color value of current theme in the form 0xAARRGGBB.

    -   ### getSelector

        ```
        @NonNull public static android.content.res.ColorStateList getSelector(@ColorInt int color)
        ```

        Returns a color state list associated with a theme based on a Context.

        -   **Parameters:** `color` - The color used for tinting.
        -   **Returns:** A ColorStateList object containing the primary color of a theme

    -   ### setTintList

        ```
        public static void setTintList(@NonNull android.widget.ImageView imageView, @ColorInt int tintColor)
        ```

        Set a color tint list to the Drawable of an ImageView.

        -   **Parameters:** `imageView` - The view to set the default tint list.

    -   ### rgbaToColor

        ```
        @ColorInt public static int rgbaToColor(@NonNull String value)
        ```

        Convert an rgba string to a Color int.

        R, G, B color components have to be in the \[0-255\] range, while alpha has to be in the \[0.0-1.0\] range. For example: "rgba(255, 128, 0, 0.7)".

        -   **Parameters:** `value` - the String representation of rgba
        -   **Returns:** the int representation of rgba
        -   **Throws:** `[ConversionException](../../exceptions/ConversionException/index.md)` - on illegal input

    -   ### colorToRgbaString

        ```
        public static String colorToRgbaString(@ColorInt int color)
        ```

        Converts Android color int to "rbga(r, g, b, a)" String equivalent.

        Alpha value will be converted from 0-255 range to 0-1.

        -   **Parameters:** `color` - Android color int
        -   **Returns:** String rgba color

    -   ### colorToRgbaArray

        ```
        public static float[] colorToRgbaArray(@ColorInt int color)
        ```

        Converts Android color int to rgba float array.

        Returned RGB values range from 0 to 255. Alpha value ranges from 0-1.

        -   **Parameters:** `color` - Android color int
        -   **Returns:** float rgba array, rgb values range from 0-255, alpha from 0-1

    -   ### colorToGlRgbaArray

        ```
        public static float[] colorToGlRgbaArray(@ColorInt int color)
        ```

        Converts Android color int to GL rgba float array.

        Returned values range from 0-1.

        -   **Parameters:** `color` - Android color int
        -   **Returns:** float rgba array, values range from 0 to 1
