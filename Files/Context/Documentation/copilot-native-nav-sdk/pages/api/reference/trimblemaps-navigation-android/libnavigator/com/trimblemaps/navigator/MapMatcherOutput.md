---
title: "MapMatcherOutput"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/MapMatcherOutput.html"
fetched_at: "2026-11-04T00:01:05.857Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class MapMatcherOutput

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class MapMatcherOutput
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
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[MapMatch](./MapMatch.md)>` | `[matches](./MapMatcherOutput.md#matches)` |  |
        | `public final boolean` | `[isTeleport](./MapMatcherOutput.md#isTeleport)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[MapMatcherOutput](#MapMatcherOutput\(java.util.List,boolean\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[MapMatch](./MapMatch.md)> matches, boolean isTeleport)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[MapMatch](./MapMatch.md)>` | `[getMatches](./MapMatcherOutput.md#getMatches\(\))()` |  |
        | `boolean` | `[getIsTeleport](./MapMatcherOutput.md#getIsTeleport\(\))()` |  |
        | `boolean` | `[equals](./MapMatcherOutput.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./MapMatcherOutput.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./MapMatcherOutput.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### MapMatcherOutput

            ```
            MapMatcherOutput(List<MapMatch> matches, boolean isTeleport)
            ```

    -   ### Method Detail

        -   #### getMatches

            ```
            @NonNull() List<MapMatch> getMatches()
            ```

        -   #### getIsTeleport

            ```
             boolean getIsTeleport()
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
