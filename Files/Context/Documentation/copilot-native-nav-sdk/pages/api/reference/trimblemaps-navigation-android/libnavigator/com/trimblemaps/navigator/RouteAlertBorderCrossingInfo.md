---
title: "RouteAlertBorderCrossingInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RouteAlertBorderCrossingInfo.html"
fetched_at: "2026-11-04T00:01:13.644Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RouteAlertBorderCrossingInfo

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RouteAlertBorderCrossingInfo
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
        | `public final [RouteAlertAdminInfo](./RouteAlertAdminInfo.md)` | `[from](./RouteAlertBorderCrossingInfo.md#from)` |  |
        | `public final [RouteAlertAdminInfo](./RouteAlertAdminInfo.md)` | `[to](./RouteAlertBorderCrossingInfo.md#to)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteAlertBorderCrossingInfo](#RouteAlertBorderCrossingInfo\(com.trimblemaps.navigator.RouteAlertAdminInfo,com.trimblemaps.navigator.RouteAlertAdminInfo\))([RouteAlertAdminInfo](./RouteAlertAdminInfo.md) from, [RouteAlertAdminInfo](./RouteAlertAdminInfo.md) to)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[RouteAlertAdminInfo](./RouteAlertAdminInfo.md)` | `[getFrom](./RouteAlertBorderCrossingInfo.md#getFrom\(\))()` |  |
        | `[RouteAlertAdminInfo](./RouteAlertAdminInfo.md)` | `[getTo](./RouteAlertBorderCrossingInfo.md#getTo\(\))()` |  |
        | `boolean` | `[equals](./RouteAlertBorderCrossingInfo.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RouteAlertBorderCrossingInfo.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteAlertBorderCrossingInfo.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteAlertBorderCrossingInfo

            ```
            RouteAlertBorderCrossingInfo(RouteAlertAdminInfo from, RouteAlertAdminInfo to)
            ```

    -   ### Method Detail

        -   #### getFrom

            ```
            @NonNull() RouteAlertAdminInfo getFrom()
            ```

        -   #### getTo

            ```
            @NonNull() RouteAlertAdminInfo getTo()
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
