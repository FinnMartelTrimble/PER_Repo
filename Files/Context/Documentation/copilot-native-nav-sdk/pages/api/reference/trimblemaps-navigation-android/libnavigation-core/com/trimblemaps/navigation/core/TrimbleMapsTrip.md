---
title: "TrimbleMapsTrip 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/TrimbleMapsTrip.html"
fetched_at: "2026-11-03T23:53:30.231Z"
---

Package [com.trimblemaps.navigation.core](./package-summary.md)

## Class TrimbleMapsTrip

-   **All Implemented Interfaces:**

    * * *

    ```
    @UiThread()
    public final class TrimbleMapsTrip

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[name](./TrimbleMapsTrip.md#name)` |  |
        | `private [TripStatus](./trip/model/TripStatus.md)` | `[status](./TrimbleMapsTrip.md#status)` |  |
        | `private final [Location](https://developer.android.com/reference/kotlin/android/location/Location.html)` | `[lastRawLocation](./TrimbleMapsTrip.md#lastRawLocation)` |  |
        | `private final [Location](https://developer.android.com/reference/kotlin/android/location/Location.html)` | `[lastEnhancedLocation](./TrimbleMapsTrip.md#lastEnhancedLocation)` |  |
        | `private [TripOptions](./TripOptions.md)` | `[options](./TrimbleMapsTrip.md#options)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[TripStop](./trip/model/TripStop.md)>` | `[stops](./TrimbleMapsTrip.md#stops)` |  |
        | `private final [TripStop](./trip/model/TripStop.md)` | `[nextOpenStop](./TrimbleMapsTrip.md#nextOpenStop)` |  |
        | `private [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[selectedRouteIndex](./TrimbleMapsTrip.md#selectedRouteIndex)` |  |
        | `private DirectionsResponse` | `[lastRemainingDirectionsResponse](./TrimbleMapsTrip.md#lastRemainingDirectionsResponse)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute>` | `[routes](./TrimbleMapsTrip.md#routes)` |  |
        | `private final DirectionsRoute` | `[selectedRoute](./TrimbleMapsTrip.md#selectedRoute)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[parentManagedRouteId](./TrimbleMapsTrip.md#parentManagedRouteId)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[managedRouteId](./TrimbleMapsTrip.md#managedRouteId)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[completedStops](./TrimbleMapsTrip.md#completedStops)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[openStops](./TrimbleMapsTrip.md#openStops)` |  |
        | `private [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)>` | `[customizedCategoryIds](./TrimbleMapsTrip.md#customizedCategoryIds)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TrimbleMapsTrip](#TrimbleMapsTrip\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getName](./TrimbleMapsTrip.md#getName\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setName](./TrimbleMapsTrip.md#setName\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) name)` |  |
        | `final [TripStatus](./trip/model/TripStatus.md)` | `[getStatus](./TrimbleMapsTrip.md#getStatus\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setStatus](./TrimbleMapsTrip.md#setStatus\(com.trimblemaps.navigation.core.trip.model.TripStatus\))([TripStatus](./trip/model/TripStatus.md) status)` |  |
        | `final [Location](https://developer.android.com/reference/kotlin/android/location/Location.html)` | `[getLastRawLocation](./TrimbleMapsTrip.md#getLastRawLocation\(\))()` |  |
        | `final [Location](https://developer.android.com/reference/kotlin/android/location/Location.html)` | `[getLastEnhancedLocation](./TrimbleMapsTrip.md#getLastEnhancedLocation\(\))()` |  |
        | `final [TripOptions](./TripOptions.md)` | `[getOptions](./TrimbleMapsTrip.md#getOptions\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setOptions](./TrimbleMapsTrip.md#setOptions\(com.trimblemaps.navigation.core.TripOptions\))([TripOptions](./TripOptions.md) options)` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[TripStop](./trip/model/TripStop.md)>` | `[getStops](./TrimbleMapsTrip.md#getStops\(\))()` |  |
        | `final [TripStop](./trip/model/TripStop.md)` | `[getNextOpenStop](./TrimbleMapsTrip.md#getNextOpenStop\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getSelectedRouteIndex](./TrimbleMapsTrip.md#getSelectedRouteIndex\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setSelectedRouteIndex](./TrimbleMapsTrip.md#setSelectedRouteIndex\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) selectedRouteIndex)` |  |
        | `final DirectionsResponse` | `[getLastRemainingDirectionsResponse](./TrimbleMapsTrip.md#getLastRemainingDirectionsResponse\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setLastRemainingDirectionsResponse](./TrimbleMapsTrip.md#setLastRemainingDirectionsResponse\(com.trimblemaps.api.directions.v1.models.DirectionsResponse\))(DirectionsResponse lastRemainingDirectionsResponse)` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute>` | `[getRoutes](./TrimbleMapsTrip.md#getRoutes\(\))()` |  |
        | `final DirectionsRoute` | `[getSelectedRoute](./TrimbleMapsTrip.md#getSelectedRoute\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getParentManagedRouteId](./TrimbleMapsTrip.md#getParentManagedRouteId\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getManagedRouteId](./TrimbleMapsTrip.md#getManagedRouteId\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getCompletedStops](./TrimbleMapsTrip.md#getCompletedStops\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getOpenStops](./TrimbleMapsTrip.md#getOpenStops\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)>` | `[getCustomizedCategoryIds](./TrimbleMapsTrip.md#getCustomizedCategoryIds\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setCustomizedCategoryIds](./TrimbleMapsTrip.md#setCustomizedCategoryIds\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)> customizedCategoryIds)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[addStop](./TrimbleMapsTrip.md#addStop\(com.trimblemaps.navigation.core.trip.model.TripStop\))([TripStop](./trip/model/TripStop.md) stop)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[insertStop](./TrimbleMapsTrip.md#insertStop\(com.trimblemaps.navigation.core.trip.model.TripStop,java.lang.Integer\))([TripStop](./trip/model/TripStop.md) stop, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) atIndex)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[moveStop](./TrimbleMapsTrip.md#moveStop\(java.lang.Integer,java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) from, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) to)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateStop](./TrimbleMapsTrip.md#updateStop\(com.trimblemaps.navigation.core.trip.model.TripStop,java.lang.Integer\))([TripStop](./trip/model/TripStop.md) stop, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) atIndex)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateStopStatus](./TrimbleMapsTrip.md#updateStopStatus\(com.trimblemaps.navigation.core.trip.model.TripStopStatus,java.lang.Integer\))([TripStopStatus](./trip/model/TripStopStatus.md) status, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) atIndex)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[removeStop](./TrimbleMapsTrip.md#removeStop\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) index)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateTrip](./TrimbleMapsTrip.md#updateTrip\(com.trimblemaps.navigation.core.TrimbleMapsTrip\))([TrimbleMapsTrip](./TrimbleMapsTrip.md) newTrip)` |  |
        | `final RouteOptions` | `[fullTripRouteOptions](./TrimbleMapsTrip.md#fullTripRouteOptions\(\))()` |  |
        | `final RouteOptions` | `[remainingTripRouteOptions](./TrimbleMapsTrip.md#remainingTripRouteOptions\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onDestroy](./TrimbleMapsTrip.md#onDestroy\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerRouteProgressObserver](./TrimbleMapsTrip.md#registerRouteProgressObserver\(com.trimblemaps.navigation.core.trip.session.RouteProgressObserver\))([RouteProgressObserver](./trip/session/RouteProgressObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterRouteProgressObserver](./TrimbleMapsTrip.md#unregisterRouteProgressObserver\(com.trimblemaps.navigation.core.trip.session.RouteProgressObserver\))([RouteProgressObserver](./trip/session/RouteProgressObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterOffRouteObserver](./TrimbleMapsTrip.md#unregisterOffRouteObserver\(com.trimblemaps.navigation.core.trip.session.OffRouteObserver\))([OffRouteObserver](./trip/session/OffRouteObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerOffRouteObserver](./TrimbleMapsTrip.md#registerOffRouteObserver\(com.trimblemaps.navigation.core.trip.session.OffRouteObserver\))([OffRouteObserver](./trip/session/OffRouteObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerTripObserver](./TrimbleMapsTrip.md#registerTripObserver\(com.trimblemaps.navigation.core.TripObserver\))([TripObserver](./TripObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterTripObserver](./TrimbleMapsTrip.md#unregisterTripObserver\(com.trimblemaps.navigation.core.TripObserver\))([TripObserver](./TripObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerTripDirectionsObserver](./TrimbleMapsTrip.md#registerTripDirectionsObserver\(com.trimblemaps.navigation.core.TripDirectionsObserver\))([TripDirectionsObserver](./TripDirectionsObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterTripDirectionsObserver](./TrimbleMapsTrip.md#unregisterTripDirectionsObserver\(com.trimblemaps.navigation.core.TripDirectionsObserver\))([TripDirectionsObserver](./TripDirectionsObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[subscribeToNavigation](./TrimbleMapsTrip.md#subscribeToNavigation\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\))([TrimbleMapsNavigation](./TrimbleMapsNavigation.md) navigation)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unsubscribeFromNavigation](./TrimbleMapsTrip.md#unsubscribeFromNavigation\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute>` | `[getNavigationRoutes](./TrimbleMapsTrip.md#getNavigationRoutes\(\))()` | Returns the current list of routes in the active navigation (if this trip is subscribed to the navigation), otherwise null |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[completeNextStop](./TrimbleMapsTrip.md#completeNextStop\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateStatus](./TrimbleMapsTrip.md#updateStatus\(com.trimblemaps.navigation.core.trip.model.TripStatus\))([TripStatus](./trip/model/TripStatus.md) tripStatus)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[fetchRemainingRoute](./TrimbleMapsTrip.md#fetchRemainingRoute\(retrofit2.Callback\))(Callback<DirectionsResponse> callback)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[fetchFullRoute](./TrimbleMapsTrip.md#fetchFullRoute\(retrofit2.Callback\))(Callback<DirectionsResponse> callback)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cancelRunningRequest](./TrimbleMapsTrip.md#cancelRunningRequest\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setCustomizedCategories](./TrimbleMapsTrip.md#setCustomizedCategories\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)> categories)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsTrip

            ```
            TrimbleMapsTrip()
            ```

    -   ### Method Detail

        -   #### getName

            ```
             final String getName()
            ```

        -   #### setName

            ```
             final Unit setName(String name)
            ```

        -   #### getStatus

            ```
             final TripStatus getStatus()
            ```

        -   #### setStatus

            ```
             final Unit setStatus(TripStatus status)
            ```

        -   #### getLastRawLocation

            ```
             final Location getLastRawLocation()
            ```

        -   #### getLastEnhancedLocation

            ```
             final Location getLastEnhancedLocation()
            ```

        -   #### getOptions

            ```
             final TripOptions getOptions()
            ```

        -   #### setOptions

            ```
             final Unit setOptions(TripOptions options)
            ```

        -   #### getStops

            ```
             final List<TripStop> getStops()
            ```

        -   #### getNextOpenStop

            ```
             final TripStop getNextOpenStop()
            ```

        -   #### getSelectedRouteIndex

            ```
             final Integer getSelectedRouteIndex()
            ```

        -   #### setSelectedRouteIndex

            ```
             final Unit setSelectedRouteIndex(Integer selectedRouteIndex)
            ```

        -   #### getLastRemainingDirectionsResponse

            ```
             final DirectionsResponse getLastRemainingDirectionsResponse()
            ```

        -   #### setLastRemainingDirectionsResponse

            ```
             final Unit setLastRemainingDirectionsResponse(DirectionsResponse lastRemainingDirectionsResponse)
            ```

        -   #### getRoutes

            ```
             final List<DirectionsRoute> getRoutes()
            ```

        -   #### getSelectedRoute

            ```
             final DirectionsRoute getSelectedRoute()
            ```

        -   #### getParentManagedRouteId

            ```
             final String getParentManagedRouteId()
            ```

        -   #### getManagedRouteId

            ```
             final String getManagedRouteId()
            ```

        -   #### getCompletedStops

            ```
             final Integer getCompletedStops()
            ```

        -   #### getOpenStops

            ```
             final Integer getOpenStops()
            ```

        -   #### getCustomizedCategoryIds

            ```
             final List<Integer> getCustomizedCategoryIds()
            ```

        -   #### setCustomizedCategoryIds

            ```
             final Unit setCustomizedCategoryIds(List<Integer> customizedCategoryIds)
            ```

        -   #### addStop

            ```
             final Unit addStop(TripStop stop)
            ```

        -   #### insertStop

            ```
             final Unit insertStop(TripStop stop, Integer atIndex)
            ```

        -   #### moveStop

            ```
             final Unit moveStop(Integer from, Integer to)
            ```

        -   #### updateStop

            ```
             final Unit updateStop(TripStop stop, Integer atIndex)
            ```

        -   #### updateStopStatus

            ```
             final Unit updateStopStatus(TripStopStatus status, Integer atIndex)
            ```

        -   #### removeStop

            ```
             final Unit removeStop(Integer index)
            ```

        -   #### updateTrip

            ```
             final Unit updateTrip(TrimbleMapsTrip newTrip)
            ```

        -   #### fullTripRouteOptions

            ```
             final RouteOptions fullTripRouteOptions()
            ```

        -   #### remainingTripRouteOptions

            ```
             final RouteOptions remainingTripRouteOptions()
            ```

        -   #### onDestroy

            ```
             final Unit onDestroy()
            ```

        -   #### registerRouteProgressObserver

            ```
             final Unit registerRouteProgressObserver(RouteProgressObserver observer)
            ```

        -   #### unregisterRouteProgressObserver

            ```
             final Unit unregisterRouteProgressObserver(RouteProgressObserver observer)
            ```

        -   #### unregisterOffRouteObserver

            ```
             final Unit unregisterOffRouteObserver(OffRouteObserver observer)
            ```

        -   #### registerOffRouteObserver

            ```
             final Unit registerOffRouteObserver(OffRouteObserver observer)
            ```

        -   #### registerTripObserver

            ```
             final Unit registerTripObserver(TripObserver observer)
            ```

        -   #### unregisterTripObserver

            ```
             final Unit unregisterTripObserver(TripObserver observer)
            ```

        -   #### registerTripDirectionsObserver

            ```
             final Unit registerTripDirectionsObserver(TripDirectionsObserver observer)
            ```

        -   #### unregisterTripDirectionsObserver

            ```
             final Unit unregisterTripDirectionsObserver(TripDirectionsObserver observer)
            ```

        -   #### subscribeToNavigation

            ```
             final Unit subscribeToNavigation(TrimbleMapsNavigation navigation)
            ```

        -   #### unsubscribeFromNavigation

            ```
             final Unit unsubscribeFromNavigation()
            ```

        -   #### getNavigationRoutes

            ```
             final List<DirectionsRoute> getNavigationRoutes()
            ```

            Returns the current list of routes in the active navigation (if this trip is subscribed to the navigation), otherwise null

        -   #### completeNextStop

            ```
             final Unit completeNextStop()
            ```

        -   #### updateStatus

            ```
             final Unit updateStatus(TripStatus tripStatus)
            ```

        -   #### fetchRemainingRoute

            ```
             final Unit fetchRemainingRoute(Callback<DirectionsResponse> callback)
            ```

        -   #### fetchFullRoute

            ```
             final Unit fetchFullRoute(Callback<DirectionsResponse> callback)
            ```

        -   #### cancelRunningRequest

            ```
             final Unit cancelRunningRequest()
            ```

        -   #### setCustomizedCategories

            ```
             final Unit setCustomizedCategories(List<Integer> categories)
            ```
