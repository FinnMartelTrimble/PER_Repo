---
title: "Class BitmapUtils"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/BitmapUtils.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:38.325Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class BitmapUtils

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.utils.BitmapUtils

* * *

public class BitmapUtils extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Utility class for creating bitmaps

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[BitmapUtils](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static android.graphics.Bitmap` | `[createBitmapFromView](./index.md#createBitmapFromView\(android.view.View\))(android.view.View view)` |
    Convert a view to a bitmap.

     |
    | `static boolean` | `[equals](./index.md#equals\(android.graphics.Bitmap,android.graphics.Bitmap\))(android.graphics.Bitmap bitmap, android.graphics.Bitmap other)` |

    Validates if the bytes of a bitmap matches another

     |
    | `static android.graphics.Bitmap` | `[getBitmapFromDrawable](./index.md#getBitmapFromDrawable\(android.graphics.drawable.Drawable\))(android.graphics.drawable.Drawable sourceDrawable)` |

    Extract an underlying bitmap from a drawable

     |
    | `static byte[]` | `[getByteArrayFromDrawable](./index.md#getByteArrayFromDrawable\(android.graphics.drawable.Drawable\))(android.graphics.drawable.Drawable drawable)` |

    Create a byte array out of drawable

     |
    | `static android.graphics.drawable.Drawable` | `[getDrawableFromByteArray](./index.md#getDrawableFromByteArray\(android.content.Context,byte%5B%5D\))(android.content.Context context, byte[] array)` |

    Decode byte array to drawable object

     |
    | `static android.graphics.drawable.Drawable` | `[getDrawableFromRes](./index.md#getDrawableFromRes\(android.content.Context,int\))(android.content.Context context, int drawableRes)` |

    Get a drawable from a resource.

     |
    | `static android.graphics.drawable.Drawable` | `[getDrawableFromRes](./index.md#getDrawableFromRes\(android.content.Context,int,java.lang.Integer\))(android.content.Context context, int drawableRes, [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") tintColor)` |

    Get a tinted drawable from a resource.

     |
    | `static android.graphics.Bitmap` | `[mergeBitmap](./index.md#mergeBitmap\(android.graphics.Bitmap,android.graphics.Bitmap\))(android.graphics.Bitmap background, android.graphics.Bitmap foreground)` |

    Deprecated.

    [`mergeBitmaps(Bitmap, Bitmap)`](./index.md#mergeBitmaps\(android.graphics.Bitmap,android.graphics.Bitmap\)) should be used instead, as it does not shift the input by 10px to the right and bottom.

     |
    | `static android.graphics.Bitmap` | `[mergeBitmap](./index.md#mergeBitmap\(android.graphics.Bitmap,android.graphics.Bitmap,float,float\))(android.graphics.Bitmap background, android.graphics.Bitmap foreground, float left, float top)` |

    Create a bitmap from a background and a foreground bitmap

     |
    | `static android.graphics.Bitmap` | `[mergeBitmaps](./index.md#mergeBitmaps\(android.graphics.Bitmap,android.graphics.Bitmap\))(android.graphics.Bitmap background, android.graphics.Bitmap foreground)` |

    Create a bitmap from a background and a foreground bitmap.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### BitmapUtils

        ```
        public BitmapUtils()
        ```

-   ## Method Details

    -   ### createBitmapFromView

        ```
        public static android.graphics.Bitmap createBitmapFromView(@NonNull android.view.View view)
        ```

        Convert a view to a bitmap.

        -   **Parameters:** `view` - the view to convert
        -   **Returns:** the converted bitmap

    -   ### mergeBitmap

        ```
        @Deprecated public static android.graphics.Bitmap mergeBitmap(@NonNull android.graphics.Bitmap background, @NonNull android.graphics.Bitmap foreground)
        ```

        Deprecated.

        [`mergeBitmaps(Bitmap, Bitmap)`](./index.md#mergeBitmaps\(android.graphics.Bitmap,android.graphics.Bitmap\)) should be used instead, as it does not shift the input by 10px to the right and bottom.

        Create a bitmap from a background and a foreground bitmap. The foreground bitmap will be shifted 10px to the right and 10px to the bottom relative to the background.

        -   **Parameters:** `background` - The bitmap placed in the background
        -   **Returns:** the merged bitmap

    -   ### mergeBitmaps

        ```
        public static android.graphics.Bitmap mergeBitmaps(@NonNull android.graphics.Bitmap background, @NonNull android.graphics.Bitmap foreground)
        ```

        Create a bitmap from a background and a foreground bitmap.

        -   **Parameters:** `background` - The bitmap placed in the background
        -   **Returns:** the merged bitmap

    -   ### mergeBitmap

        ```
        public static android.graphics.Bitmap mergeBitmap(@NonNull android.graphics.Bitmap background, @NonNull android.graphics.Bitmap foreground, float left, float top)
        ```

        Create a bitmap from a background and a foreground bitmap

        -   **Parameters:** `background` - The bitmap placed in the background
        -   **Returns:** the merged bitmap

    -   ### getBitmapFromDrawable

        ```
        @Nullable public static android.graphics.Bitmap getBitmapFromDrawable(@Nullable android.graphics.drawable.Drawable sourceDrawable)
        ```

        Extract an underlying bitmap from a drawable

        -   **Parameters:** `sourceDrawable` - The source drawable
        -   **Returns:** The underlying bitmap

    -   ### getByteArrayFromDrawable

        ```
        @Nullable public static byte[] getByteArrayFromDrawable(@Nullable android.graphics.drawable.Drawable drawable)
        ```

        Create a byte array out of drawable

        -   **Parameters:** `drawable` - The source drawable
        -   **Returns:** The byte array of source drawable

    -   ### getDrawableFromByteArray

        ```
        @Nullable public static android.graphics.drawable.Drawable getDrawableFromByteArray(@NonNull android.content.Context context, @Nullable byte[] array)
        ```

        Decode byte array to drawable object

        -   **Parameters:** `context` - Context to obtain `Resources`
        -   **Returns:** The drawable created from source byte array

    -   ### getDrawableFromRes

        ```
        @Nullable public static android.graphics.drawable.Drawable getDrawableFromRes(@NonNull android.content.Context context, @DrawableRes int drawableRes)
        ```

        Get a drawable from a resource.

        -   **Parameters:** `context` - Context to obtain `Resources`
        -   **Returns:** The drawable created from the resource

    -   ### getDrawableFromRes

        ```
        @Nullable public static android.graphics.drawable.Drawable getDrawableFromRes(@NonNull android.content.Context context, @DrawableRes int drawableRes, @Nullable @ColorInt Integer tintColor)
        ```

        Get a tinted drawable from a resource.

        -   **Parameters:** `context` - Context to obtain `Resources`
        -   **Returns:** The drawable created from the resource

    -   ### equals

        ```
        @VisibleForTesting public static boolean equals(android.graphics.Bitmap bitmap, android.graphics.Bitmap other)
        ```

        Validates if the bytes of a bitmap matches another

        -   **Parameters:** `bitmap` - the bitmap to be compared against
        -   **Returns:** true if equal
