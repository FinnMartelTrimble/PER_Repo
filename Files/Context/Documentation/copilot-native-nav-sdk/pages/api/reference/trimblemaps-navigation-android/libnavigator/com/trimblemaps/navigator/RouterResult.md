---
title: "RouterResult"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RouterResult.html"
fetched_at: "2026-11-04T00:01:23.279Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RouterResult

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RouterResult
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
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[json](./RouterResult.md#json)` |  |
        | `public final boolean` | `[success](./RouterResult.md#success)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouterResult](#RouterResult\(java.lang.String,boolean\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) json, boolean success)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getJson](./RouterResult.md#getJson\(\))()` |  |
        | `boolean` | `[getSuccess](./RouterResult.md#getSuccess\(\))()` |  |
        | `boolean` | `[equals](./RouterResult.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RouterResult.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouterResult.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouterResult

            ```
            RouterResult(String json, boolean success)
            ```

    -   ### Method Detail

        -   #### getJson

            ```
            @NonNull() String getJson()
            ```

        -   #### getSuccess

            ```
             boolean getSuccess()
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
