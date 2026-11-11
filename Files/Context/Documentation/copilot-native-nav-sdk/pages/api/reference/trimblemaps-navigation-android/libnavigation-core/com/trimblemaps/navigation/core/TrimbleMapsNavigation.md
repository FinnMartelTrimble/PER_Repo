---
title: "TrimbleMapsNavigation 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/TrimbleMapsNavigation.html"
fetched_at: "2026-11-03T23:53:27.894Z"
---

Package [com.trimblemaps.navigation.core](./package-summary.md)

## Class TrimbleMapsNavigation

-   **All Implemented Interfaces:**

    * * *

    ```
    @UiThread()
    public final class TrimbleMapsNavigation

    ```

    An entry point for interacting with the TrimbleMaps Navigation SDK.

    Only one instance of this class should be used per application process. Use [TrimbleMapsNavigationProvider](./TrimbleMapsNavigationProvider.md) to easily manage the instance across lifecycle.

    Feel free to visit our docs pages and examples before diving in!

    The [TrimbleMapsNavigation](./TrimbleMapsNavigation.md) implementation can enter into a couple of internal states:

    -   `Idle`

    -   `Free Drive`

    -   `Active Guidance`

    The SDK starts off in an `Idle` state.

    Whenever the [startTripSession](./TrimbleMapsNavigation.md#startTripSession\(\)) is called, the SDK will enter the `Free Drive` state starting to request and propagate location updates via the [LocationObserver](./trip/session/LocationObserver.md).

    This observer provides 2 location update values in mixed intervals - either the raw one received from the provided LocationEngine or the enhanced one map-matched internally using SDK's native capabilities.

    In `Free Drive` mode, the enhanced location is computed using nearby to user location's routing tiles that are continuously updating in the background. This can be configured using the OnboardRouterOptions in the NavigationOptions.

    If the session is stopped, the SDK will stop listening for raw location updates and enter the `Idle` state.

    A route can be requested with [requestRoutes](./TrimbleMapsNavigation.md#requestRoutes\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\)). If the request is successful and returns a non-empty list of routes in the [RoutesObserver](./directions/session/RoutesObserver.md), the first route at index 0 is going to be chosen as a primary one.

    If the SDK is in an `Idle` state, it stays in this same state even when a primary route is available.

    If the SDK is already in the `Free Drive` mode or entering it whenever a primary route is available, the SDK will enter the `Active Guidance` mode instead and propagate meaningful RouteProgress.

    If a new routes request is made, or the routes are manually cleared, the SDK automatically fall back to either `Idle` or `Free Drive` state.

    You can use setRoutes to provide new routes, clear current ones, or change the route at primary index 0.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[TAG](./TrimbleMapsNavigation.md#TAG)` |  |
        | `private [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[storageDir](./TrimbleMapsNavigation.md#storageDir)` |  |
        | `private final NavigationOptions` | `[navigationOptions](./TrimbleMapsNavigation.md#navigationOptions)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TrimbleMapsNavigation](#TrimbleMapsNavigation\(com.trimblemaps.navigation.base.options.NavigationOptions\))(NavigationOptions navigationOptions)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getStorageDir](./TrimbleMapsNavigation.md#getStorageDir\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setStorageDir](./TrimbleMapsNavigation.md#setStorageDir\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) storageDir)` |  |
        | `final NavigationOptions` | `[getNavigationOptions](./TrimbleMapsNavigation.md#getNavigationOptions\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[startTripSession](./TrimbleMapsNavigation.md#startTripSession\(\))()` | Starts listening for location updates and enters an `Active Guidance` state if there's a primary route available or a `Free Drive` state otherwise. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[stopTripSession](./TrimbleMapsNavigation.md#stopTripSession\(\))()` | Stops listening for location updates and enters an `Idle` state. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[resetTripSession](./TrimbleMapsNavigation.md#resetTripSession\(\))()` | Reset the session with the same configuration. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setRouteRefreshCallback](./TrimbleMapsNavigation.md#setRouteRefreshCallback\(com.trimblemaps.navigation.base.route.RouteRefreshCallback\))(RouteRefreshCallback routeRefreshCallback)` |  |
        | `final RouteProgress` | `[getRouteProgress](./TrimbleMapsNavigation.md#getRouteProgress\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getRouteUUID](./TrimbleMapsNavigation.md#getRouteUUID\(\))()` |  |
        | `final [TripSessionState](./trip/session/TripSessionState.md)` | `[getTripSessionState](./TrimbleMapsNavigation.md#getTripSessionState\(\))()` | Return the current TripSession's state. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[requestRoutes](./TrimbleMapsNavigation.md#requestRoutes\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\))(RouteOptions routeOptions, [RoutesRequestCallback](./directions/session/RoutesRequestCallback.md) routesRequestCallback)` | Requests a route using the provided Router implementation. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[requestRoutes](./TrimbleMapsNavigation.md#requestRoutes\(com.trimblemaps.api.directions.v1.models.RouteOptions,com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\))(RouteOptions routeOptions)` | Requests a route using the provided Router implementation. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cancelRouteRequest](./TrimbleMapsNavigation.md#cancelRouteRequest\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setTrip](./TrimbleMapsNavigation.md#setTrip\(com.trimblemaps.navigation.core.TrimbleMapsTrip\))([TrimbleMapsTrip](./TrimbleMapsTrip.md) trip)` | Set a list of routes. |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute>` | `[getRoutes](./TrimbleMapsNavigation.md#getRoutes\(\))()` | Get a list of routes. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onDestroy](./TrimbleMapsNavigation.md#onDestroy\(\))()` | Call this method whenever this instance of the [TrimbleMapsNavigation](./TrimbleMapsNavigation.md) is not going to be used anymore and should release all of its resources. |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[retrieveHistory](./TrimbleMapsNavigation.md#retrieveHistory\(\))()` | API used to retrieve logged location and route progress samples for debug purposes. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[toggleHistory](./TrimbleMapsNavigation.md#toggleHistory\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isEnabled)` | API used to enable/disable location and route progress samples logs for debug purposes. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[addHistoryEvent](./TrimbleMapsNavigation.md#addHistoryEvent\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) eventType, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) eventJsonProperties)` | API used to artificially add debug events to logs. |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[retrieveSsmlAnnouncementInstruction](./TrimbleMapsNavigation.md#retrieveSsmlAnnouncementInstruction\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) index)` | API used to retrieve the SSML announcement for voice instructions. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerLocationObserver](./TrimbleMapsNavigation.md#registerLocationObserver\(com.trimblemaps.navigation.core.trip.session.LocationObserver\))([LocationObserver](./trip/session/LocationObserver.md) locationObserver)` | Registers [LocationObserver](./trip/session/LocationObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterLocationObserver](./TrimbleMapsNavigation.md#unregisterLocationObserver\(com.trimblemaps.navigation.core.trip.session.LocationObserver\))([LocationObserver](./trip/session/LocationObserver.md) locationObserver)` | Unregisters [LocationObserver](./trip/session/LocationObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerRouteProgressObserver](./TrimbleMapsNavigation.md#registerRouteProgressObserver\(com.trimblemaps.navigation.core.trip.session.RouteProgressObserver\))([RouteProgressObserver](./trip/session/RouteProgressObserver.md) routeProgressObserver)` | Registers [RouteProgressObserver](./trip/session/RouteProgressObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterRouteProgressObserver](./TrimbleMapsNavigation.md#unregisterRouteProgressObserver\(com.trimblemaps.navigation.core.trip.session.RouteProgressObserver\))([RouteProgressObserver](./trip/session/RouteProgressObserver.md) routeProgressObserver)` | Unregisters [RouteProgressObserver](./trip/session/RouteProgressObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerRerouteStateObserver](./TrimbleMapsNavigation.md#registerRerouteStateObserver\(com.trimblemaps.navigation.core.reroute.RerouteController.RerouteStateObserver\))([RerouteController.RerouteStateObserver](./reroute/RerouteController.RerouteStateObserver.md) rerouteStateObserver)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterRerouteStateObserver](./TrimbleMapsNavigation.md#unregisterRerouteStateObserver\(com.trimblemaps.navigation.core.reroute.RerouteController.RerouteStateObserver\))([RerouteController.RerouteStateObserver](./reroute/RerouteController.RerouteStateObserver.md) rerouteStateObserver)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerOnboardMapDownloadStatusObserver](./TrimbleMapsNavigation.md#registerOnboardMapDownloadStatusObserver\(com.trimblemaps.navigation.core.navigator.OnboardMapDownloadStatusListener\))([OnboardMapDownloadStatusListener](./navigator/OnboardMapDownloadStatusListener.md) onboardMapDataStatusListener)` | Registers [OnboardMapDownloadStatusListener](./navigator/OnboardMapDownloadStatusListener.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterOnboardMapDownloadStatusObserver](./TrimbleMapsNavigation.md#unregisterOnboardMapDownloadStatusObserver\(com.trimblemaps.navigation.core.navigator.OnboardMapDownloadStatusListener\))([OnboardMapDownloadStatusListener](./navigator/OnboardMapDownloadStatusListener.md) onboardMapDataStatusListener)` | Unregisters [OnboardMapDownloadStatusListener](./navigator/OnboardMapDownloadStatusListener.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerTunnelObserver](./TrimbleMapsNavigation.md#registerTunnelObserver\(com.trimblemaps.navigation.core.trip.session.TunnelObserver\))([TunnelObserver](./trip/session/TunnelObserver.md) tunnelObserver)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterTunnelObserver](./TrimbleMapsNavigation.md#unregisterTunnelObserver\(com.trimblemaps.navigation.core.trip.session.TunnelObserver\))([TunnelObserver](./trip/session/TunnelObserver.md) tunnelObserver)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerOffRouteObserver](./TrimbleMapsNavigation.md#registerOffRouteObserver\(com.trimblemaps.navigation.core.trip.session.OffRouteObserver\))([OffRouteObserver](./trip/session/OffRouteObserver.md) offRouteObserver)` | Registers [OffRouteObserver](./trip/session/OffRouteObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterOffRouteObserver](./TrimbleMapsNavigation.md#unregisterOffRouteObserver\(com.trimblemaps.navigation.core.trip.session.OffRouteObserver\))([OffRouteObserver](./trip/session/OffRouteObserver.md) offRouteObserver)` | Unregisters [OffRouteObserver](./trip/session/OffRouteObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerRoutesObserver](./TrimbleMapsNavigation.md#registerRoutesObserver\(com.trimblemaps.navigation.core.directions.session.RoutesObserver\))([RoutesObserver](./directions/session/RoutesObserver.md) routesObserver)` | Registers [RoutesObserver](./directions/session/RoutesObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterRoutesObserver](./TrimbleMapsNavigation.md#unregisterRoutesObserver\(com.trimblemaps.navigation.core.directions.session.RoutesObserver\))([RoutesObserver](./directions/session/RoutesObserver.md) routesObserver)` | Unregisters [RoutesObserver](./directions/session/RoutesObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerBannerInstructionsObserver](./TrimbleMapsNavigation.md#registerBannerInstructionsObserver\(com.trimblemaps.navigation.core.trip.session.BannerInstructionsObserver\))([BannerInstructionsObserver](./trip/session/BannerInstructionsObserver.md) bannerInstructionsObserver)` | Registers [BannerInstructionsObserver](./trip/session/BannerInstructionsObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterBannerInstructionsObserver](./TrimbleMapsNavigation.md#unregisterBannerInstructionsObserver\(com.trimblemaps.navigation.core.trip.session.BannerInstructionsObserver\))([BannerInstructionsObserver](./trip/session/BannerInstructionsObserver.md) bannerInstructionsObserver)` | Unregisters [BannerInstructionsObserver](./trip/session/BannerInstructionsObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerVoiceInstructionsObserver](./TrimbleMapsNavigation.md#registerVoiceInstructionsObserver\(com.trimblemaps.navigation.core.trip.session.VoiceInstructionsObserver\))([VoiceInstructionsObserver](./trip/session/VoiceInstructionsObserver.md) voiceInstructionsObserver)` | Registers [VoiceInstructionsObserver](./trip/session/VoiceInstructionsObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterVoiceInstructionsObserver](./TrimbleMapsNavigation.md#unregisterVoiceInstructionsObserver\(com.trimblemaps.navigation.core.trip.session.VoiceInstructionsObserver\))([VoiceInstructionsObserver](./trip/session/VoiceInstructionsObserver.md) voiceInstructionsObserver)` | Unregisters [VoiceInstructionsObserver](./trip/session/VoiceInstructionsObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerTripSessionStateObserver](./TrimbleMapsNavigation.md#registerTripSessionStateObserver\(com.trimblemaps.navigation.core.trip.session.TripSessionStateObserver\))([TripSessionStateObserver](./trip/session/TripSessionStateObserver.md) tripSessionStateObserver)` | Registers [TripSessionStateObserver](./trip/session/TripSessionStateObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterTripSessionStateObserver](./TrimbleMapsNavigation.md#unregisterTripSessionStateObserver\(com.trimblemaps.navigation.core.trip.session.TripSessionStateObserver\))([TripSessionStateObserver](./trip/session/TripSessionStateObserver.md) tripSessionStateObserver)` | Unregisters [TripSessionStateObserver](./trip/session/TripSessionStateObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerRouteRestrictionObserver](./TrimbleMapsNavigation.md#registerRouteRestrictionObserver\(com.trimblemaps.navigation.core.trip.session.RouteRestrictionObserver\))([RouteRestrictionObserver](./trip/session/RouteRestrictionObserver.md) routeRestrictionObserver)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterRouteRestrictionObserver](./TrimbleMapsNavigation.md#unregisterRouteRestrictionObserver\(com.trimblemaps.navigation.core.trip.session.RouteRestrictionObserver\))([RouteRestrictionObserver](./trip/session/RouteRestrictionObserver.md) routeRestrictionObserver)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterAllRouteRestrictionObservers](./TrimbleMapsNavigation.md#unregisterAllRouteRestrictionObservers\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setArrivalController](./TrimbleMapsNavigation.md#setArrivalController\(com.trimblemaps.navigation.core.arrival.ArrivalController\))([ArrivalController](./arrival/ArrivalController.md) arrivalController)` | Set your own controller to determine when drivers arrived at stops via [ArrivalController](./arrival/ArrivalController.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setArrivalController](./TrimbleMapsNavigation.md#setArrivalController\(com.trimblemaps.navigation.core.arrival.ArrivalController\))()` | Set your own controller to determine when drivers arrived at stops via [ArrivalController](./arrival/ArrivalController.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setRerouteController](./TrimbleMapsNavigation.md#setRerouteController\(com.trimblemaps.navigation.core.reroute.RerouteController\))([RerouteController](./reroute/RerouteController.md) rerouteController)` | Set [RerouteController](./reroute/RerouteController.md) that's automatically invoked when user is off-route. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setRerouteController](./TrimbleMapsNavigation.md#setRerouteController\(com.trimblemaps.navigation.core.reroute.RerouteController\))()` | Set [RerouteController](./reroute/RerouteController.md) that's automatically invoked when user is off-route. |
        | `final [RerouteController](./reroute/RerouteController.md)` | `[getRerouteController](./TrimbleMapsNavigation.md#getRerouteController\(\))()` | Get currently set [RerouteController](./reroute/RerouteController.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerArrivalObserver](./TrimbleMapsNavigation.md#registerArrivalObserver\(com.trimblemaps.navigation.core.arrival.ArrivalObserver\))([ArrivalObserver](./arrival/ArrivalObserver.md) arrivalObserver)` | Registers [ArrivalObserver](./arrival/ArrivalObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterArrivalObserver](./TrimbleMapsNavigation.md#unregisterArrivalObserver\(com.trimblemaps.navigation.core.arrival.ArrivalObserver\))([ArrivalObserver](./arrival/ArrivalObserver.md) arrivalObserver)` | Unregisters [ArrivalObserver](./arrival/ArrivalObserver.md). |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[navigateNextRouteLeg](./TrimbleMapsNavigation.md#navigateNextRouteLeg\(\))()` | After arriving at a stop, this can be used to manually decide when to start navigating to the next stop. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerRouteAlertsObserver](./TrimbleMapsNavigation.md#registerRouteAlertsObserver\(com.trimblemaps.navigation.core.trip.session.RouteAlertsObserver\))([RouteAlertsObserver](./trip/session/RouteAlertsObserver.md) routeAlertsObserver)` | Registers an observer that gets notified whenever the route changes and provides the list of alerts on this new route, if there are any. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterRouteAlertsObserver](./TrimbleMapsNavigation.md#unregisterRouteAlertsObserver\(com.trimblemaps.navigation.core.trip.session.RouteAlertsObserver\))([RouteAlertsObserver](./trip/session/RouteAlertsObserver.md) routeAlertsObserver)` | Unregisters the route alerts observer. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerEHorizonObserver](./TrimbleMapsNavigation.md#registerEHorizonObserver\(com.trimblemaps.navigation.core.trip.session.EHorizonObserver\))([EHorizonObserver](./trip/session/EHorizonObserver.md) eHorizonObserver)` | Observer will be called when the EHorizon changes. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterEHorizonObserver](./TrimbleMapsNavigation.md#unregisterEHorizonObserver\(com.trimblemaps.navigation.core.trip.session.EHorizonObserver\))([EHorizonObserver](./trip/session/EHorizonObserver.md) eHorizonObserver)` | Unregisters a EHorizon observer. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerMapMatcherResultObserver](./TrimbleMapsNavigation.md#registerMapMatcherResultObserver\(com.trimblemaps.navigation.core.trip.session.MapMatcherResultObserver\))([MapMatcherResultObserver](./trip/session/MapMatcherResultObserver.md) mapMatcherResultObserver)` | Registers an observer that gets notified whenever a new enhanced location update is available with details about the status of the enhanced location. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterMapMatcherResultObserver](./TrimbleMapsNavigation.md#unregisterMapMatcherResultObserver\(com.trimblemaps.navigation.core.trip.session.MapMatcherResultObserver\))([MapMatcherResultObserver](./trip/session/MapMatcherResultObserver.md) mapMatcherResultObserver)` | Unregisters a [MapMatcherResultObserver](./trip/session/MapMatcherResultObserver.md). |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[postUserFeedback](./TrimbleMapsNavigation.md#postUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) feedbackType, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) description, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) feedbackSource, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) screenshot, [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)> feedbackSubType, [AppMetadata](./telemetry/events/AppMetadata.md) appMetadata)` | Send user feedback about an issue or problem with the Navigation SDK. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[attachFasterRouteObserver](./TrimbleMapsNavigation.md#attachFasterRouteObserver\(com.trimblemaps.navigation.core.fasterroute.FasterRouteObserver\))([FasterRouteObserver](./fasterroute/FasterRouteObserver.md) fasterRouteObserver)` | Start observing faster routes for a trip session via [FasterRouteObserver](./fasterroute/FasterRouteObserver.md) |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[detachFasterRouteObserver](./TrimbleMapsNavigation.md#detachFasterRouteObserver\(\))()` | Stop observing the possibility of faster routes. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateSensorEvent](./TrimbleMapsNavigation.md#updateSensorEvent\(android.hardware.SensorEvent\))([SensorEvent](https://developer.android.com/reference/kotlin/android/hardware/SensorEvent.html) sensorEvent)` | Sends an event to improve navigation positioning. |
        | `final static NavigationOptions.Builder` | `[defaultNavigationOptionsBuilder](./TrimbleMapsNavigation.md#defaultNavigationOptionsBuilder\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` | Returns a pre-build set of NavigationOptions with smart defaults. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsNavigation

            ```
            TrimbleMapsNavigation(NavigationOptions navigationOptions)
            ```

            **Parameters:**

            `navigationOptions` - a set of NavigationOptions used to customize various features of the SDK.

    -   ### Method Detail

        -   #### getStorageDir

            ```
             final String getStorageDir()
            ```

        -   #### setStorageDir

            ```
             final Unit setStorageDir(String storageDir)
            ```

        -   #### getNavigationOptions

            ```
             final NavigationOptions getNavigationOptions()
            ```

        -   #### startTripSession

            ```
            @RequiresPermission(anyOf = {"android.permission.ACCESS_COARSE_LOCATION", "android.permission.ACCESS_FINE_LOCATION"}) final Unit startTripSession()
            ```

            Starts listening for location updates and enters an `Active Guidance` state if there's a primary route available or a `Free Drive` state otherwise.

        -   #### stopTripSession

            ```
             final Unit stopTripSession()
            ```

            Stops listening for location updates and enters an `Idle` state.

        -   #### resetTripSession

            ```
             final Unit resetTripSession()
            ```

            Reset the session with the same configuration. The location becomes unknown, but the NavigationOptions stay the same. This can be used to transport the navigator to a new location.

        -   #### setRouteRefreshCallback

            ```
             final Unit setRouteRefreshCallback(RouteRefreshCallback routeRefreshCallback)
            ```

        -   #### getRouteProgress

            ```
             final RouteProgress getRouteProgress()
            ```

        -   #### getRouteUUID

            ```
             final String getRouteUUID()
            ```

        -   #### getTripSessionState

            ```
             final TripSessionState getTripSessionState()
            ```

            Return the current TripSession's state. The state is [TripSessionState.STARTED](./trip/session/TripSessionState.md#STARTED) when the session is active, running a foreground service and requesting and returning location updates. The state is [TripSessionState.STOPPED](./trip/session/TripSessionState.md#STOPPED) when the session is inactive.

        -   #### requestRoutes

            ```
            @JvmOverloads() final Unit requestRoutes(RouteOptions routeOptions, RoutesRequestCallback routesRequestCallback)
            ```

            Requests a route using the provided Router implementation. If the request succeeds and the SDK enters an `Active Guidance` state, meaningful RouteProgress updates will be available.

            Use [RoutesObserver](./directions/session/RoutesObserver.md) and [TrimbleMapsNavigation.registerRoutesObserver](./TrimbleMapsNavigation.md#registerRoutesObserver\(com.trimblemaps.navigation.core.directions.session.RoutesObserver\)) to observe whenever the routes list reference managed by the SDK changes, regardless of a source.

            Use TrimbleMapsNavigation.setRoutes to supply a transformed list of routes, or a list from an external source, to be managed by the SDK.

            **Parameters:**

            `routeOptions` - params for the route request

            `routesRequestCallback` - listener that gets notified when request state changes

        -   #### requestRoutes

            ```
            @JvmOverloads() final Unit requestRoutes(RouteOptions routeOptions)
            ```

            Requests a route using the provided Router implementation. If the request succeeds and the SDK enters an `Active Guidance` state, meaningful RouteProgress updates will be available.

            Use [RoutesObserver](./directions/session/RoutesObserver.md) and [TrimbleMapsNavigation.registerRoutesObserver](./TrimbleMapsNavigation.md#registerRoutesObserver\(com.trimblemaps.navigation.core.directions.session.RoutesObserver\)) to observe whenever the routes list reference managed by the SDK changes, regardless of a source.

            Use TrimbleMapsNavigation.setRoutes to supply a transformed list of routes, or a list from an external source, to be managed by the SDK.

            **Parameters:**

            `routeOptions` - params for the route request

        -   #### cancelRouteRequest

            ```
             final Unit cancelRouteRequest()
            ```

        -   #### setTrip

            ```
             final Unit setTrip(TrimbleMapsTrip trip)
            ```

            Set a list of routes.

            If the list is empty, the SDK will exit the `Active Guidance` state.

            If the list is not empty, the route at index 0 is going to be treated as the primary route and used for route progress calculations and off route events.

            Use [RoutesObserver](./directions/session/RoutesObserver.md) and [TrimbleMapsNavigation.registerRoutesObserver](./TrimbleMapsNavigation.md#registerRoutesObserver\(com.trimblemaps.navigation.core.directions.session.RoutesObserver\)) to observe whenever the routes list reference managed by the SDK changes, regardless of a source.

        -   #### getRoutes

            ```
             final List<DirectionsRoute> getRoutes()
            ```

            Get a list of routes.

            If the list is not empty, the route at index 0 is the one treated as the primary route and used for route progress, off route events and map-matching calculations.

        -   #### onDestroy

            ```
             final Unit onDestroy()
            ```

            Call this method whenever this instance of the [TrimbleMapsNavigation](./TrimbleMapsNavigation.md) is not going to be used anymore and should release all of its resources.

        -   #### retrieveHistory

            ```
             final String retrieveHistory()
            ```

            API used to retrieve logged location and route progress samples for debug purposes.

        -   #### toggleHistory

            ```
             final Unit toggleHistory(Boolean isEnabled)
            ```

            API used to enable/disable location and route progress samples logs for debug purposes.

        -   #### addHistoryEvent

            ```
             final Unit addHistoryEvent(String eventType, String eventJsonProperties)
            ```

            API used to artificially add debug events to logs.

        -   #### retrieveSsmlAnnouncementInstruction

            ```
             final String retrieveSsmlAnnouncementInstruction(Integer index)
            ```

            API used to retrieve the SSML announcement for voice instructions.

        -   #### registerLocationObserver

            ```
             final Unit registerLocationObserver(LocationObserver locationObserver)
            ```

            Registers [LocationObserver](./trip/session/LocationObserver.md). The updates are available whenever the trip session is started.

        -   #### unregisterLocationObserver

            ```
             final Unit unregisterLocationObserver(LocationObserver locationObserver)
            ```

            Unregisters [LocationObserver](./trip/session/LocationObserver.md).

        -   #### registerRouteProgressObserver

            ```
             final Unit registerRouteProgressObserver(RouteProgressObserver routeProgressObserver)
            ```

            Registers [RouteProgressObserver](./trip/session/RouteProgressObserver.md). The updates are available whenever the trip session is started and a primary route is available.

        -   #### unregisterRouteProgressObserver

            ```
             final Unit unregisterRouteProgressObserver(RouteProgressObserver routeProgressObserver)
            ```

            Unregisters [RouteProgressObserver](./trip/session/RouteProgressObserver.md).

        -   #### registerRerouteStateObserver

            ```
             final Unit registerRerouteStateObserver(RerouteController.RerouteStateObserver rerouteStateObserver)
            ```

        -   #### unregisterRerouteStateObserver

            ```
             final Unit unregisterRerouteStateObserver(RerouteController.RerouteStateObserver rerouteStateObserver)
            ```

        -   #### registerOnboardMapDownloadStatusObserver

            ```
             final Unit registerOnboardMapDownloadStatusObserver(OnboardMapDownloadStatusListener onboardMapDataStatusListener)
            ```

            Registers [OnboardMapDownloadStatusListener](./navigator/OnboardMapDownloadStatusListener.md). The updates are available whenever the trip session is started and a primary route is available.

        -   #### unregisterOnboardMapDownloadStatusObserver

            ```
             final Unit unregisterOnboardMapDownloadStatusObserver(OnboardMapDownloadStatusListener onboardMapDataStatusListener)
            ```

            Unregisters [OnboardMapDownloadStatusListener](./navigator/OnboardMapDownloadStatusListener.md).

        -   #### registerTunnelObserver

            ```
             final Unit registerTunnelObserver(TunnelObserver tunnelObserver)
            ```

        -   #### unregisterTunnelObserver

            ```
             final Unit unregisterTunnelObserver(TunnelObserver tunnelObserver)
            ```

        -   #### registerOffRouteObserver

            ```
             final Unit registerOffRouteObserver(OffRouteObserver offRouteObserver)
            ```

            Registers [OffRouteObserver](./trip/session/OffRouteObserver.md). The updates are available whenever SDK is in an `Active Guidance` state and detects an off route event.

            The SDK will automatically request redirected route. You can control or observe this request with [RerouteController](./reroute/RerouteController.md) and [RerouteState](./reroute/RerouteState.md).

        -   #### unregisterOffRouteObserver

            ```
             final Unit unregisterOffRouteObserver(OffRouteObserver offRouteObserver)
            ```

            Unregisters [OffRouteObserver](./trip/session/OffRouteObserver.md).

        -   #### registerRoutesObserver

            ```
             final Unit registerRoutesObserver(RoutesObserver routesObserver)
            ```

            Registers [RoutesObserver](./directions/session/RoutesObserver.md). The updates are available when a new list of routes is set. The route at index 0, if exist, will be treated as the primary route for 'Active Guidance'.

        -   #### unregisterRoutesObserver

            ```
             final Unit unregisterRoutesObserver(RoutesObserver routesObserver)
            ```

            Unregisters [RoutesObserver](./directions/session/RoutesObserver.md).

        -   #### registerBannerInstructionsObserver

            ```
             final Unit registerBannerInstructionsObserver(BannerInstructionsObserver bannerInstructionsObserver)
            ```

            Registers [BannerInstructionsObserver](./trip/session/BannerInstructionsObserver.md). The updates are available whenever SDK is in an `Active Guidance` state. The SDK will push this event only once per route step.

        -   #### unregisterBannerInstructionsObserver

            ```
             final Unit unregisterBannerInstructionsObserver(BannerInstructionsObserver bannerInstructionsObserver)
            ```

            Unregisters [BannerInstructionsObserver](./trip/session/BannerInstructionsObserver.md).

        -   #### registerVoiceInstructionsObserver

            ```
             final Unit registerVoiceInstructionsObserver(VoiceInstructionsObserver voiceInstructionsObserver)
            ```

            Registers [VoiceInstructionsObserver](./trip/session/VoiceInstructionsObserver.md). The updates are available whenever SDK is in an `Active Guidance` state. The SDK will push this event only once per route step.

        -   #### unregisterVoiceInstructionsObserver

            ```
             final Unit unregisterVoiceInstructionsObserver(VoiceInstructionsObserver voiceInstructionsObserver)
            ```

            Unregisters [VoiceInstructionsObserver](./trip/session/VoiceInstructionsObserver.md).

        -   #### registerTripSessionStateObserver

            ```
             final Unit registerTripSessionStateObserver(TripSessionStateObserver tripSessionStateObserver)
            ```

            Registers [TripSessionStateObserver](./trip/session/TripSessionStateObserver.md). Monitors the trip session's state.

        -   #### unregisterTripSessionStateObserver

            ```
             final Unit unregisterTripSessionStateObserver(TripSessionStateObserver tripSessionStateObserver)
            ```

            Unregisters [TripSessionStateObserver](./trip/session/TripSessionStateObserver.md).

        -   #### registerRouteRestrictionObserver

            ```
             final Unit registerRouteRestrictionObserver(RouteRestrictionObserver routeRestrictionObserver)
            ```

        -   #### unregisterRouteRestrictionObserver

            ```
             final Unit unregisterRouteRestrictionObserver(RouteRestrictionObserver routeRestrictionObserver)
            ```

        -   #### unregisterAllRouteRestrictionObservers

            ```
             final Unit unregisterAllRouteRestrictionObservers()
            ```

        -   #### setArrivalController

            ```
            @JvmOverloads() final Unit setArrivalController(ArrivalController arrivalController)
            ```

            Set your own controller to determine when drivers arrived at stops via [ArrivalController](./arrival/ArrivalController.md). Use [navigateNextRouteLeg](./TrimbleMapsNavigation.md#navigateNextRouteLeg\(\)) to manually move navigator to the next stop. To reset to the automatic arrival controller, call [setArrivalController](./TrimbleMapsNavigation.md#setArrivalController\(com.trimblemaps.navigation.core.arrival.ArrivalController\)).

            By default uses [AutoArrivalController](./arrival/AutoArrivalController.md).

            Set *null* disables arrival at stops completely. Use this if you want to write your own mechanism for handling arrival at stops.

            **Parameters:**

            `arrivalController` - [ArrivalController](./arrival/ArrivalController.md)

        -   #### setArrivalController

            ```
            @JvmOverloads() final Unit setArrivalController()
            ```

            Set your own controller to determine when drivers arrived at stops via [ArrivalController](./arrival/ArrivalController.md). Use [navigateNextRouteLeg](./TrimbleMapsNavigation.md#navigateNextRouteLeg\(\)) to manually move navigator to the next stop. To reset to the automatic arrival controller, call [setArrivalController](./TrimbleMapsNavigation.md#setArrivalController\(com.trimblemaps.navigation.core.arrival.ArrivalController\)).

            By default uses [AutoArrivalController](./arrival/AutoArrivalController.md).

            Set *null* disables arrival at stops completely. Use this if you want to write your own mechanism for handling arrival at stops.

        -   #### setRerouteController

            ```
            @JvmOverloads() final Unit setRerouteController(RerouteController rerouteController)
            ```

            Set [RerouteController](./reroute/RerouteController.md) that's automatically invoked when user is off-route.

            By default uses TrimbleMapsRerouteController. Setting *null* disables auto-reroute.

        -   #### setRerouteController

            ```
            @JvmOverloads() final Unit setRerouteController()
            ```

            Set [RerouteController](./reroute/RerouteController.md) that's automatically invoked when user is off-route.

            By default uses TrimbleMapsRerouteController. Setting *null* disables auto-reroute.

        -   #### getRerouteController

            ```
             final RerouteController getRerouteController()
            ```

            Get currently set [RerouteController](./reroute/RerouteController.md).

        -   #### registerArrivalObserver

            ```
             final Unit registerArrivalObserver(ArrivalObserver arrivalObserver)
            ```

            Registers [ArrivalObserver](./arrival/ArrivalObserver.md). Monitor arrival at stops and destinations. For more control of arrival at stops, see [setArrivalController](./TrimbleMapsNavigation.md#setArrivalController\(com.trimblemaps.navigation.core.arrival.ArrivalController\)).

        -   #### unregisterArrivalObserver

            ```
             final Unit unregisterArrivalObserver(ArrivalObserver arrivalObserver)
            ```

            Unregisters [ArrivalObserver](./arrival/ArrivalObserver.md).

        -   #### navigateNextRouteLeg

            ```
             final Boolean navigateNextRouteLeg()
            ```

            After arriving at a stop, this can be used to manually decide when to start navigating to the next stop. Use the [ArrivalController](./arrival/ArrivalController.md) to control when to call [navigateNextRouteLeg](./TrimbleMapsNavigation.md#navigateNextRouteLeg\(\)).

        -   #### registerRouteAlertsObserver

            ```
             final Unit registerRouteAlertsObserver(RouteAlertsObserver routeAlertsObserver)
            ```

            Registers an observer that gets notified whenever the route changes and provides the list of alerts on this new route, if there are any. The alerts returned here are equal to the ones available in RouteProgress.upcomingRouteAlerts, but they capture the whole route (not only what's ahead of us) and don't have the UpcomingRouteAlert.distanceToStart data.

        -   #### unregisterRouteAlertsObserver

            ```
             final Unit unregisterRouteAlertsObserver(RouteAlertsObserver routeAlertsObserver)
            ```

            Unregisters the route alerts observer.

        -   #### registerEHorizonObserver

            ```
             final Unit registerEHorizonObserver(EHorizonObserver eHorizonObserver)
            ```

            Observer will be called when the EHorizon changes.

            Registering an EHorizonObserver activates the Electronic Horizon module.

        -   #### unregisterEHorizonObserver

            ```
             final Unit unregisterEHorizonObserver(EHorizonObserver eHorizonObserver)
            ```

            Unregisters a EHorizon observer.

            Unregistering all observers deactivates the module.

        -   #### registerMapMatcherResultObserver

            ```
             final Unit registerMapMatcherResultObserver(MapMatcherResultObserver mapMatcherResultObserver)
            ```

            Registers an observer that gets notified whenever a new enhanced location update is available with details about the status of the enhanced location.

        -   #### unregisterMapMatcherResultObserver

            ```
             final Unit unregisterMapMatcherResultObserver(MapMatcherResultObserver mapMatcherResultObserver)
            ```

            Unregisters a [MapMatcherResultObserver](./trip/session/MapMatcherResultObserver.md).

        -   #### postUserFeedback

            ```
             final Unit postUserFeedback(String feedbackType, String description, String feedbackSource, String screenshot, Array<String> feedbackSubType, AppMetadata appMetadata)
            ```

            Send user feedback about an issue or problem with the Navigation SDK.

            **Parameters:**

            `feedbackType` - one of [FeedbackEvent.Type](./telemetry/events/FeedbackEvent.Type.md)

            `description` - description message

            `feedbackSource` - one of [FeedbackEvent.Source](./telemetry/events/FeedbackEvent.Source.md)

            `screenshot` - encoded screenshot (optional)

            `feedbackSubType` - array of [FeedbackEvent.Description](./telemetry/events/FeedbackEvent.Description.md) (optional)

            `appMetadata` - [AppMetadata](./telemetry/events/AppMetadata.md) information (optional)

        -   #### attachFasterRouteObserver

            ```
             final Unit attachFasterRouteObserver(FasterRouteObserver fasterRouteObserver)
            ```

            Start observing faster routes for a trip session via [FasterRouteObserver](./fasterroute/FasterRouteObserver.md)

            **Parameters:**

            `fasterRouteObserver` - FasterRouteObserver

        -   #### detachFasterRouteObserver

            ```
             final Unit detachFasterRouteObserver()
            ```

            Stop observing the possibility of faster routes.

        -   #### updateSensorEvent

            ```
             final Unit updateSensorEvent(SensorEvent sensorEvent)
            ```

            Sends an event to improve navigation positioning. See SensorEventEmitter to register

            **Parameters:**

            `sensorEvent` - the Android sensor event, it will be ignored if it is not recognized

        -   #### defaultNavigationOptionsBuilder

            ```
             final static NavigationOptions.Builder defaultNavigationOptionsBuilder(Context context)
            ```

            Returns a pre-build set of NavigationOptions with smart defaults.

            Use NavigationOptions.toBuilder to easily customize selected options.

            **Parameters:**

            `context` - [Context](https://developer.android.com/reference/kotlin/android/content/Context.html)
