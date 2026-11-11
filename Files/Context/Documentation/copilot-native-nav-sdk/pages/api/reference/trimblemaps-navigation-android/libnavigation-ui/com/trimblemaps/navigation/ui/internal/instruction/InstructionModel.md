---
title: "InstructionModel 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/instruction/InstructionModel.html"
fetched_at: "2026-11-03T23:58:46.507Z"
---

Package [com.trimblemaps.navigation.ui.internal.instruction](./package-summary.md)

## Class InstructionModel

-   **All Implemented Interfaces:**

    * * *

    ```
    public class InstructionModel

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
        | `[InstructionModel](#InstructionModel\(com.trimblemaps.navigation.base.formatter.DistanceFormatter,com.trimblemaps.navigation.base.trip.model.RouteProgress\))(DistanceFormatter distanceFormatter, RouteProgress progress)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `RouteProgress` | `[retrieveProgress](./InstructionModel.md#retrieveProgress\(\))()` |  |
        | `[SpannableString](https://developer.android.com/reference/kotlin/android/text/SpannableString.html)` | `[retrieveStepDistanceRemaining](./InstructionModel.md#retrieveStepDistanceRemaining\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[retrieveDrivingSide](./InstructionModel.md#retrieveDrivingSide\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### InstructionModel

            ```
            InstructionModel(DistanceFormatter distanceFormatter, RouteProgress progress)
            ```

    -   ### Method Detail

        -   #### retrieveProgress

            ```
            @Nullable() RouteProgress retrieveProgress()
            ```

        -   #### retrieveStepDistanceRemaining

            ```
             SpannableString retrieveStepDistanceRemaining()
            ```

        -   #### retrieveDrivingSide

            ```
            @Nullable() String retrieveDrivingSide()
            ```
