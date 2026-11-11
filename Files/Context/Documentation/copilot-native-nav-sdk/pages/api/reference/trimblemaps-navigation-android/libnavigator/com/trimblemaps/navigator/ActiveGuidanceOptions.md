---
title: "ActiveGuidanceOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/ActiveGuidanceOptions.html"
fetched_at: "2026-11-04T00:00:51.115Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class ActiveGuidanceOptions

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class ActiveGuidanceOptions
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
        | `public final [ActiveGuidanceMode](./ActiveGuidanceMode.md)` | `[mode](./ActiveGuidanceOptions.md#mode)` |  |
        | `public final [ActiveGuidanceGeometryEncoding](./ActiveGuidanceGeometryEncoding.md)` | `[geometryEncoding](./ActiveGuidanceOptions.md#geometryEncoding)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Waypoint](./Waypoint.md)>` | `[waypoints](./ActiveGuidanceOptions.md#waypoints)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ActiveGuidanceOptions](#ActiveGuidanceOptions\(com.trimblemaps.navigator.ActiveGuidanceMode,com.trimblemaps.navigator.ActiveGuidanceGeometryEncoding,java.util.List\))([ActiveGuidanceMode](./ActiveGuidanceMode.md) mode, [ActiveGuidanceGeometryEncoding](./ActiveGuidanceGeometryEncoding.md) geometryEncoding, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Waypoint](./Waypoint.md)> waypoints)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[ActiveGuidanceMode](./ActiveGuidanceMode.md)` | `[getMode](./ActiveGuidanceOptions.md#getMode\(\))()` |  |
        | `[ActiveGuidanceGeometryEncoding](./ActiveGuidanceGeometryEncoding.md)` | `[getGeometryEncoding](./ActiveGuidanceOptions.md#getGeometryEncoding\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Waypoint](./Waypoint.md)>` | `[getWaypoints](./ActiveGuidanceOptions.md#getWaypoints\(\))()` |  |
        | `boolean` | `[equals](./ActiveGuidanceOptions.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./ActiveGuidanceOptions.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./ActiveGuidanceOptions.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ActiveGuidanceOptions

            ```
            ActiveGuidanceOptions(ActiveGuidanceMode mode, ActiveGuidanceGeometryEncoding geometryEncoding, List<Waypoint> waypoints)
            ```

    -   ### Method Detail

        -   #### getMode

            ```
            @NonNull() ActiveGuidanceMode getMode()
            ```

        -   #### getGeometryEncoding

            ```
            @NonNull() ActiveGuidanceGeometryEncoding getGeometryEncoding()
            ```

        -   #### getWaypoints

            ```
            @NonNull() List<Waypoint> getWaypoints()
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
