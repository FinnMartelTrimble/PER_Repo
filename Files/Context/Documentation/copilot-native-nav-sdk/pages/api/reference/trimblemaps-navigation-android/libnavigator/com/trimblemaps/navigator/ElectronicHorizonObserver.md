---
title: "ElectronicHorizonObserver"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/ElectronicHorizonObserver.html"
fetched_at: "2026-11-04T00:00:59.802Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class ElectronicHorizonObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public abstract class ElectronicHorizonObserver

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ElectronicHorizonObserver](#ElectronicHorizonObserver\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract void` | `[onElectronicHorizonUpdated](./ElectronicHorizonObserver.md#onElectronicHorizonUpdated\(com.trimblemaps.navigator.ElectronicHorizon,com.trimblemaps.navigator.ElectronicHorizonResultType\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [ElectronicHorizon](./ElectronicHorizon.md) var1, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [ElectronicHorizonResultType](./ElectronicHorizonResultType.md) var2)` |  |
        | `abstract void` | `[onPositionUpdated](./ElectronicHorizonObserver.md#onPositionUpdated\(com.trimblemaps.navigator.GraphPosition,java.util.HashMap\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [GraphPosition](./GraphPosition.md) var1, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [HashMap](https://developer.android.com/reference/kotlin/java/util/HashMap.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html), [RoadObjectDistanceInfo](./RoadObjectDistanceInfo.md)> var2)` |  |
        | `abstract void` | `[onRoadObjectEnter](./ElectronicHorizonObserver.md#onRoadObjectEnter\(java.lang.String,boolean\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [String](https://developer.android.com/reference/kotlin/java/lang/String.html) var1, boolean var2)` |  |
        | `abstract void` | `[onRoadObjectExit](./ElectronicHorizonObserver.md#onRoadObjectExit\(java.lang.String,boolean\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [String](https://developer.android.com/reference/kotlin/java/lang/String.html) var1, boolean var2)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ElectronicHorizonObserver

            ```
            ElectronicHorizonObserver()
            ```

    -   ### Method Detail

        -   #### onElectronicHorizonUpdated

            ```
             abstract void onElectronicHorizonUpdated(@NonNull() ElectronicHorizon var1, @NonNull() ElectronicHorizonResultType var2)
            ```

        -   #### onPositionUpdated

            ```
             abstract void onPositionUpdated(@NonNull() GraphPosition var1, @NonNull() HashMap<String, RoadObjectDistanceInfo> var2)
            ```

        -   #### onRoadObjectEnter

            ```
             abstract void onRoadObjectEnter(@NonNull() String var1, boolean var2)
            ```

        -   #### onRoadObjectExit

            ```
             abstract void onRoadObjectExit(@NonNull() String var1, boolean var2)
            ```
