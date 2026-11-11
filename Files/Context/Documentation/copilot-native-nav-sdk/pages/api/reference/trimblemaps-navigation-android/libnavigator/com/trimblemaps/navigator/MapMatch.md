---
title: "MapMatch"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/MapMatch.html"
fetched_at: "2026-11-04T00:01:04.920Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class MapMatch

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class MapMatch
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
        | `public final [GraphPosition](./GraphPosition.md)` | `[position](./MapMatch.md#position)` |  |
        | `public final float` | `[proba](./MapMatch.md#proba)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[MapMatch](#MapMatch\(com.trimblemaps.navigator.GraphPosition,float\))([GraphPosition](./GraphPosition.md) position, float proba)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[GraphPosition](./GraphPosition.md)` | `[getPosition](./MapMatch.md#getPosition\(\))()` |  |
        | `float` | `[getProba](./MapMatch.md#getProba\(\))()` |  |
        | `boolean` | `[equals](./MapMatch.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./MapMatch.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./MapMatch.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### MapMatch

            ```
            MapMatch(GraphPosition position, float proba)
            ```

    -   ### Method Detail

        -   #### getPosition

            ```
            @NonNull() GraphPosition getPosition()
            ```

        -   #### getProba

            ```
             float getProba()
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
