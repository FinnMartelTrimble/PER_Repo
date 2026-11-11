---
title: "Waypoint"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/Waypoint.html"
fetched_at: "2026-11-04T00:01:31.814Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class Waypoint

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class Waypoint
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
        | `public final Point` | `[coordinate](./Waypoint.md#coordinate)` |  |
        | `public final boolean` | `[isSilent](./Waypoint.md#isSilent)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[Waypoint](#Waypoint\(com.trimblemaps.geojson.Point,boolean\))(Point coordinate, boolean isSilent)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `Point` | `[getCoordinate](./Waypoint.md#getCoordinate\(\))()` |  |
        | `boolean` | `[getIsSilent](./Waypoint.md#getIsSilent\(\))()` |  |
        | `boolean` | `[equals](./Waypoint.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./Waypoint.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./Waypoint.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### Waypoint

            ```
            Waypoint(Point coordinate, boolean isSilent)
            ```

    -   ### Method Detail

        -   #### getCoordinate

            ```
            @NonNull() Point getCoordinate()
            ```

        -   #### getIsSilent

            ```
             boolean getIsSilent()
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
