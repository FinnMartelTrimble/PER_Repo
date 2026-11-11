---
title: "Package com.trimblemaps.navigation.ui.route"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/package-summary.html"
fetched_at: "2026-11-03T23:39:41.618Z"
---

# Package com.trimblemaps.navigation.ui.route

See: [Description](#overview_description)

-   **Class Summary**

    | Class | Description |
    | --- | --- |
    | [MapRouteBubble](./MapRouteBubble.md) |  |
    | [MapRouteEtaBubbles](./MapRouteEtaBubbles.md) |  |
    | [Builder](./NavigationMapRoute.Builder.md) | The Builder of [NavigationMapRoute](./NavigationMapRoute.md). |
    | [NavigationMapRoute](./NavigationMapRoute.md) | Provide a route using [addRoutes](./NavigationMapRoute.md#addRoutes\(java.util.List,com.trimblemaps.navigation.core.TrimbleMapsTrip,int\)) and a route will be drawn using runtime styling. |
    | [IdentifiableRoute](./IdentifiableRoute.md) | A wrapper class for DirectionsRoute that includes an identity property that can be used to override the color of the route line. |
    | [RouteLineLayerIds](./RouteLineLayerIds.md) | Contains the values for the primary and alternative route line layer ID's |
    | [RouteStyleDescriptor](./RouteStyleDescriptor.md) | This class is used for describing the route line color(s) at runtime. |

-   **Interface Summary**

    | Interface | Description |
    | --- | --- |
    | [OnRouteSelectionChangeListener](./OnRouteSelectionChangeListener.md) | Listener for determining which current route the user has selected as their primary route for navigation. |
    | [MapRouteLineInitializedCallback](./MapRouteLineInitializedCallback.md) | A call back that can be used to indicate that the route line layers have been added to the current style. |
