---
title: "R-index"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/index-files/index-15.html"
fetched_at: "2026-11-03T23:55:28.790Z"
---

[A](./index-1.md)  [B](./index-2.md)  [C](./index-3.md)  [D](./index-4.md)  [E](./index-5.md)  [F](./index-6.md)  [G](./index-7.md)  [H](./index-8.md)  [I](./index-9.md)  [K](./index-10.md)  [L](./index-11.md)  [M](./index-12.md)  [N](./index-13.md)  [O](./index-14.md)  [R](./index-15.md)  [S](./index-16.md)  [T](./index-17.md)  [U](./index-18.md)  [V](./index-19.md)  [W](./index-20.md)

## R

**[refreshInterval(java.lang.Integer)](../com/trimblemaps/navigation/base/options/RouteRefreshOptions.Builder.md#refreshInterval\(java.lang.Integer\)) \- function in com.trimblemaps.navigation.base.options.[RouteRefreshOptions.Builder](../com/trimblemaps/navigation/base/options/RouteRefreshOptions.Builder.md)**

Defines refresh interval in seconds

**[remainingWaypoints(java.lang.Integer)](../com/trimblemaps/navigation/base/trip/model/RouteProgress.Builder.md#remainingWaypoints\(java.lang.Integer\)) \- function in com.trimblemaps.navigation.base.trip.model.[RouteProgress.Builder](../com/trimblemaps/navigation/base/trip/model/RouteProgress.Builder.md)**

Number of waypoints remaining on the current route

**[removeObserver()](../com/trimblemaps/navigation/base/metrics/MetricsReporter.md#removeObserver\(\)) \- function in com.trimblemaps.navigation.base.metrics.[MetricsReporter](../com/trimblemaps/navigation/base/metrics/MetricsReporter.md)**

Remove metrics observer

**[requestFasterRoute(java.lang.Boolean)](../com/trimblemaps/navigation/base/options/RouteRefreshOptions.Builder.md#requestFasterRoute\(java.lang.Boolean\)) \- function in com.trimblemaps.navigation.base.options.[RouteRefreshOptions.Builder](../com/trimblemaps/navigation/base/options/RouteRefreshOptions.Builder.md)**

Defines if we should request faster routes

**[RestrictedAreaAlert](../com/trimblemaps/navigation/base/trip/model/alert/RestrictedAreaAlert.md) \- class in com.trimblemaps.navigation.base.trip.model.alert**

Route alert type that provides information about restricted areas on the route.

**[RestrictedAreaAlert.Builder](../com/trimblemaps/navigation/base/trip/model/alert/RestrictedAreaAlert.Builder.md) \- class in com.trimblemaps.navigation.base.trip.model.alert.[RestrictedAreaAlert](../com/trimblemaps/navigation/base/trip/model/alert/RestrictedAreaAlert.md)**

Use to create a new instance.

**[RestStopAlert](../com/trimblemaps/navigation/base/trip/model/alert/RestStopAlert.md) \- class in com.trimblemaps.navigation.base.trip.model.alert**

Route alert type that provides information about rest stops on the route.

**[RestStopAlert.Builder](../com/trimblemaps/navigation/base/trip/model/alert/RestStopAlert.Builder.md) \- class in com.trimblemaps.navigation.base.trip.model.alert.[RestStopAlert](../com/trimblemaps/navigation/base/trip/model/alert/RestStopAlert.md)**

Use to create a new instance.

**[restStopType(java.lang.Integer)](../com/trimblemaps/navigation/base/trip/model/alert/RestStopAlert.Builder.md#restStopType\(java.lang.Integer\)) \- function in com.trimblemaps.navigation.base.trip.model.alert.[RestStopAlert.Builder](../com/trimblemaps/navigation/base/trip/model/alert/RestStopAlert.Builder.md)**

Sets information about a rest stop.

**[RestStopType](../com/trimblemaps/navigation/base/trip/model/alert/RestStopType.md) \- class in com.trimblemaps.navigation.base.trip.model.alert**

Utility that lists available rest stops point types.

**[ROUTE\_COMPLETE](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md#ROUTE_COMPLETE) \- enum entry in com.trimblemaps.navigation.base.trip.model.[RouteProgressState](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md)**

The user has arrived at the destination of the given com.trimblemaps.api.directions.v1.models.RouteLeg.

**[ROUTE\_INITIALIZED](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md#ROUTE_INITIALIZED) \- enum entry in com.trimblemaps.navigation.base.trip.model.[RouteProgressState](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md)**

The DirectionsRoute is valid and com.trimblemaps.navigation.core.TrimbleMapsNavigation is waiting for sufficient [android.location.Location](https://developer.android.com/reference/kotlin/android/location/Location.html) updates from the com.trimblemaps.android.core.location.LocationEngine.

**[ROUTE\_INVALID](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md#ROUTE_INVALID) \- enum entry in com.trimblemaps.navigation.base.trip.model.[RouteProgressState](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md)**

The com.trimblemaps.api.directions.v1.models.DirectionsRoute provided via com.trimblemaps.navigation.core.TrimbleMapsNavigation.setRoutes when in `Active Guidance` is not valid.

**[ROUTE\_UNCERTAIN](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md#ROUTE_UNCERTAIN) \- enum entry in com.trimblemaps.navigation.base.trip.model.[RouteProgressState](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md)**

State when we start following a route.

After a certain number of tracking points, we gain confidence and switch to tracking state. We do map-matching rather than route line snapping during this state.

**[RouteAlert](../com/trimblemaps/navigation/base/trip/model/alert/RouteAlert.md) \- class in com.trimblemaps.navigation.base.trip.model.alert**

Abstract class that serves as a base for all route alerts.

**[RouteAlertGeometry](../com/trimblemaps/navigation/base/trip/model/alert/RouteAlertGeometry.md) \- class in com.trimblemaps.navigation.base.trip.model.alert**

Describes the geometry of a [RouteAlert](../com/trimblemaps/navigation/base/trip/model/alert/RouteAlert.md) that has a length.

**[RouteAlertGeometry.Builder](../com/trimblemaps/navigation/base/trip/model/alert/RouteAlertGeometry.Builder.md) \- class in com.trimblemaps.navigation.base.trip.model.alert.[RouteAlertGeometry](../com/trimblemaps/navigation/base/trip/model/alert/RouteAlertGeometry.md)**

Use to create a new instance.

**[RouteAlertType](../com/trimblemaps/navigation/base/trip/model/alert/RouteAlertType.md) \- class in com.trimblemaps.navigation.base.trip.model.alert**

Holds available [RouteAlert](../com/trimblemaps/navigation/base/trip/model/alert/RouteAlert.md) types.

**[RouteAlertUtils](../com/trimblemaps/navigation/base/trip/model/alert/RouteAlertUtils.md) \- class in com.trimblemaps.navigation.base.trip.model.alert**

**[routeGeometryWithBuffer(com.trimblemaps.geojson.Geometry)](../com/trimblemaps/navigation/base/trip/model/RouteProgress.Builder.md#routeGeometryWithBuffer\(com.trimblemaps.geojson.Geometry\)) \- function in com.trimblemaps.navigation.base.trip.model.[RouteProgress.Builder](../com/trimblemaps/navigation/base/trip/model/RouteProgress.Builder.md)**

Current DirectionsRoute geometry with a buffer that encompasses visible tile surface are while navigating.

**[routeLeg(com.trimblemaps.api.directions.v1.models.RouteLeg)](../com/trimblemaps/navigation/base/trip/model/RouteLegProgress.Builder.md#routeLeg\(com.trimblemaps.api.directions.v1.models.RouteLeg\)) \- function in com.trimblemaps.navigation.base.trip.model.[RouteLegProgress.Builder](../com/trimblemaps/navigation/base/trip/model/RouteLegProgress.Builder.md)**

RouteLeg geometry

**[RouteLegProgress](../com/trimblemaps/navigation/base/trip/model/RouteLegProgress.md) \- class in com.trimblemaps.navigation.base.trip.model**

This is a progress object specific to the current leg the user is on.

**[RouteLegProgress.Builder](../com/trimblemaps/navigation/base/trip/model/RouteLegProgress.Builder.md) \- class in com.trimblemaps.navigation.base.trip.model.[RouteLegProgress](../com/trimblemaps/navigation/base/trip/model/RouteLegProgress.md)**

Builder of [RouteLegProgress](../com/trimblemaps/navigation/base/trip/model/RouteLegProgress.md).

**[routeProfile(com.trimblemaps.api.directions.v1.models.RouteOptions.Builder,com.trimblemaps.api.routingprofiles.v1.models.Profile)](../com/trimblemaps/navigation/base/internal/extensions/TrimbleMapsRouteOptionsUtils.md#routeProfile\(com.trimblemaps.api.directions.v1.models.RouteOptions.Builder,com.trimblemaps.api.routingprofiles.v1.models.Profile\)) \- function in com.trimblemaps.navigation.base.internal.extensions.[TrimbleMapsRouteOptionsUtils](../com/trimblemaps/navigation/base/internal/extensions/TrimbleMapsRouteOptionsUtils.md)**

**[RouteProgress](../com/trimblemaps/navigation/base/trip/model/RouteProgress.md) \- class in com.trimblemaps.navigation.base.trip.model**

This class contains all progress information at any given time during a navigation session.

**[RouteProgress.Builder](../com/trimblemaps/navigation/base/trip/model/RouteProgress.Builder.md) \- class in com.trimblemaps.navigation.base.trip.model.[RouteProgress](../com/trimblemaps/navigation/base/trip/model/RouteProgress.md)**

Builder for [RouteProgress](../com/trimblemaps/navigation/base/trip/model/RouteProgress.md)

**[RouteProgressState](../com/trimblemaps/navigation/base/trip/model/RouteProgressState.md) \- class in com.trimblemaps.navigation.base.trip.model**

Contains the various progress states that can occur while navigating.

**[Router](../com/trimblemaps/navigation/base/route/Router.md) \- class in com.trimblemaps.navigation.base.route**

Router provides API to fetch route and cancel route-fetching request.

**[Router.Callback](../com/trimblemaps/navigation/base/route/Router.Callback.md) \- class in com.trimblemaps.navigation.base.route.[Router](../com/trimblemaps/navigation/base/route/Router.md)**

Callback for Router fetching

**[RouteRefreshCallback](../com/trimblemaps/navigation/base/route/RouteRefreshCallback.md) \- class in com.trimblemaps.navigation.base.route**

Callback for refresh route

**[RouteRefreshError](../com/trimblemaps/navigation/base/route/RouteRefreshError.md) \- class in com.trimblemaps.navigation.base.route**

Route refresh Error

**[RouteRefreshExKt](../com/trimblemaps/navigation/base/internal/extensions/RouteRefreshExKt.md) \- class in com.trimblemaps.navigation.base.internal.extensions**

**[routeRefreshOptions(com.trimblemaps.navigation.base.options.RouteRefreshOptions)](../com/trimblemaps/navigation/base/options/NavigationOptions.Builder.md#routeRefreshOptions\(com.trimblemaps.navigation.base.options.RouteRefreshOptions\)) \- function in com.trimblemaps.navigation.base.options.[NavigationOptions.Builder](../com/trimblemaps/navigation/base/options/NavigationOptions.Builder.md)**

**[RouteRefreshOptions](../com/trimblemaps/navigation/base/options/RouteRefreshOptions.md) \- class in com.trimblemaps.navigation.base.options**

Contains configurable options for the route refresh and faster route logic

**[RouteRefreshOptions.Builder](../com/trimblemaps/navigation/base/options/RouteRefreshOptions.Builder.md) \- class in com.trimblemaps.navigation.base.options.[RouteRefreshOptions](../com/trimblemaps/navigation/base/options/RouteRefreshOptions.md)**

Build a new [RouteRefreshOptions](../com/trimblemaps/navigation/base/options/RouteRefreshOptions.md)

**[RouteStepProgress](../com/trimblemaps/navigation/base/trip/model/RouteStepProgress.md) \- class in com.trimblemaps.navigation.base.trip.model**

This is a progress object specific to the current step the user is on.

**[RouteStepProgress.Builder](../com/trimblemaps/navigation/base/trip/model/RouteStepProgress.Builder.md) \- class in com.trimblemaps.navigation.base.trip.model.[RouteStepProgress](../com/trimblemaps/navigation/base/trip/model/RouteStepProgress.md)**

Builder of [RouteStepProgress](../com/trimblemaps/navigation/base/trip/model/RouteStepProgress.md)

[A](./index-1.md)  [B](./index-2.md)  [C](./index-3.md)  [D](./index-4.md)  [E](./index-5.md)  [F](./index-6.md)  [G](./index-7.md)  [H](./index-8.md)  [I](./index-9.md)  [K](./index-10.md)  [L](./index-11.md)  [M](./index-12.md)  [N](./index-13.md)  [O](./index-14.md)  [R](./index-15.md)  [S](./index-16.md)  [T](./index-17.md)  [U](./index-18.md)  [V](./index-19.md)  [W](./index-20.md)
