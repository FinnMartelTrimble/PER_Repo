---
title: "RouteStepProgress"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/RouteStepProgress.html"
fetched_at: "2026-11-03T23:56:14.479Z"
---

Package [com.trimblemaps.navigation.base.trip.model](./package-summary.md)

## Class RouteStepProgress

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteStepProgress

    ```

    This is a progress object specific to the current step the user is on.

    The latest route step progress object can be obtained through the com.trimblemaps.navigation.core.trip.session.RouteProgressObserver. Note that the route step progress object's immutable.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | Builder of [RouteStepProgress](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/com/trimblemaps/navigation/base/trip/model/RouteStepProgress.html) |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[stepIndex](./RouteStepProgress.md#stepIndex)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[intersectionIndex](./RouteStepProgress.md#intersectionIndex)` |  |
        | `private final LegStep` | `[step](./RouteStepProgress.md#step)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point>` | `[stepPoints](./RouteStepProgress.md#stepPoints)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[distanceRemaining](./RouteStepProgress.md#distanceRemaining)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[distanceTraveled](./RouteStepProgress.md#distanceTraveled)` |  |
        | `private final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[fractionTraveled](./RouteStepProgress.md#fractionTraveled)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[durationRemaining](./RouteStepProgress.md#durationRemaining)` |  |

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
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getStepIndex](./RouteStepProgress.md#getStepIndex\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getIntersectionIndex](./RouteStepProgress.md#getIntersectionIndex\(\))()` |  |
        | `final LegStep` | `[getStep](./RouteStepProgress.md#getStep\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point>` | `[getStepPoints](./RouteStepProgress.md#getStepPoints\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getDistanceRemaining](./RouteStepProgress.md#getDistanceRemaining\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getDistanceTraveled](./RouteStepProgress.md#getDistanceTraveled\(\))()` |  |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getFractionTraveled](./RouteStepProgress.md#getFractionTraveled\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getDurationRemaining](./RouteStepProgress.md#getDurationRemaining\(\))()` |  |
        | `final [RouteStepProgress.Builder](./RouteStepProgress.Builder.md)` | `[toBuilder](./RouteStepProgress.md#toBuilder\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./RouteStepProgress.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./RouteStepProgress.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteStepProgress.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getStepIndex

            ```
             final Integer getStepIndex()
            ```

        -   #### getIntersectionIndex

            ```
             final Integer getIntersectionIndex()
            ```

        -   #### getStep

            ```
             final LegStep getStep()
            ```

        -   #### getStepPoints

            ```
             final List<Point> getStepPoints()
            ```

        -   #### getDistanceRemaining

            ```
             final Float getDistanceRemaining()
            ```

        -   #### getDistanceTraveled

            ```
             final Float getDistanceTraveled()
            ```

        -   #### getFractionTraveled

            ```
             final Float getFractionTraveled()
            ```

        -   #### getDurationRemaining

            ```
             final Double getDurationRemaining()
            ```

        -   #### toBuilder

            ```
             final RouteStepProgress.Builder toBuilder()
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
