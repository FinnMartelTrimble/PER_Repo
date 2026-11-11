---
title: "RouteLegProgress"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/RouteLegProgress.html"
fetched_at: "2026-11-03T23:56:12.355Z"
---

Package [com.trimblemaps.navigation.base.trip.model](./package-summary.md)

## Class RouteLegProgress

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteLegProgress

    ```

    This is a progress object specific to the current leg the user is on. If there is only one leg in the directions route, much of this information will be identical to the parent [RouteProgress](./RouteProgress.md).

    The latest route leg progress object can be obtained through the com.trimblemaps.navigation.core.trip.session.RouteProgressObserver. Note that the route leg progress object's immutable.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | Builder of [RouteLegProgress](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/com/trimblemaps/navigation/base/trip/model/RouteLegProgress.html). |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[legIndex](./RouteLegProgress.md#legIndex)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[geometryIndex](./RouteLegProgress.md#geometryIndex)` |  |
        | `private final RouteLeg` | `[routeLeg](./RouteLegProgress.md#routeLeg)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[distanceTraveled](./RouteLegProgress.md#distanceTraveled)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[distanceRemaining](./RouteLegProgress.md#distanceRemaining)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[durationRemaining](./RouteLegProgress.md#durationRemaining)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[fractionTraveled](./RouteLegProgress.md#fractionTraveled)` |  |
        | `private final [RouteStepProgress](./RouteStepProgress.md)` | `[currentStepProgress](./RouteLegProgress.md#currentStepProgress)` |  |
        | `private final LegStep` | `[upcomingStep](./RouteLegProgress.md#upcomingStep)` |  |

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
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getLegIndex](./RouteLegProgress.md#getLegIndex\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getGeometryIndex](./RouteLegProgress.md#getGeometryIndex\(\))()` |  |
        | `final RouteLeg` | `[getRouteLeg](./RouteLegProgress.md#getRouteLeg\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getDistanceTraveled](./RouteLegProgress.md#getDistanceTraveled\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getDistanceRemaining](./RouteLegProgress.md#getDistanceRemaining\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getDurationRemaining](./RouteLegProgress.md#getDurationRemaining\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getFractionTraveled](./RouteLegProgress.md#getFractionTraveled\(\))()` |  |
        | `final [RouteStepProgress](./RouteStepProgress.md)` | `[getCurrentStepProgress](./RouteLegProgress.md#getCurrentStepProgress\(\))()` |  |
        | `final LegStep` | `[getUpcomingStep](./RouteLegProgress.md#getUpcomingStep\(\))()` |  |
        | `final [RouteLegProgress.Builder](./RouteLegProgress.Builder.md)` | `[toBuilder](./RouteLegProgress.md#toBuilder\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./RouteLegProgress.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./RouteLegProgress.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteLegProgress.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getLegIndex

            ```
             final Integer getLegIndex()
            ```

        -   #### getGeometryIndex

            ```
             final Integer getGeometryIndex()
            ```

        -   #### getRouteLeg

            ```
             final RouteLeg getRouteLeg()
            ```

        -   #### getDistanceTraveled

            ```
             final Float getDistanceTraveled()
            ```

        -   #### getDistanceRemaining

            ```
             final Float getDistanceRemaining()
            ```

        -   #### getDurationRemaining

            ```
             final Double getDurationRemaining()
            ```

        -   #### getFractionTraveled

            ```
             final Float getFractionTraveled()
            ```

        -   #### getCurrentStepProgress

            ```
             final RouteStepProgress getCurrentStepProgress()
            ```

        -   #### getUpcomingStep

            ```
             final LegStep getUpcomingStep()
            ```

        -   #### toBuilder

            ```
             final RouteLegProgress.Builder toBuilder()
            ```

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.
