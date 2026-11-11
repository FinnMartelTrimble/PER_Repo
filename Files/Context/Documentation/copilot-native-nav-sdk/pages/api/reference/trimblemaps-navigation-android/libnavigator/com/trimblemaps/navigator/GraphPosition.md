---
title: "GraphPosition"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/GraphPosition.html"
fetched_at: "2026-11-04T00:01:04.126Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class GraphPosition

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class GraphPosition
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
        | `public final long` | `[edgeId](./GraphPosition.md#edgeId)` |  |
        | `public final double` | `[percentAlong](./GraphPosition.md#percentAlong)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[GraphPosition](#GraphPosition\(long,double\))(long edgeId, double percentAlong)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `long` | `[getEdgeId](./GraphPosition.md#getEdgeId\(\))()` |  |
        | `double` | `[getPercentAlong](./GraphPosition.md#getPercentAlong\(\))()` |  |
        | `boolean` | `[equals](./GraphPosition.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./GraphPosition.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./GraphPosition.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### GraphPosition

            ```
            GraphPosition(long edgeId, double percentAlong)
            ```

    -   ### Method Detail

        -   #### getEdgeId

            ```
             long getEdgeId()
            ```

        -   #### getPercentAlong

            ```
             double getPercentAlong()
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
