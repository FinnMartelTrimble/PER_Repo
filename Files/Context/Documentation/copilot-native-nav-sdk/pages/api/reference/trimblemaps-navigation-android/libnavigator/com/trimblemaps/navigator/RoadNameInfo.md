---
title: "RoadNameInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RoadNameInfo.html"
fetched_at: "2026-11-04T00:01:10.123Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RoadNameInfo

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RoadNameInfo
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
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[name](./RoadNameInfo.md#name)` |  |
        | `public final boolean` | `[shielded](./RoadNameInfo.md#shielded)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RoadNameInfo](#RoadNameInfo\(java.lang.String,boolean\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) name, boolean shielded)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getName](./RoadNameInfo.md#getName\(\))()` |  |
        | `boolean` | `[getShielded](./RoadNameInfo.md#getShielded\(\))()` |  |
        | `boolean` | `[equals](./RoadNameInfo.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RoadNameInfo.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RoadNameInfo.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RoadNameInfo

            ```
            RoadNameInfo(String name, boolean shielded)
            ```

    -   ### Method Detail

        -   #### getName

            ```
            @NonNull() String getName()
            ```

        -   #### getShielded

            ```
             boolean getShielded()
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
