---
title: "RouteAlertServiceAreaInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RouteAlertServiceAreaInfo.html"
fetched_at: "2026-11-04T00:01:17.187Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RouteAlertServiceAreaInfo

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RouteAlertServiceAreaInfo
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
        | `public final [RouteAlertServiceAreaType](./RouteAlertServiceAreaType.md)` | `[type](./RouteAlertServiceAreaInfo.md#type)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteAlertServiceAreaInfo](#RouteAlertServiceAreaInfo\(com.trimblemaps.navigator.RouteAlertServiceAreaType\))([RouteAlertServiceAreaType](./RouteAlertServiceAreaType.md) type)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[RouteAlertServiceAreaType](./RouteAlertServiceAreaType.md)` | `[getType](./RouteAlertServiceAreaInfo.md#getType\(\))()` |  |
        | `boolean` | `[equals](./RouteAlertServiceAreaInfo.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RouteAlertServiceAreaInfo.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteAlertServiceAreaInfo.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteAlertServiceAreaInfo

            ```
            RouteAlertServiceAreaInfo(RouteAlertServiceAreaType type)
            ```

    -   ### Method Detail

        -   #### getType

            ```
            @NonNull() RouteAlertServiceAreaType getType()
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
