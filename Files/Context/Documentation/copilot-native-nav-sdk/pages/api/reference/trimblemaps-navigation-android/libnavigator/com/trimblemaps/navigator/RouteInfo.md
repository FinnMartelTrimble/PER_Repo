---
title: "RouteInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RouteInfo.html"
fetched_at: "2026-11-04T00:01:22.393Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RouteInfo

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RouteInfo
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
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[RouteAlert](./RouteAlert.md)>` | `[alerts](./RouteInfo.md#alerts)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteInfo](#RouteInfo\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[RouteAlert](./RouteAlert.md)> alerts)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[RouteAlert](./RouteAlert.md)>` | `[getAlerts](./RouteInfo.md#getAlerts\(\))()` |  |
        | `boolean` | `[equals](./RouteInfo.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RouteInfo.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteInfo.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteInfo

            ```
            RouteInfo(List<RouteAlert> alerts)
            ```

    -   ### Method Detail

        -   #### getAlerts

            ```
            @NonNull() List<RouteAlert> getAlerts()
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
