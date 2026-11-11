---
title: "TripStop 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TripStop.html"
fetched_at: "2026-11-03T23:54:16.763Z"
---

Package [com.trimblemaps.navigation.core.trip.model](./package-summary.md)

## Class TripStop

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TripStop

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[arrival](./TripStop.md#arrival)` |  |
        | `private [TripStopStatus](./TripStopStatus.md)` | `[status](./TripStop.md#status)` |  |
        | `private [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[approach](./TripStop.md#approach)` |  |
        | `private [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[bearing](./TripStop.md#bearing)` |  |
        | `private [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[bearingTolerance](./TripStop.md#bearingTolerance)` |  |
        | `private [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[radius](./TripStop.md#radius)` |  |
        | `private [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isWayPoint](./TripStop.md#isWayPoint\(\))` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isOpen](./TripStop.md#isOpen\(\))` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isArrived](./TripStop.md#isArrived\(\))` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isCanceled](./TripStop.md#isCanceled\(\))` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isCompleted](./TripStop.md#isCompleted\(\))` |  |
        | `private final TrimbleMapsLocation` | `[trimbleMapsLocation](./TripStop.md#trimbleMapsLocation)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TripStop](#TripStop\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(TrimbleMapsLocation trimbleMapsLocation)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getArrival](./TripStop.md#getArrival\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setArrival](./TripStop.md#setArrival\(java.util.Date\))([Date](https://developer.android.com/reference/kotlin/java/util/Date.html) arrival)` |  |
        | `final [TripStopStatus](./TripStopStatus.md)` | `[getStatus](./TripStop.md#getStatus\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setStatus](./TripStop.md#setStatus\(com.trimblemaps.navigation.core.trip.model.TripStopStatus\))([TripStopStatus](./TripStopStatus.md) status)` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getApproach](./TripStop.md#getApproach\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setApproach](./TripStop.md#setApproach\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) approach)` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getBearing](./TripStop.md#getBearing\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setBearing](./TripStop.md#setBearing\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) bearing)` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getBearingTolerance](./TripStop.md#getBearingTolerance\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setBearingTolerance](./TripStop.md#setBearingTolerance\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) bearingTolerance)` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getRadius](./TripStop.md#getRadius\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setRadius](./TripStop.md#setRadius\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) radius)` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isWayPoint](./TripStop.md#isWayPoint\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setWayPoint](./TripStop.md#setWayPoint\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isWayPoint)` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isOpen](./TripStop.md#isOpen\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isArrived](./TripStop.md#isArrived\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isCanceled](./TripStop.md#isCanceled\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isCompleted](./TripStop.md#isCompleted\(\))()` |  |
        | `final TrimbleMapsLocation` | `[getTrimbleMapsLocation](./TripStop.md#getTrimbleMapsLocation\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateStatus](./TripStop.md#updateStatus\(com.trimblemaps.navigation.core.trip.model.TripStopStatus\))([TripStopStatus](./TripStopStatus.md) stopStatus)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TripStop

            ```
            TripStop(TrimbleMapsLocation trimbleMapsLocation)
            ```

    -   ### Method Detail

        -   #### getArrival

            ```
             final Date getArrival()
            ```

        -   #### setArrival

            ```
             final Unit setArrival(Date arrival)
            ```

        -   #### getStatus

            ```
             final TripStopStatus getStatus()
            ```

        -   #### setStatus

            ```
             final Unit setStatus(TripStopStatus status)
            ```

        -   #### getApproach

            ```
             final String getApproach()
            ```

        -   #### setApproach

            ```
             final Unit setApproach(String approach)
            ```

        -   #### getBearing

            ```
             final Double getBearing()
            ```

        -   #### setBearing

            ```
             final Unit setBearing(Double bearing)
            ```

        -   #### getBearingTolerance

            ```
             final Double getBearingTolerance()
            ```

        -   #### setBearingTolerance

            ```
             final Unit setBearingTolerance(Double bearingTolerance)
            ```

        -   #### getRadius

            ```
             final Double getRadius()
            ```

        -   #### setRadius

            ```
             final Unit setRadius(Double radius)
            ```

        -   #### isWayPoint

            ```
             final Boolean isWayPoint()
            ```

        -   #### setWayPoint

            ```
             final Unit setWayPoint(Boolean isWayPoint)
            ```

        -   #### isOpen

            ```
             final Boolean isOpen()
            ```

        -   #### isArrived

            ```
             final Boolean isArrived()
            ```

        -   #### isCanceled

            ```
             final Boolean isCanceled()
            ```

        -   #### isCompleted

            ```
             final Boolean isCompleted()
            ```

        -   #### getTrimbleMapsLocation

            ```
             final TrimbleMapsLocation getTrimbleMapsLocation()
            ```

        -   #### updateStatus

            ```
             final Unit updateStatus(TripStopStatus stopStatus)
            ```
