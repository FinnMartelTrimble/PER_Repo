---
title: "TurnLaneViewData 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/instruction/turnlane/TurnLaneViewData.html"
fetched_at: "2026-11-03T23:58:48.514Z"
---

Package [com.trimblemaps.navigation.ui.internal.instruction.turnlane](./package-summary.md)

## Class TurnLaneViewData

-   **All Implemented Interfaces:**

    * * *

    ```
    public class TurnLaneViewData

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_SLIGHT_RIGHT](./TurnLaneViewData.md#DRAW_LANE_SLIGHT_RIGHT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_RIGHT](./TurnLaneViewData.md#DRAW_LANE_RIGHT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_STRAIGHT](./TurnLaneViewData.md#DRAW_LANE_STRAIGHT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_UTURN_RIGHT](./TurnLaneViewData.md#DRAW_LANE_UTURN_RIGHT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_UTURN_LEFT](./TurnLaneViewData.md#DRAW_LANE_UTURN_LEFT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_RIGHT_ONLY](./TurnLaneViewData.md#DRAW_LANE_RIGHT_ONLY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_LEFT](./TurnLaneViewData.md#DRAW_LANE_LEFT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_LEFT_ONLY](./TurnLaneViewData.md#DRAW_LANE_LEFT_ONLY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_SLIGHT_LEFT](./TurnLaneViewData.md#DRAW_LANE_SLIGHT_LEFT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_STRAIGHT_RIGHT_WITH_STRAIGHT_ONLY](./TurnLaneViewData.md#DRAW_LANE_STRAIGHT_RIGHT_WITH_STRAIGHT_ONLY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[DRAW_LANE_STRAIGHT_LEFT_WITH_STRAIGHT_ONLY](./TurnLaneViewData.md#DRAW_LANE_STRAIGHT_LEFT_WITH_STRAIGHT_ONLY)` |  |
        | `public [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[drawMethod](./TurnLaneViewData.md#drawMethod)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TurnLaneViewData](#TurnLaneViewData\(java.lang.String,java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) laneIndications, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) maneuverModifier, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) drivingSide)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getDrawMethod](./TurnLaneViewData.md#getDrawMethod\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TurnLaneViewData

            ```
            TurnLaneViewData(String laneIndications, String maneuverModifier, String drivingSide)
            ```

    -   ### Method Detail

        -   #### getDrawMethod

            ```
             String getDrawMethod()
            ```
