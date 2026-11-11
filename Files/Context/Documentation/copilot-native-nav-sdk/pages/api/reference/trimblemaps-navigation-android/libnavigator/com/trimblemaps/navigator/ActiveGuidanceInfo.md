---
title: "ActiveGuidanceInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/ActiveGuidanceInfo.html"
fetched_at: "2026-11-04T00:00:49.388Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class ActiveGuidanceInfo

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class ActiveGuidanceInfo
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
        | `public final [ActiveGuidanceProgress](./ActiveGuidanceProgress.md)` | `[routeProgress](./ActiveGuidanceInfo.md#routeProgress)` |  |
        | `public final [ActiveGuidanceProgress](./ActiveGuidanceProgress.md)` | `[legProgress](./ActiveGuidanceInfo.md#legProgress)` |  |
        | `public final [ActiveGuidanceProgress](./ActiveGuidanceProgress.md)` | `[stepProgress](./ActiveGuidanceInfo.md#stepProgress)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ActiveGuidanceInfo](#ActiveGuidanceInfo\(com.trimblemaps.navigator.ActiveGuidanceProgress,com.trimblemaps.navigator.ActiveGuidanceProgress,com.trimblemaps.navigator.ActiveGuidanceProgress\))([ActiveGuidanceProgress](./ActiveGuidanceProgress.md) routeProgress, [ActiveGuidanceProgress](./ActiveGuidanceProgress.md) legProgress, [ActiveGuidanceProgress](./ActiveGuidanceProgress.md) stepProgress)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[ActiveGuidanceProgress](./ActiveGuidanceProgress.md)` | `[getRouteProgress](./ActiveGuidanceInfo.md#getRouteProgress\(\))()` |  |
        | `[ActiveGuidanceProgress](./ActiveGuidanceProgress.md)` | `[getLegProgress](./ActiveGuidanceInfo.md#getLegProgress\(\))()` |  |
        | `[ActiveGuidanceProgress](./ActiveGuidanceProgress.md)` | `[getStepProgress](./ActiveGuidanceInfo.md#getStepProgress\(\))()` |  |
        | `boolean` | `[equals](./ActiveGuidanceInfo.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./ActiveGuidanceInfo.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./ActiveGuidanceInfo.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ActiveGuidanceInfo

            ```
            ActiveGuidanceInfo(ActiveGuidanceProgress routeProgress, ActiveGuidanceProgress legProgress, ActiveGuidanceProgress stepProgress)
            ```

    -   ### Method Detail

        -   #### getRouteProgress

            ```
            @NonNull() ActiveGuidanceProgress getRouteProgress()
            ```

        -   #### getLegProgress

            ```
            @NonNull() ActiveGuidanceProgress getLegProgress()
            ```

        -   #### getStepProgress

            ```
            @NonNull() ActiveGuidanceProgress getStepProgress()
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
