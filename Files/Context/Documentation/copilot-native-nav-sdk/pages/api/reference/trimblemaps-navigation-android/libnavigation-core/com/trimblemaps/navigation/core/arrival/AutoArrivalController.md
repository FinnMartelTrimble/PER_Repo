---
title: "AutoArrivalController 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/arrival/AutoArrivalController.html"
fetched_at: "2026-11-03T23:53:37.397Z"
---

Package [com.trimblemaps.navigation.core.arrival](./package-summary.md)

## Class AutoArrivalController

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.core.arrival.ArrivalController`

    * * *

    ```
    public final class AutoArrivalController
     implements ArrivalController

    ```

    The default controller for arrival. This will move onto the next leg automatically if there is one.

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
        | `[AutoArrivalController](#AutoArrivalController\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[ArrivalOptions](./ArrivalOptions.md)` | `[arrivalOptions](./AutoArrivalController.md#arrivalOptions\(\))()` | Default arrival options. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[navigateNextRouteLeg](./AutoArrivalController.md#navigateNextRouteLeg\(com.trimblemaps.navigation.base.trip.model.RouteLegProgress\))(RouteLegProgress routeLegProgress)` | By default this will move onto the next step. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### AutoArrivalController

            ```
            AutoArrivalController()
            ```

    -   ### Method Detail

        -   #### arrivalOptions

            ```
             ArrivalOptions arrivalOptions()
            ```

            Default arrival options.

        -   #### navigateNextRouteLeg

            ```
             Boolean navigateNextRouteLeg(RouteLegProgress routeLegProgress)
            ```

            By default this will move onto the next step.
