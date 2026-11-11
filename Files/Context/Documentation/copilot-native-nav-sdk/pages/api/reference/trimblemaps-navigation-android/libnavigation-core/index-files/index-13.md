---
title: "O-index"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/index-files/index-13.html"
fetched_at: "2026-11-03T23:53:19.752Z"
---

[A](./index-1.md)  [B](./index-2.md)  [C](./index-3.md)  [D](./index-4.md)  [E](./index-5.md)  [F](./index-6.md)  [G](./index-7.md)  [H](./index-8.md)  [I](./index-9.md)  [L](./index-10.md)  [M](./index-11.md)  [N](./index-12.md)  [O](./index-13.md)  [P](./index-14.md)  [R](./index-15.md)  [S](./index-16.md)  [T](./index-17.md)  [U](./index-18.md)  [V](./index-19.md)

## O

**[OffRouteObserver](../com/trimblemaps/navigation/core/trip/session/OffRouteObserver.md) \- class in com.trimblemaps.navigation.core.trip.session**

This interface is for turn-by-turn route navigation, but not in free-drive mode.

**[onAccuracyChanged(android.hardware.Sensor,java.lang.Integer)](../com/trimblemaps/navigation/core/sensors/SensorEventEmitter.md#onAccuracyChanged\(android.hardware.Sensor,java.lang.Integer\)) \- function in com.trimblemaps.navigation.core.sensors.[SensorEventEmitter](../com/trimblemaps/navigation/core/sensors/SensorEventEmitter.md)**

Called when the accuracy of the registered sensor has changed.

**[OnboardMapDataListener](../com/trimblemaps/navigation/core/navigator/OnboardMapDataListener.md) \- class in com.trimblemaps.navigation.core.navigator**

**[OnboardMapDownloadStatusListener](../com/trimblemaps/navigation/core/navigator/OnboardMapDownloadStatusListener.md) \- class in com.trimblemaps.navigation.core.navigator**

**[OnboardMapDownloadStatusType](../com/trimblemaps/navigation/core/navigator/OnboardMapDownloadStatusType.md) \- class in com.trimblemaps.navigation.core.navigator**

**[onDestRestrictedChanged(java.lang.Boolean)](../com/trimblemaps/navigation/core/trip/session/RouteRestrictionObserver.md#onDestRestrictedChanged\(java.lang.Boolean\)) \- function in com.trimblemaps.navigation.core.trip.session.[RouteRestrictionObserver](../com/trimblemaps/navigation/core/trip/session/RouteRestrictionObserver.md)**

**[onDestroy()](../com/trimblemaps/navigation/core/TrimbleMapsNavigation.md#onDestroy\(\)) \- function in com.trimblemaps.navigation.core.[TrimbleMapsNavigation](../com/trimblemaps/navigation/core/TrimbleMapsNavigation.md)**

Call this method whenever this instance of the [TrimbleMapsNavigation](../com/trimblemaps/navigation/core/TrimbleMapsNavigation.md) is not going to be used anymore and should release all of its resources.

**[onDestroy()](../com/trimblemaps/navigation/core/TrimbleMapsTrip.md#onDestroy\(\)) \- function in com.trimblemaps.navigation.core.[TrimbleMapsTrip](../com/trimblemaps/navigation/core/TrimbleMapsTrip.md)**

**[onDirectionsChanged(com.trimblemaps.api.directions.v1.models.DirectionsResponse)](../com/trimblemaps/navigation/core/TripDirectionsObserver.md#onDirectionsChanged\(com.trimblemaps.api.directions.v1.models.DirectionsResponse\)) \- function in com.trimblemaps.navigation.core.[TripDirectionsObserver](../com/trimblemaps/navigation/core/TripDirectionsObserver.md)**

**[onElectronicHorizonUpdated(com.trimblemaps.navigation.core.trip.model.eh.EHorizon,java.lang.String)](../com/trimblemaps/navigation/core/trip/session/EHorizonObserver.md#onElectronicHorizonUpdated\(com.trimblemaps.navigation.core.trip.model.eh.EHorizon,java.lang.String\)) \- function in com.trimblemaps.navigation.core.trip.session.[EHorizonObserver](../com/trimblemaps/navigation/core/trip/session/EHorizonObserver.md)**

This callback is fired whenever the Electronic Horizon itself changes.

**[onEnhancedLocationChanged(android.location.Location,java.util.List)](../com/trimblemaps/navigation/core/trip/session/LocationObserver.md#onEnhancedLocationChanged\(android.location.Location,java.util.List\)) \- function in com.trimblemaps.navigation.core.trip.session.[LocationObserver](../com/trimblemaps/navigation/core/trip/session/LocationObserver.md)**

Provides the best possible location update, snapped to the route or map-matched to the road if possible.

**[onFinalDestinationArrival(com.trimblemaps.navigation.base.trip.model.RouteProgress)](../com/trimblemaps/navigation/core/arrival/ArrivalObserver.md#onFinalDestinationArrival\(com.trimblemaps.navigation.base.trip.model.RouteProgress\)) \- function in com.trimblemaps.navigation.core.arrival.[ArrivalObserver](../com/trimblemaps/navigation/core/arrival/ArrivalObserver.md)**

This will be called once the RouteProgress.currentState has reached RouteProgressState.ROUTE\_COMPLETE.

**[onIntermediateArrival(com.trimblemaps.navigation.base.trip.model.RouteLegProgress)](../com/trimblemaps/navigation/core/arrival/ArrivalObserver.md#onIntermediateArrival\(com.trimblemaps.navigation.base.trip.model.RouteLegProgress\)) \- function in com.trimblemaps.navigation.core.arrival.[ArrivalObserver](../com/trimblemaps/navigation/core/arrival/ArrivalObserver.md)**

This will be called once the RouteProgress.currentState has reached RouteProgressState.ROUTE\_COMPLETE.

**[onNewBannerInstructions(com.trimblemaps.api.directions.v1.models.BannerInstructions)](../com/trimblemaps/navigation/core/trip/session/BannerInstructionsObserver.md#onNewBannerInstructions\(com.trimblemaps.api.directions.v1.models.BannerInstructions\)) \- function in com.trimblemaps.navigation.core.trip.session.[BannerInstructionsObserver](../com/trimblemaps/navigation/core/trip/session/BannerInstructionsObserver.md)**

Called whenever new banner instruction available

**[onNewMapDataAvailable(java.lang.String)](../com/trimblemaps/navigation/core/navigator/OnboardMapDataListener.md#onNewMapDataAvailable\(java.lang.String\)) \- function in com.trimblemaps.navigation.core.navigator.[OnboardMapDataListener](../com/trimblemaps/navigation/core/navigator/OnboardMapDataListener.md)**

**[onNewMapDownloadStatus(com.trimblemaps.navigation.core.navigator.OnboardMapDownloadStatusType,java.lang.String)](../com/trimblemaps/navigation/core/navigator/OnboardMapDownloadStatusListener.md#onNewMapDownloadStatus\(com.trimblemaps.navigation.core.navigator.OnboardMapDownloadStatusType,java.lang.String\)) \- function in com.trimblemaps.navigation.core.navigator.[OnboardMapDownloadStatusListener](../com/trimblemaps/navigation/core/navigator/OnboardMapDownloadStatusListener.md)**

**[onNewMapMatcherResult(com.trimblemaps.navigation.core.trip.session.MapMatcherResult)](../com/trimblemaps/navigation/core/trip/session/MapMatcherResultObserver.md#onNewMapMatcherResult\(com.trimblemaps.navigation.core.trip.session.MapMatcherResult\)) \- function in com.trimblemaps.navigation.core.trip.session.[MapMatcherResultObserver](../com/trimblemaps/navigation/core/trip/session/MapMatcherResultObserver.md)**

Called whenever a new enhanced location is available.

**[onNewRouteAlerts(java.util.List)](../com/trimblemaps/navigation/core/trip/session/RouteAlertsObserver.md#onNewRouteAlerts\(java.util.List\)) \- function in com.trimblemaps.navigation.core.trip.session.[RouteAlertsObserver](../com/trimblemaps/navigation/core/trip/session/RouteAlertsObserver.md)**

Invoked when the route has changed and new route alerts are available, or when the route is cleared.

**[onNewRoutes(java.util.List)](../com/trimblemaps/navigation/core/reroute/RerouteController.RoutesCallback.md#onNewRoutes\(java.util.List\)) \- function in com.trimblemaps.navigation.core.reroute.[RerouteController.RoutesCallback](../com/trimblemaps/navigation/core/reroute/RerouteController.RoutesCallback.md)**

Called whenever new route(s) has been fetched.

**[onNewVoiceInstructions(com.trimblemaps.api.directions.v1.models.VoiceInstructions)](../com/trimblemaps/navigation/core/trip/session/VoiceInstructionsObserver.md#onNewVoiceInstructions\(com.trimblemaps.api.directions.v1.models.VoiceInstructions\)) \- function in com.trimblemaps.navigation.core.trip.session.[VoiceInstructionsObserver](../com/trimblemaps/navigation/core/trip/session/VoiceInstructionsObserver.md)**

Called every time on a new VoiceInstructions is applicable

**[onNextRouteLegStart(com.trimblemaps.navigation.base.trip.model.RouteLegProgress)](../com/trimblemaps/navigation/core/arrival/ArrivalObserver.md#onNextRouteLegStart\(com.trimblemaps.navigation.base.trip.model.RouteLegProgress\)) \- function in com.trimblemaps.navigation.core.arrival.[ArrivalObserver](../com/trimblemaps/navigation/core/arrival/ArrivalObserver.md)**

Once [TrimbleMapsNavigation.navigateNextRouteLeg](../com/trimblemaps/navigation/core/TrimbleMapsNavigation.md#navigateNextRouteLeg\(\)) has been called and returns true, this observer will be notified of the next route leg start.

**[onOffRouteStateChanged(java.lang.Boolean)](../com/trimblemaps/navigation/core/trip/session/OffRouteObserver.md#onOffRouteStateChanged\(java.lang.Boolean\)) \- function in com.trimblemaps.navigation.core.trip.session.[OffRouteObserver](../com/trimblemaps/navigation/core/trip/session/OffRouteObserver.md)**

Called whenever the user is off route

**[onOnRestrictedChanged(java.lang.Boolean)](../com/trimblemaps/navigation/core/trip/session/RouteRestrictionObserver.md#onOnRestrictedChanged\(java.lang.Boolean\)) \- function in com.trimblemaps.navigation.core.trip.session.[RouteRestrictionObserver](../com/trimblemaps/navigation/core/trip/session/RouteRestrictionObserver.md)**

**[onPositionUpdated(com.trimblemaps.navigation.core.trip.model.eh.EHorizonPosition)](../com/trimblemaps/navigation/core/trip/session/EHorizonObserver.md#onPositionUpdated\(com.trimblemaps.navigation.core.trip.model.eh.EHorizonPosition\)) \- function in com.trimblemaps.navigation.core.trip.session.[EHorizonObserver](../com/trimblemaps/navigation/core/trip/session/EHorizonObserver.md)**

This callback is fired whenever the location on the EHorizon changes.

**[onRawLocationChanged(android.location.Location)](../com/trimblemaps/navigation/core/trip/session/LocationObserver.md#onRawLocationChanged\(android.location.Location\)) \- function in com.trimblemaps.navigation.core.trip.session.[LocationObserver](../com/trimblemaps/navigation/core/trip/session/LocationObserver.md)**

Invoked as soon as a new [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) has been received.

**[onRerouteStateChanged(com.trimblemaps.navigation.core.reroute.RerouteState)](../com/trimblemaps/navigation/core/reroute/RerouteController.RerouteStateObserver.md#onRerouteStateChanged\(com.trimblemaps.navigation.core.reroute.RerouteState\)) \- function in com.trimblemaps.navigation.core.reroute.[RerouteController.RerouteStateObserver](../com/trimblemaps/navigation/core/reroute/RerouteController.RerouteStateObserver.md)**

Invoked whenever re-route state has changed.

**[onRouteProgressChanged(com.trimblemaps.navigation.base.trip.model.RouteProgress)](../com/trimblemaps/navigation/core/replay/route/ReplayProgressObserver.md#onRouteProgressChanged\(com.trimblemaps.navigation.base.trip.model.RouteProgress\)) \- function in com.trimblemaps.navigation.core.replay.route.[ReplayProgressObserver](../com/trimblemaps/navigation/core/replay/route/ReplayProgressObserver.md)**

Called by [TrimbleMapsNavigation](../com/trimblemaps/navigation/core/TrimbleMapsNavigation.md) when this class has been registered.

**[onRouteProgressChanged(com.trimblemaps.navigation.base.trip.model.RouteProgress)](../com/trimblemaps/navigation/core/trip/session/RouteProgressObserver.md#onRouteProgressChanged\(com.trimblemaps.navigation.base.trip.model.RouteProgress\)) \- function in com.trimblemaps.navigation.core.trip.session.[RouteProgressObserver](../com/trimblemaps/navigation/core/trip/session/RouteProgressObserver.md)**

Invoked every time the RouteProgress is updated

**[onRouteRefresh(java.lang.Long,java.lang.Long,com.trimblemaps.api.directions.v1.models.DirectionsResponse)](../com/trimblemaps/navigation/core/fasterroute/FasterRouteObserver.md#onRouteRefresh\(java.lang.Long,java.lang.Long,com.trimblemaps.api.directions.v1.models.DirectionsResponse\)) \- function in com.trimblemaps.navigation.core.fasterroute.[FasterRouteObserver](../com/trimblemaps/navigation/core/fasterroute/FasterRouteObserver.md)**

Invoked whenever a faster route was inspected.

**[onRoutesChanged(java.util.List)](../com/trimblemaps/navigation/core/directions/session/RoutesObserver.md#onRoutesChanged\(java.util.List\)) \- function in com.trimblemaps.navigation.core.directions.session.[RoutesObserver](../com/trimblemaps/navigation/core/directions/session/RoutesObserver.md)**

Invoked whenever a list of routes changes.

**[onRoutesReady(java.util.List)](../com/trimblemaps/navigation/core/directions/session/RoutesRequestCallback.md#onRoutesReady\(java.util.List\)) \- function in com.trimblemaps.navigation.core.directions.session.[RoutesRequestCallback](../com/trimblemaps/navigation/core/directions/session/RoutesRequestCallback.md)**

Invoked whenever a new set of routes is available.

**[onRoutesRequestCanceled(com.trimblemaps.api.directions.v1.models.RouteOptions)](../com/trimblemaps/navigation/core/directions/session/RoutesRequestCallback.md#onRoutesRequestCanceled\(com.trimblemaps.api.directions.v1.models.RouteOptions\)) \- function in com.trimblemaps.navigation.core.directions.session.[RoutesRequestCallback](../com/trimblemaps/navigation/core/directions/session/RoutesRequestCallback.md)**

Called whenever this Router request is canceled.

**[onRoutesRequestFailure(java.lang.Throwable,com.trimblemaps.api.directions.v1.models.RouteOptions)](../com/trimblemaps/navigation/core/directions/session/RoutesRequestCallback.md#onRoutesRequestFailure\(java.lang.Throwable,com.trimblemaps.api.directions.v1.models.RouteOptions\)) \- function in com.trimblemaps.navigation.core.directions.session.[RoutesRequestCallback](../com/trimblemaps/navigation/core/directions/session/RoutesRequestCallback.md)**

Called whenever this Router request fails.

**[onSelectedTripChanged()](../com/trimblemaps/navigation/core/TripDirectionsObserver.md#onSelectedTripChanged\(\)) \- function in com.trimblemaps.navigation.core.[TripDirectionsObserver](../com/trimblemaps/navigation/core/TripDirectionsObserver.md)**

**[onSensorChanged(android.hardware.SensorEvent)](../com/trimblemaps/navigation/core/sensors/SensorEventEmitter.md#onSensorChanged\(android.hardware.SensorEvent\)) \- function in com.trimblemaps.navigation.core.sensors.[SensorEventEmitter](../com/trimblemaps/navigation/core/sensors/SensorEventEmitter.md)**

Called when there is a new sensor event.

**[onSessionStateChanged(com.trimblemaps.navigation.core.trip.session.TripSessionState)](../com/trimblemaps/navigation/core/trip/session/TripSessionStateObserver.md#onSessionStateChanged\(com.trimblemaps.navigation.core.trip.session.TripSessionState\)) \- function in com.trimblemaps.navigation.core.trip.session.[TripSessionStateObserver](../com/trimblemaps/navigation/core/trip/session/TripSessionStateObserver.md)**

Called whenever TripSession state has changed like `Start/Stop session`

**[onStartRestrictedChanged(java.lang.Boolean)](../com/trimblemaps/navigation/core/trip/session/RouteRestrictionObserver.md#onStartRestrictedChanged\(java.lang.Boolean\)) \- function in com.trimblemaps.navigation.core.trip.session.[RouteRestrictionObserver](../com/trimblemaps/navigation/core/trip/session/RouteRestrictionObserver.md)**

**[onTripChanged()](../com/trimblemaps/navigation/core/TripObserver.md#onTripChanged\(\)) \- function in com.trimblemaps.navigation.core.[TripObserver](../com/trimblemaps/navigation/core/TripObserver.md)**

**[onTripOptionsChanged()](../com/trimblemaps/navigation/core/TripOptionsObserver.md#onTripOptionsChanged\(\)) \- function in com.trimblemaps.navigation.core.[TripOptionsObserver](../com/trimblemaps/navigation/core/TripOptionsObserver.md)**

**[onTripStatusChanged(com.trimblemaps.navigation.core.trip.model.TripStatus)](../com/trimblemaps/navigation/core/TripObserver.md#onTripStatusChanged\(com.trimblemaps.navigation.core.trip.model.TripStatus\)) \- function in com.trimblemaps.navigation.core.[TripObserver](../com/trimblemaps/navigation/core/TripObserver.md)**

**[onTunnelStateChanged(java.lang.Boolean)](../com/trimblemaps/navigation/core/trip/session/TunnelObserver.md#onTunnelStateChanged\(java.lang.Boolean\)) \- function in com.trimblemaps.navigation.core.trip.session.[TunnelObserver](../com/trimblemaps/navigation/core/trip/session/TunnelObserver.md)**

**[Open](../com/trimblemaps/navigation/core/trip/model/TripStopStatus.md#Open) \- enum entry in com.trimblemaps.navigation.core.trip.model.[TripStopStatus](../com/trimblemaps/navigation/core/trip/model/TripStopStatus.md)**

**[OutOfMemory](../com/trimblemaps/navigation/core/navigator/OnboardMapDownloadStatusType.md#OutOfMemory) \- enum entry in com.trimblemaps.navigation.core.navigator.[OnboardMapDownloadStatusType](../com/trimblemaps/navigation/core/navigator/OnboardMapDownloadStatusType.md)**

[A](./index-1.md)  [B](./index-2.md)  [C](./index-3.md)  [D](./index-4.md)  [E](./index-5.md)  [F](./index-6.md)  [G](./index-7.md)  [H](./index-8.md)  [I](./index-9.md)  [L](./index-10.md)  [M](./index-11.md)  [N](./index-12.md)  [O](./index-13.md)  [P](./index-14.md)  [R](./index-15.md)  [S](./index-16.md)  [T](./index-17.md)  [U](./index-18.md)  [V](./index-19.md)
