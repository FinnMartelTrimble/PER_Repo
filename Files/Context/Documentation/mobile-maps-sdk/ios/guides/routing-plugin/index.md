---
title: "Routing plugin"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/ios-sdk/routing-plugin/"
platform: "ios"
content_type: "guides"
fetched_at: "2026-11-03T23:34:52.600Z"
---
# Routing plugin

The routing plugin allows you to generate safe and legal routes for commercial vehicles and display those routes on the map. To use the plugin:

To add the dependency, configure your Cartfile as follows:

```txt
# Latest release
binary "https://trimblemaps.jfrog.io/artifactory/carthage/RoutePlugin.json" == 2.2.0
binary "https://trimblemaps.jfrog.io/artifactory/carthage/TrimbleMapsWebservicesClient.json" == 2.2.0
binary "https://trimblemaps.jfrog.io/artifactory/carthage/Turf.json" == 1.1.0
```

Standard `RoutePlugin` usage is unchanged. If you encoded or decoded polylines yourself, see [Upgrading to 2.2.0](../upgrading/index.md).

When initializing the RoutePlugin, you pass it the TMGLMapView that the plugin will draw routes on.

```swift
routePlugin = RoutePlugin(mapView: mapView)
```

### How to generate a route

In order to use the route plugin, you must first create a route to pass in. To generate a route, you need to define and initiate the `RouteOptions` with a list of all stops in the trip.

```swift
let options = RouteOptions(waypoints: [startPoint, stopPoint, endPoint])
let route = Route()
route.routeOptions = options
```

Once we have a valid route, we can pass that route into the RoutePlugin and it will draw the route on the map.

```swift
routePlugin.addRoute(route)
```
