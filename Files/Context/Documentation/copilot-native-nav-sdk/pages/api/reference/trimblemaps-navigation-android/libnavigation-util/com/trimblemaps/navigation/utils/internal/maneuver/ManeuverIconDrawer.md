---
title: "ManeuverIconDrawer"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/maneuver/ManeuverIconDrawer.html"
fetched_at: "2026-11-04T00:00:19.910Z"
---

Package [com.trimblemaps.navigation.utils.internal.maneuver](./package-summary.md)

## Interface ManeuverIconDrawer

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface ManeuverIconDrawer

    ```

    Maneuver icon drawer. Used along with maneuver type and modifier. Used by [ManeuverIconHelper](./ManeuverIconHelper.md) as a general interface to drawing junction views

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[drawManeuverIcon](./ManeuverIconDrawer.md#drawManeuverIcon\(android.graphics.Canvas,java.lang.Integer,java.lang.Integer,android.graphics.PointF,java.lang.Float\))([Canvas](https://developer.android.com/reference/kotlin/android/graphics/Canvas.html) canvas, @[ColorInt](https://developer.android.com/reference/kotlin/androidx/annotation/ColorInt.html)() [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) primaryColor, @[ColorInt](https://developer.android.com/reference/kotlin/androidx/annotation/ColorInt.html)() [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) secondaryColor, [PointF](https://developer.android.com/reference/kotlin/android/graphics/PointF.html) size, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) roundaboutAngle)` | Draws the maneuver icon |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### drawManeuverIcon

            ```
             abstract Unit drawManeuverIcon(Canvas canvas, @ColorInt() Integer primaryColor, @ColorInt() Integer secondaryColor, PointF size, Float roundaboutAngle)
            ```

            Draws the maneuver icon

            **Parameters:**

            `canvas` - where the maneuver icon will be drawn

            `primaryColor` - primary color

            `secondaryColor` - secondary color

            `size` - PointF

            `roundaboutAngle` - Float
