---
title: "ArrivalController 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/arrival/ArrivalController.html"
fetched_at: "2026-11-03T23:53:33.368Z"
---

Package [com.trimblemaps.navigation.core.arrival](./package-summary.md)

## Interface ArrivalController

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface ArrivalController

    ```

    When navigating to points of interest, you may want to control the arrival experience. This interface gives you options to control arrival via [TrimbleMapsNavigation.setArrivalController](../TrimbleMapsNavigation.md#setArrivalController\(com.trimblemaps.navigation.core.arrival.ArrivalController\)).

    To observe arrival, see [ArrivalObserver](./ArrivalObserver.md)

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

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract [ArrivalOptions](./ArrivalOptions.md)` | `[arrivalOptions](./ArrivalController.md#arrivalOptions\(\))()` | Override the options for your arrival callback. |
        | `abstract [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[navigateNextRouteLeg](./ArrivalController.md#navigateNextRouteLeg\(com.trimblemaps.navigation.base.trip.model.RouteLegProgress\))(RouteLegProgress routeLegProgress)` | Based on your [ArrivalOptions](./ArrivalOptions.md), this will be called as the next stop is approached. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### arrivalOptions

            ```
             abstract ArrivalOptions arrivalOptions()
            ```

            Override the options for your arrival callback.

        -   #### navigateNextRouteLeg

            ```
             abstract Boolean navigateNextRouteLeg(RouteLegProgress routeLegProgress)
            ```

            Based on your [ArrivalOptions](./ArrivalOptions.md), this will be called as the next stop is approached. To manually navigate to the next leg, return false and call [TrimbleMapsNavigation.navigateNextRouteLeg](../TrimbleMapsNavigation.md#navigateNextRouteLeg\(\)).
