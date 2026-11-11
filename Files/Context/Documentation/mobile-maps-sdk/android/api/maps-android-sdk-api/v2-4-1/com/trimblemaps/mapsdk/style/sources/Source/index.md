---
title: "Class Source"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/sources/Source.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:33.373Z"
---
Package [com.trimblemaps.mapsdk.style.sources](../package-summary/index.md)

# Class Source

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.sources.Source

* * *

public abstract class Source extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Base Peer class for sources. see source.hpp for the other half of the peer.

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `protected boolean` | `[detached](./index.md#detached)` |   |

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    |   | `[Source](./index.md#%3Cinit%3E\(\))()` |   |
    | `protected` | `[Source](./index.md#%3Cinit%3E\(long\))(long nativePtr)` |
    Internal use

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[checkThread](./index.md#checkThread\(\))()` |
    Validates if source interaction is happening on the UI thread

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getAttribution](./index.md#getAttribution\(\))()` |

    Retrieve the source attribution.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getId](./index.md#getId\(\))()` |

    Retrieve the source id

     |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[getMaxOverscaleFactorForParentTiles](./index.md#getMaxOverscaleFactorForParentTiles\(\))()` |

    Retrieve current maximum overscale factor for parent tiles.

     |
    | `[Long](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Long.html "class or interface in java.lang")` | `[getMinimumTileUpdateInterval](./index.md#getMinimumTileUpdateInterval\(\))()` |

    Retrieve the minimum tile update interval, which is used to throttle the tile update network requests.

     |
    | `long` | `[getNativePtr](./index.md#getNativePtr\(\))()` |

    Internal use

     |
    | `[Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[getPrefetchZoomDelta](./index.md#getPrefetchZoomDelta\(\))()` |

    Retrieve current pre-fetching zoom delta.

     |
    | `[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")` | `[isVolatile](./index.md#isVolatile\(\))()` |

    Retrieve whether or not the fetched tiles for the given source should be stored in the local cache

     |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[nativeGetAttribution](./index.md#nativeGetAttribution\(\))()` |   |
    | `protected [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[nativeGetId](./index.md#nativeGetId\(\))()` |   |
    | `protected [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[nativeGetMaxOverscaleFactorForParentTiles](./index.md#nativeGetMaxOverscaleFactorForParentTiles\(\))()` |   |
    | `protected [Long](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Long.html "class or interface in java.lang")` | `[nativeGetMinimumTileUpdateInterval](./index.md#nativeGetMinimumTileUpdateInterval\(\))()` |   |
    | `protected [Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")` | `[nativeGetPrefetchZoomDelta](./index.md#nativeGetPrefetchZoomDelta\(\))()` |   |
    | `protected [Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")` | `[nativeIsVolatile](./index.md#nativeIsVolatile\(\))()` |   |
    | `protected void` | `[nativeSetMaxOverscaleFactorForParentTiles](./index.md#nativeSetMaxOverscaleFactorForParentTiles\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") maxOverscaleFactor)` |   |
    | `protected void` | `[nativeSetMinimumTileUpdateInterval](./index.md#nativeSetMinimumTileUpdateInterval\(java.lang.Long\))([Long](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Long.html "class or interface in java.lang") interval)` |   |
    | `protected void` | `[nativeSetPrefetchZoomDelta](./index.md#nativeSetPrefetchZoomDelta\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") delta)` |   |
    | `protected void` | `[nativeSetVolatile](./index.md#nativeSetVolatile\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)` |   |
    | `void` | `[setDetached](./index.md#setDetached\(\))()` |   |
    | `void` | `[setMaxOverscaleFactorForParentTiles](./index.md#setMaxOverscaleFactorForParentTiles\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") maxOverscaleFactor)` |

    When a set of tiles for a current zoom level is being rendered and some of the ideal tiles that cover the screen are not yet loaded, parent tile could be used instead.

     |
    | `void` | `[setMinimumTileUpdateInterval](./index.md#setMinimumTileUpdateInterval\(java.lang.Long\))([Long](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Long.html "class or interface in java.lang") interval)` |

    Sets the minimum tile update interval, which is used to throttle the tile update network requests.

     |
    | `void` | `[setPrefetchZoomDelta](./index.md#setPrefetchZoomDelta\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") delta)` |

    Set the tile pre-fetching zoom delta for current source.

     |
    | `void` | `[setVolatile](./index.md#setVolatile\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)` |

    Set a flag defining whether or not the fetched tiles for the given source should be stored in the local cache

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### detached

        ```
        protected boolean detached
        ```

-   ## Constructor Details

    -   ### Source

        ```
        protected Source(long nativePtr)
        ```

        Internal use

        -   **Parameters:** `nativePtr` - - pointer to native peer

    -   ### Source

        ```
        public Source()
        ```

-   ## Method Details

    -   ### checkThread

        ```
        protected void checkThread()
        ```

        Validates if source interaction is happening on the UI thread

    -   ### getId

        ```
        @NonNull public String getId()
        ```

        Retrieve the source id

        -   **Returns:** the source id

    -   ### getAttribution

        ```
        @NonNull public String getAttribution()
        ```

        Retrieve the source attribution.

        Will return an empty String if no attribution is available.

        -   **Returns:** the string representation of the attribution in html format

    -   ### getPrefetchZoomDelta

        ```
        @Nullable public Integer getPrefetchZoomDelta()
        ```

        Retrieve current pre-fetching zoom delta.

        -   **Returns:** current zoom delta or null if not set.

    -   ### setPrefetchZoomDelta

        ```
        public void setPrefetchZoomDelta(@Nullable Integer delta)
        ```

        Set the tile pre-fetching zoom delta for current source. Pre-fetching makes sure that a low-resolution tile at the (current\_zoom\_level - delta) is rendered as soon as possible at the expense of a little bandwidth. If delta has not been set or set to null, it will use the value in TrimbleMapsMap instance.

        -   **Parameters:** `delta` - zoom delta

    -   ### setMaxOverscaleFactorForParentTiles

        ```
        public void setMaxOverscaleFactorForParentTiles(@Nullable Integer maxOverscaleFactor)
        ```

        When a set of tiles for a current zoom level is being rendered and some of the ideal tiles that cover the screen are not yet loaded, parent tile could be used instead. This might introduce unwanted rendering side-effects, especially for raster tiles that are overscaled multiple times. This method sets the maximum limit for how much a parent tile can be overscaled.

        -   **Parameters:** `maxOverscaleFactor` - maximum overscale factor

    -   ### getMaxOverscaleFactorForParentTiles

        ```
        @Nullable public Integer getMaxOverscaleFactorForParentTiles()
        ```

        Retrieve current maximum overscale factor for parent tiles.

        -   **Returns:** current maximum overscale factor or null if not set.

    -   ### isVolatile

        ```
        @NonNull public Boolean isVolatile()
        ```

        Retrieve whether or not the fetched tiles for the given source should be stored in the local cache

        -   **Returns:** true if tiles are volatile, false if they will be stored in local cache. Default value is false.

    -   ### setVolatile

        ```
        public void setVolatile(Boolean value)
        ```

        Set a flag defining whether or not the fetched tiles for the given source should be stored in the local cache

        -   **Parameters:** `value` - current setting for volatile.

    -   ### setMinimumTileUpdateInterval

        ```
        public void setMinimumTileUpdateInterval(Long interval)
        ```

        Sets the minimum tile update interval, which is used to throttle the tile update network requests.

        -   **Parameters:** `interval` - the update interval in milliseconds.

    -   ### getMinimumTileUpdateInterval

        ```
        @NonNull public Long getMinimumTileUpdateInterval()
        ```

        Retrieve the minimum tile update interval, which is used to throttle the tile update network requests.

        -   **Returns:** the update interval in milliseconds, default valuse is 0.

    -   ### getNativePtr

        ```
        public long getNativePtr()
        ```

        Internal use

        -   **Returns:** the native peer pointer

    -   ### nativeGetId

        ```
        @NonNull protected String nativeGetId()
        ```

    -   ### nativeGetAttribution

        ```
        @NonNull protected String nativeGetAttribution()
        ```

    -   ### nativeGetPrefetchZoomDelta

        ```
        @NonNull protected Integer nativeGetPrefetchZoomDelta()
        ```

    -   ### nativeSetPrefetchZoomDelta

        ```
        protected void nativeSetPrefetchZoomDelta(@Nullable Integer delta)
        ```

    -   ### nativeSetMaxOverscaleFactorForParentTiles

        ```
        protected void nativeSetMaxOverscaleFactorForParentTiles(@Nullable Integer maxOverscaleFactor)
        ```

    -   ### nativeGetMaxOverscaleFactorForParentTiles

        ```
        @NonNull protected Integer nativeGetMaxOverscaleFactorForParentTiles()
        ```

    -   ### nativeIsVolatile

        ```
        @NonNull protected Boolean nativeIsVolatile()
        ```

    -   ### nativeSetVolatile

        ```
        protected void nativeSetVolatile(@NonNull Boolean value)
        ```

    -   ### nativeSetMinimumTileUpdateInterval

        ```
        protected void nativeSetMinimumTileUpdateInterval(@NonNull Long interval)
        ```

    -   ### nativeGetMinimumTileUpdateInterval

        ```
        @NonNull protected Long nativeGetMinimumTileUpdateInterval()
        ```

    -   ### setDetached

        ```
        public void setDetached()
        ```
