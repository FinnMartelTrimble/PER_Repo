---
title: "RouteAlertAdminInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RouteAlertAdminInfo.html"
fetched_at: "2026-11-04T00:01:12.829Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RouteAlertAdminInfo

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RouteAlertAdminInfo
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
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[iso_3166_1_alpha3](./RouteAlertAdminInfo.md#iso_3166_1_alpha3)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[iso_3166_1](./RouteAlertAdminInfo.md#iso_3166_1)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteAlertAdminInfo](#RouteAlertAdminInfo\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) iso_3166_1_alpha3, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) iso_3166_1)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getIso_3166_1_alpha3](./RouteAlertAdminInfo.md#getIso_3166_1_alpha3\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getIso_3166_1](./RouteAlertAdminInfo.md#getIso_3166_1\(\))()` |  |
        | `boolean` | `[equals](./RouteAlertAdminInfo.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RouteAlertAdminInfo.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteAlertAdminInfo.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteAlertAdminInfo

            ```
            RouteAlertAdminInfo(String iso_3166_1_alpha3, String iso_3166_1)
            ```

    -   ### Method Detail

        -   #### getIso\_3166\_1\_alpha3

            ```
            @NonNull() String getIso_3166_1_alpha3()
            ```

        -   #### getIso\_3166\_1

            ```
            @NonNull() String getIso_3166_1()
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
