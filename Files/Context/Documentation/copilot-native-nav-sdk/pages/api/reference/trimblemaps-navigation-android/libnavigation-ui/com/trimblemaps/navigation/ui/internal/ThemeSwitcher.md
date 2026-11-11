---
title: "ThemeSwitcher 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/ThemeSwitcher.html"
fetched_at: "2026-11-03T23:58:52.066Z"
---

Package [com.trimblemaps.navigation.ui.internal](./package-summary.md)

## Class ThemeSwitcher

-   **All Implemented Interfaces:**

    * * *

    ```
    public class ThemeSwitcher

    ```

    This class is used to switch theme colors in [NavigationView](../NavigationView.md).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ThemeSwitcher](#ThemeSwitcher\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `static [Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html)` | `[retrieveThemeMapMarker](./ThemeSwitcher.md#retrieveThemeMapMarker\(android.content.Context\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` | Returns a map marker [Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html) based on the current theme setting. |
        | `static int` | `[retrieveAttrResourceId](./ThemeSwitcher.md#retrieveAttrResourceId\(android.content.Context,int,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, int attrId, int defaultResId)` | Looks at current theme and retrieves the resource for the given attrId set in the theme. |
        | `static void` | `[setTheme](./ThemeSwitcher.md#setTheme\(android.content.Context,android.util.AttributeSet\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [AttributeSet](https://developer.android.com/reference/kotlin/android/util/AttributeSet.html) attrs)` | Called in onCreate() to check the UI Mode (day or night) and set the theme colors accordingly. |
        | `static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[retrieveMapStyle](./ThemeSwitcher.md#retrieveMapStyle\(android.content.Context\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ThemeSwitcher

            ```
            ThemeSwitcher()
            ```

    -   ### Method Detail

        -   #### retrieveThemeMapMarker

            ```
            @Nullable() static Bitmap retrieveThemeMapMarker(@NonNull() Context context)
            ```

            Returns a map marker [Bitmap](https://developer.android.com/reference/kotlin/android/graphics/Bitmap.html) based on the current theme setting.

            **Parameters:**

            `context` - to retrieve the drawable for the given resource ID

        -   #### retrieveAttrResourceId

            ```
             static int retrieveAttrResourceId(@NonNull() Context context, int attrId, int defaultResId)
            ```

            Looks at current theme and retrieves the resource for the given attrId set in the theme.

            **Parameters:**

            `context` - to retrieve the resolved attribute

            `attrId` - for the given attribute Id

        -   #### setTheme

            ```
             static void setTheme(@NonNull() Context context, AttributeSet attrs)
            ```

            Called in onCreate() to check the UI Mode (day or night) and set the theme colors accordingly.

            **Parameters:**

            `context` - [NavigationView](../NavigationView.md) where the theme will be set

            `attrs` - holding custom styles if any are set

        -   #### retrieveMapStyle

            ```
            @NonNull() static String retrieveMapStyle(@NonNull() Context context)
            ```
