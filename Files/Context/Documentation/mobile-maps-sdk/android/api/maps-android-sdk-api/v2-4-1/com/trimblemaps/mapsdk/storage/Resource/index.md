---
title: "Class Resource"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/storage/Resource.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:55.796Z"
---
Package [com.trimblemaps.mapsdk.storage](../package-summary/index.md)

# Class Resource

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.storage.Resource

* * *

public final class Resource extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Resource provides access to resource types.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static @interface`  | `[Resource.Kind](../Resource.Kind/index.md)` |
    Resource type variants.

     |

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final int` | `[GLYPHS](./index.md#GLYPHS)` |
    Signed distance field glyphs for text rendering

     |
    | `static final int` | `[SOURCE](./index.md#SOURCE)` |

    TileJSON file

     |
    | `static final int` | `[SPRITE_IMAGE](./index.md#SPRITE_IMAGE)` |

    Image part of a sprite sheet

     |
    | `static final int` | `[SPRITE_JSON](./index.md#SPRITE_JSON)` |

    JSON part of a sprite sheet

     |
    | `static final int` | `[STYLE](./index.md#STYLE)` |

    Style sheet JSON file

     |
    | `static final int` | `[TILE](./index.md#TILE)` |

    A vector or raster tile

     |
    | `static final int` | `[UNKNOWN](./index.md#UNKNOWN)` |

    Unknown type

     |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Resource](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### UNKNOWN

        ```
        public static final int UNKNOWN
        ```

        Unknown type

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.storage.Resource.UNKNOWN)

    -   ### STYLE

        ```
        public static final int STYLE
        ```

        Style sheet JSON file

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.storage.Resource.STYLE)

    -   ### SOURCE

        ```
        public static final int SOURCE
        ```

        TileJSON file

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.storage.Resource.SOURCE)

    -   ### TILE

        ```
        public static final int TILE
        ```

        A vector or raster tile

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.storage.Resource.TILE)

    -   ### GLYPHS

        ```
        public static final int GLYPHS
        ```

        Signed distance field glyphs for text rendering

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.storage.Resource.GLYPHS)

    -   ### SPRITE\_IMAGE

        ```
        public static final int SPRITE_IMAGE
        ```

        Image part of a sprite sheet

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.storage.Resource.SPRITE_IMAGE)

    -   ### SPRITE\_JSON

        ```
        public static final int SPRITE_JSON
        ```

        JSON part of a sprite sheet

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.storage.Resource.SPRITE_JSON)

-   ## Constructor Details

    -   ### Resource

        ```
        public Resource()
        ```
