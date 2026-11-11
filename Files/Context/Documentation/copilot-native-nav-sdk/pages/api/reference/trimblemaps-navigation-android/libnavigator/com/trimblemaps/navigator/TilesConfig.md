---
title: "TilesConfig"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/TilesConfig.html"
fetched_at: "2026-11-04T00:01:29.192Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class TilesConfig

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class TilesConfig
     implements Serializable

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[tilesPath](./TilesConfig.md#tilesPath)` |  |
        | `public final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[inMemoryTileCache](./TilesConfig.md#inMemoryTileCache)` |  |
        | `public final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[mapMatchingSpatialCache](./TilesConfig.md#mapMatchingSpatialCache)` |  |
        | `public final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[threadsCount](./TilesConfig.md#threadsCount)` |  |
        | `public final [TileEndpointConfiguration](./TileEndpointConfiguration.md)` | `[endpointConfig](./TilesConfig.md#endpointConfig)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TilesConfig](#TilesConfig\(java.lang.String,java.lang.Integer,java.lang.Integer,java.lang.Integer,com.trimblemaps.navigator.TileEndpointConfiguration\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) tilesPath, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) inMemoryTileCache, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) mapMatchingSpatialCache, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) threadsCount, [TileEndpointConfiguration](./TileEndpointConfiguration.md) endpointConfig)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getTilesPath](./TilesConfig.md#getTilesPath\(\))()` |  |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getInMemoryTileCache](./TilesConfig.md#getInMemoryTileCache\(\))()` |  |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getMapMatchingSpatialCache](./TilesConfig.md#getMapMatchingSpatialCache\(\))()` |  |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getThreadsCount](./TilesConfig.md#getThreadsCount\(\))()` |  |
        | `[TileEndpointConfiguration](./TileEndpointConfiguration.md)` | `[getEndpointConfig](./TilesConfig.md#getEndpointConfig\(\))()` |  |
        | `boolean` | `[equals](./TilesConfig.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./TilesConfig.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./TilesConfig.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TilesConfig

            ```
            TilesConfig(String tilesPath, Integer inMemoryTileCache, Integer mapMatchingSpatialCache, Integer threadsCount, TileEndpointConfiguration endpointConfig)
            ```

    -   ### Method Detail

        -   #### getTilesPath

            ```
            @NonNull() String getTilesPath()
            ```

        -   #### getInMemoryTileCache

            ```
            @Nullable() Integer getInMemoryTileCache()
            ```

        -   #### getMapMatchingSpatialCache

            ```
            @Nullable() Integer getMapMatchingSpatialCache()
            ```

        -   #### getThreadsCount

            ```
            @Nullable() Integer getThreadsCount()
            ```

        -   #### getEndpointConfig

            ```
            @Nullable() TileEndpointConfiguration getEndpointConfig()
            ```

        -   #### equals

            ```
             boolean equals(Object object)
            ```

        -   #### hashCode

            ```
             int hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```
