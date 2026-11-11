---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/RouteLegProgress.Builder.html"
fetched_at: "2026-11-03T23:56:46.389Z"
---

Package [com.trimblemaps.navigation.base.trip.model](./package-summary.md)

## Class RouteLegProgress.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteLegProgress.Builder

    ```

    Builder of [RouteLegProgress](./RouteLegProgress.md).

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
        | `[RouteLegProgress.Builder](#RouteLegProgress.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[legIndex](./RouteLegProgress.Builder.md#legIndex\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex)` | Index representing the current leg the user is on. |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[geometryIndex](./RouteLegProgress.Builder.md#geometryIndex\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) geometryIndex)` |  |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[routeLeg](./RouteLegProgress.Builder.md#routeLeg\(com.trimblemaps.api.directions.v1.models.RouteLeg\))(RouteLeg routeLeg)` | RouteLeg geometry |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[distanceTraveled](./RouteLegProgress.Builder.md#distanceTraveled\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) distanceTraveled)` | Total distance traveled in meters along current leg |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[distanceRemaining](./RouteLegProgress.Builder.md#distanceRemaining\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) distanceRemaining)` | The distance remaining in meters until the user reaches the end of the leg |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[durationRemaining](./RouteLegProgress.Builder.md#durationRemaining\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) durationRemaining)` | The duration remaining in seconds until the user reaches the end of the current step |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[fractionTraveled](./RouteLegProgress.Builder.md#fractionTraveled\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) fractionTraveled)` | The fraction traveled along the current leg, this is a float value between 0 and 1 and isn't guaranteed to reach 1 before the user reaches the next waypoint |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[currentStepProgress](./RouteLegProgress.Builder.md#currentStepProgress\(com.trimblemaps.navigation.base.trip.model.RouteStepProgress\))([RouteStepProgress](./RouteStepProgress.md) currentStepProgress)` | [RouteStepProgress](./RouteStepProgress.md) object with information about the particular step the user is currently on |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[upcomingStep](./RouteLegProgress.Builder.md#upcomingStep\(com.trimblemaps.api.directions.v1.models.LegStep\))(LegStep upcomingStep)` | Next/upcoming step immediately after the current step. |
        | `final [RouteLegProgress](./RouteLegProgress.md)` | `[build](./RouteLegProgress.Builder.md#build\(\))()` | Build new instance of [RouteLegProgress](./RouteLegProgress.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteLegProgress.Builder

            ```
            RouteLegProgress.Builder()
            ```

    -   ### Method Detail

        -   #### legIndex

            ```
             final RouteLegProgress.Builder legIndex(Integer legIndex)
            ```

            Index representing the current leg the user is on. If the directions route currently in use contains more then two waypoints, the route is likely to have multiple legs representing the distance between the two points.

        -   #### geometryIndex

            ```
             final RouteLegProgress.Builder geometryIndex(Integer geometryIndex)
            ```

        -   #### routeLeg

            ```
             final RouteLegProgress.Builder routeLeg(RouteLeg routeLeg)
            ```

            RouteLeg geometry

        -   #### distanceTraveled

            ```
             final RouteLegProgress.Builder distanceTraveled(Float distanceTraveled)
            ```

            Total distance traveled in meters along current leg

        -   #### distanceRemaining

            ```
             final RouteLegProgress.Builder distanceRemaining(Float distanceRemaining)
            ```

            The distance remaining in meters until the user reaches the end of the leg

        -   #### durationRemaining

            ```
             final RouteLegProgress.Builder durationRemaining(Double durationRemaining)
            ```

            The duration remaining in seconds until the user reaches the end of the current step

        -   #### fractionTraveled

            ```
             final RouteLegProgress.Builder fractionTraveled(Float fractionTraveled)
            ```

            The fraction traveled along the current leg, this is a float value between 0 and 1 and isn't guaranteed to reach 1 before the user reaches the next waypoint

        -   #### currentStepProgress

            ```
             final RouteLegProgress.Builder currentStepProgress(RouteStepProgress currentStepProgress)
            ```

            [RouteStepProgress](./RouteStepProgress.md) object with information about the particular step the user is currently on

        -   #### upcomingStep

            ```
             final RouteLegProgress.Builder upcomingStep(LegStep upcomingStep)
            ```

            Next/upcoming step immediately after the current step. If the user is on the last step on the last leg, this will return null since a next step doesn't exist

        -   #### build

            ```
             final RouteLegProgress build()
            ```

            Build new instance of [RouteLegProgress](./RouteLegProgress.md)
