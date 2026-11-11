---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/RouteStepProgress.Builder.html"
fetched_at: "2026-11-03T23:56:48.356Z"
---

Package [com.trimblemaps.navigation.base.trip.model](./package-summary.md)

## Class RouteStepProgress.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteStepProgress.Builder

    ```

    Builder of [RouteStepProgress](./RouteStepProgress.md)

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
        | `[RouteStepProgress.Builder](#RouteStepProgress.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[stepIndex](./RouteStepProgress.Builder.md#stepIndex\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) stepIndex)` | Index representing the current step the user is on |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[intersectionIndex](./RouteStepProgress.Builder.md#intersectionIndex\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) intersectionIndex)` | Index representing the current intersection the user is on |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[step](./RouteStepProgress.Builder.md#step\(com.trimblemaps.api.directions.v1.models.LegStep\))(LegStep step)` | Returns the current step the user is traversing along |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[stepPoints](./RouteStepProgress.Builder.md#stepPoints\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point> stepPoints)` | A list of points that represent the current step geometry |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[distanceRemaining](./RouteStepProgress.Builder.md#distanceRemaining\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) distanceRemaining)` | Total distance in meters from user to end of step |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[distanceTraveled](./RouteStepProgress.Builder.md#distanceTraveled\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) distanceTraveled)` | Returns distance user has traveled along current step in unit meters |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[fractionTraveled](./RouteStepProgress.Builder.md#fractionTraveled\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) fractionTraveled)` | The fraction traveled along the current step. |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[durationRemaining](./RouteStepProgress.Builder.md#durationRemaining\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) durationRemaining)` | The duration remaining in seconds until the user reaches the end of the current step |
        | `final [RouteStepProgress](./RouteStepProgress.md)` | `[build](./RouteStepProgress.Builder.md#build\(\))()` | Build new instance of [RouteStepProgress](./RouteStepProgress.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteStepProgress.Builder

            ```
            RouteStepProgress.Builder()
            ```

    -   ### Method Detail

        -   #### stepIndex

            ```
             final RouteStepProgress.Builder stepIndex(Integer stepIndex)
            ```

            Index representing the current step the user is on

        -   #### intersectionIndex

            ```
             final RouteStepProgress.Builder intersectionIndex(Integer intersectionIndex)
            ```

            Index representing the current intersection the user is on

        -   #### step

            ```
             final RouteStepProgress.Builder step(LegStep step)
            ```

            Returns the current step the user is traversing along

        -   #### stepPoints

            ```
             final RouteStepProgress.Builder stepPoints(List<Point> stepPoints)
            ```

            A list of points that represent the current step geometry

        -   #### distanceRemaining

            ```
             final RouteStepProgress.Builder distanceRemaining(Float distanceRemaining)
            ```

            Total distance in meters from user to end of step

        -   #### distanceTraveled

            ```
             final RouteStepProgress.Builder distanceTraveled(Float distanceTraveled)
            ```

            Returns distance user has traveled along current step in unit meters

        -   #### fractionTraveled

            ```
             final RouteStepProgress.Builder fractionTraveled(Float fractionTraveled)
            ```

            The fraction traveled along the current step. This is a float value between 0 and 1 and isn't guaranteed to reach 1 before the user reaches the next step (if another step exist in route)

        -   #### durationRemaining

            ```
             final RouteStepProgress.Builder durationRemaining(Double durationRemaining)
            ```

            The duration remaining in seconds until the user reaches the end of the current step

        -   #### build

            ```
             final RouteStepProgress build()
            ```

            Build new instance of [RouteStepProgress](./RouteStepProgress.md)
