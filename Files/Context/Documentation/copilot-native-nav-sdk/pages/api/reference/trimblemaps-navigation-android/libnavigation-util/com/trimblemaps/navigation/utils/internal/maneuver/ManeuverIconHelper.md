---
title: "ManeuverIconHelper"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/maneuver/ManeuverIconHelper.html"
fetched_at: "2026-11-04T00:00:01.723Z"
---

Package [com.trimblemaps.navigation.utils.internal.maneuver](./package-summary.md)

## Object ManeuverIconHelper

-   **All Implemented Interfaces:**

    * * *

    ```
    public class ManeuverIconHelper

    ```

    A helping class for creating maneuvers that are draw on the [Canvas](https://developer.android.com/reference/kotlin/android/graphics/Canvas.html)

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [Map](https://developer.android.com/reference/kotlin/java/util/Map.html)<[Pair](https://developer.android.com/reference/kotlin/androidx/core/util/Pair.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html), [String](https://developer.android.com/reference/kotlin/java/lang/String.html)>, [ManeuverIconDrawer](./ManeuverIconDrawer.md)>` | `[MANEUVER_ICON_DRAWER_MAP](./ManeuverIconHelper.md#MANEUVER_ICON_DRAWER_MAP)` |  |
        | `public final static [Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[SHOULD_FLIP_MODIFIERS](./ManeuverIconHelper.md#SHOULD_FLIP_MODIFIERS)` |  |
        | `public final static [Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[ROUNDABOUT_MANEUVER_TYPES](./ManeuverIconHelper.md#ROUNDABOUT_MANEUVER_TYPES)` |  |
        | `public final static [Set](https://developer.android.com/reference/kotlin/java/util/Set.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[MANEUVER_TYPES_WITH_NULL_MODIFIERS](./ManeuverIconHelper.md#MANEUVER_TYPES_WITH_NULL_MODIFIERS)` |  |
        | `public final static [ManeuverIconHelper](./ManeuverIconHelper.md)` | `[INSTANCE](./ManeuverIconHelper.md#INSTANCE)` |  |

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
        | `final static [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isManeuverIconNeedFlip](./ManeuverIconHelper.md#isManeuverIconNeedFlip\(java.lang.String,java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) maneuverType, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) maneuverModifier, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) drivingSide)` | Returns whether the maneuver's icon should be flipped |
        | `final static [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[adjustRoundaboutAngle](./ManeuverIconHelper.md#adjustRoundaboutAngle\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) roundaboutAngle)` | Provides the roundabout's angle according to angle limits |
        | `final static [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[provideGenericRoundabout](./ManeuverIconHelper.md#provideGenericRoundabout\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) drivingSide)` | Provide a generic roundabout resource. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### isManeuverIconNeedFlip

            ```
             final static Boolean isManeuverIconNeedFlip(String maneuverType, String maneuverModifier, String drivingSide)
            ```

            Returns whether the maneuver's icon should be flipped

        -   #### adjustRoundaboutAngle

            ```
             final static Float adjustRoundaboutAngle(Float roundaboutAngle)
            ```

            Provides the roundabout's angle according to angle limits

        -   #### provideGenericRoundabout

            ```
            @DrawableRes() final static Integer provideGenericRoundabout(String drivingSide)
            ```

            Provide a generic roundabout resource.

            **Parameters:**

            `drivingSide` - can be ManeuverModifier.RIGHT or ManeuverModifier.LEFT
