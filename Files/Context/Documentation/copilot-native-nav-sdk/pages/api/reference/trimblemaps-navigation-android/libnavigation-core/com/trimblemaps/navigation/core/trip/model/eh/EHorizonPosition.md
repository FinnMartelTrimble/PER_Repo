---
title: "EHorizonPosition 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/eh/EHorizonPosition.html"
fetched_at: "2026-11-03T23:54:21.359Z"
---

Package [com.trimblemaps.navigation.core.trip.model.eh](./package-summary.md)

## Class EHorizonPosition

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class EHorizonPosition

    ```

    The position on the current [EHorizon](./EHorizon.md).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[edgeId](./EHorizonPosition.md#edgeId)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[percentAlong](./EHorizonPosition.md#percentAlong)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[getEdgeId](./EHorizonPosition.md#getEdgeId\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getPercentAlong](./EHorizonPosition.md#getPercentAlong\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./EHorizonPosition.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./EHorizonPosition.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./EHorizonPosition.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getEdgeId

            ```
             final Long getEdgeId()
            ```

        -   #### getPercentAlong

            ```
             final Double getPercentAlong()
            ```

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.
