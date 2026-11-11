---
title: "UpcomingRouteAlert"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/UpcomingRouteAlert.html"
fetched_at: "2026-11-04T00:01:30.151Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class UpcomingRouteAlert

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class UpcomingRouteAlert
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
        | `public final [RouteAlert](./RouteAlert.md)` | `[alert](./UpcomingRouteAlert.md#alert)` |  |
        | `public final double` | `[distanceToStart](./UpcomingRouteAlert.md#distanceToStart)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[UpcomingRouteAlert](#UpcomingRouteAlert\(com.trimblemaps.navigator.RouteAlert,double\))([RouteAlert](./RouteAlert.md) alert, double distanceToStart)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[RouteAlert](./RouteAlert.md)` | `[getAlert](./UpcomingRouteAlert.md#getAlert\(\))()` |  |
        | `double` | `[getDistanceToStart](./UpcomingRouteAlert.md#getDistanceToStart\(\))()` |  |
        | `boolean` | `[equals](./UpcomingRouteAlert.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./UpcomingRouteAlert.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./UpcomingRouteAlert.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### UpcomingRouteAlert

            ```
            UpcomingRouteAlert(RouteAlert alert, double distanceToStart)
            ```

    -   ### Method Detail

        -   #### getAlert

            ```
            @NonNull() RouteAlert getAlert()
            ```

        -   #### getDistanceToStart

            ```
             double getDistanceToStart()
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
