---
title: "RouteAlertTollCollectionInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RouteAlertTollCollectionInfo.html"
fetched_at: "2026-11-04T00:01:18.881Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RouteAlertTollCollectionInfo

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RouteAlertTollCollectionInfo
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
        | `public final [RouteAlertTollCollectionType](./RouteAlertTollCollectionType.md)` | `[type](./RouteAlertTollCollectionInfo.md#type)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteAlertTollCollectionInfo](#RouteAlertTollCollectionInfo\(com.trimblemaps.navigator.RouteAlertTollCollectionType\))([RouteAlertTollCollectionType](./RouteAlertTollCollectionType.md) type)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[RouteAlertTollCollectionType](./RouteAlertTollCollectionType.md)` | `[getType](./RouteAlertTollCollectionInfo.md#getType\(\))()` |  |
        | `boolean` | `[equals](./RouteAlertTollCollectionInfo.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RouteAlertTollCollectionInfo.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteAlertTollCollectionInfo.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteAlertTollCollectionInfo

            ```
            RouteAlertTollCollectionInfo(RouteAlertTollCollectionType type)
            ```

    -   ### Method Detail

        -   #### getType

            ```
            @NonNull() RouteAlertTollCollectionType getType()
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
