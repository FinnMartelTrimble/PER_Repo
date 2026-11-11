---
title: "Class IconFactory"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/IconFactory.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:01.008Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class IconFactory

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.annotations.IconFactory

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public final class IconFactory extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Deprecated.

Use TrimbleMaps Annotation Plugin instead instead

Factory for creating Icons from bitmap images.

icon is used to display bitmaps on top of the map using [`Marker`](../Marker/index.md).

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[Icon](../Icon/index.md)` | `[defaultMarker](./index.md#defaultMarker\(\))()` |
    Deprecated.

    Provides an icon using the default marker icon used for [`Marker`](../Marker/index.md).

     |
    | `[Icon](../Icon/index.md)` | `[fromAsset](./index.md#fromAsset\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") assetName)` |

    Deprecated.

    Creates an Icon using the name of a Bitmap image in the assets directory.

     |
    | `[Icon](../Icon/index.md)` | `[fromBitmap](./index.md#fromBitmap\(android.graphics.Bitmap\))(android.graphics.Bitmap bitmap)` |

    Deprecated.

    Creates an icon from a given Bitmap image.

     |
    | `[Icon](../Icon/index.md)` | `[fromFile](./index.md#fromFile\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") fileName)` |

    Deprecated.

    Create an Icon using the name of a Bitmap image file located in the internal storage.

     |
    | `[Icon](../Icon/index.md)` | `[fromPath](./index.md#fromPath\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") absolutePath)` |

    Deprecated.

    Creates an Icon using the absolute file path of a Bitmap image.

     |
    | `[Icon](../Icon/index.md)` | `[fromResource](./index.md#fromResource\(int\))(int resourceId)` |

    Deprecated.

    Creates an icon using the resource ID of a Bitmap image.

     |
    | `static [IconFactory](./index.md)` | `[getInstance](./index.md#getInstance\(android.content.Context\))(android.content.Context context)` |

    Deprecated.

    Get a single instance of IconFactory.

     |
    | `static [Icon](../Icon/index.md)` | `[recreate](./index.md#recreate\(java.lang.String,android.graphics.Bitmap\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconId, android.graphics.Bitmap bitmap)` |

    Deprecated.

    Create an Icon using a previously created icon identifier along with a provided Bitmap.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getInstance

        ```
        public static IconFactory getInstance(@NonNull android.content.Context context)
        ```

        Deprecated.

        Get a single instance of IconFactory.

        -   **Parameters:** `context` - the context to derive the application context from
        -   **Returns:** the single instance of IconFactory

    -   ### fromBitmap

        ```
        public Icon fromBitmap(@NonNull android.graphics.Bitmap bitmap)
        ```

        Deprecated.

        Creates an icon from a given Bitmap image.

        -   **Parameters:** `bitmap` - image used for creating the Icon.
        -   **Returns:** The icon using the given Bitmap image.

    -   ### fromResource

        ```
        public Icon fromResource(@DrawableRes int resourceId)
        ```

        Deprecated.

        Creates an icon using the resource ID of a Bitmap image.

        -   **Parameters:** `resourceId` - The resource ID of a Bitmap image.
        -   **Returns:** The icon that was loaded from the asset or `null` if failed to load.

    -   ### defaultMarker

        ```
        public Icon defaultMarker()
        ```

        Deprecated.

        Provides an icon using the default marker icon used for [`Marker`](../Marker/index.md).

        -   **Returns:** An icon with the default [`Marker`](../Marker/index.md) icon.

    -   ### fromAsset

        ```
        public Icon fromAsset(@NonNull String assetName)
        ```

        Deprecated.

        Creates an Icon using the name of a Bitmap image in the assets directory.

        -   **Parameters:** `assetName` - The name of a Bitmap image in the assets directory.
        -   **Returns:** The Icon that was loaded from the asset or null if failed to load.

    -   ### fromPath

        ```
        public Icon fromPath(@NonNull String absolutePath)
        ```

        Deprecated.

        Creates an Icon using the absolute file path of a Bitmap image.

        -   **Parameters:** `absolutePath` - The absolute path of the Bitmap image.
        -   **Returns:** The Icon that was loaded from the absolute path or null if failed to load.

    -   ### fromFile

        ```
        public Icon fromFile(@NonNull String fileName)
        ```

        Deprecated.

        Create an Icon using the name of a Bitmap image file located in the internal storage. In particular, this calls Context#openFileInput(String).

        -   **Parameters:** `fileName` - The name of the Bitmap image file.
        -   **Returns:** The Icon that was loaded from the asset or null if failed to load.
        -   **See Also:**
            -   [Using the Internal Storage](https://developer.android.com/guide/topics/data/data-storage.html#filesInternal)

    -   ### recreate

        ```
        public static Icon recreate(@NonNull String iconId, @NonNull android.graphics.Bitmap bitmap)
        ```

        Deprecated.

        Create an Icon using a previously created icon identifier along with a provided Bitmap.

        -   **Parameters:** `iconId` - The Icon identifier you'd like to recreate.
        -   **Returns:** The Icon using the new Bitmap.
