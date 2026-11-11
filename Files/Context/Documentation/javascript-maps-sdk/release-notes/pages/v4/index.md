---
title: "Maps SDK v4 Release Notes"
source_url: "https://developer.trimblemaps.com/maps-sdk/release-notes/v4/"
section: "release-notes"
api_category: null
sdk_version: "v4"
fetched_at: "2026-11-03T23:35:35.279Z"
---
# Maps SDK v4 Release Notes

### Maps v4.2.11

**October 2026**

-   `NEW` [Waypoints can now be added](../../../developer-guide/pages/routing/index.md#waypoints) to a route and displayed on the map. A waypoint, sometimes referred to as a “via” point, modifies the route path so it passes through a specified point, without acting as a full stop for a pickup, a delivery, or a rest break.
    -   A stop with `isViaPoint: true` is sent on the route request as a waypoint and drawn with its own marker. Origin, destination, and regular stops are unchanged.
    -   With `hubRouting: true`, waypoints are sent and drawn as normal stops.

-   `IMPROVED` Updated the truck restriction pop-up to display **Max Straight Length** or **Bumper-to-Bumper** length restrictions, where applicable.

-   `FIXED` Fixed the weather alert pop-up so it displays as text rather than as a URL.

### Route Modifiers Add-on v2.1.2

**October 2026**

-   `IMPROVED` Route Modifiers loads avoid/favor sets faster by no longer returning unused `links` data. Set details (name, id, and modifier count) and map behavior are unchanged.

### Maps v4.2.10

**August 2026**

-   `FIXED` Updated license year to 2026.

### Maps v4.2.9

**June 2026**

-   `NEW` (North America Only) Two new truck options for setting vehicle length (`trkMaxStraightLength` and `trkBumperToBumperLength`) have been added to `TrimbleMaps.Route(routeOptions)`. These values are passed through to truck routing and route report requests (as `MaxStraightLength` and `BumperToBumperLength`) for more accurate commercial-vehicle routing.
    -   `options.trkMaxStraightLength` is the longest straight length of any section of a vehicle. For example, if a truck has two trailers, this value should be the longer of the two trailer lengths. (This is the same as the existing `trkLength` setting, but renamed for clarity.)
    -   `options.trkBumperToBumperLength` is the total “bumper-to-bumper” length of the vehicle. (The combined length of the truck plus all trailers plus the gaps between them.)

### Maps v4.2.8

**June 2026**

-   `NEW` Route reports can now be requested in a specific language, using the `TrimbleMaps.Common.ReportLanguage` enum (US English, Great Britain English, German, French, Spanish, and Italian) in your report options. US English is the default.

-   `IMPROVED` Filter controls now support multiple map instances on the same page. The traffic incident, truck restriction, and weather alert filter, legend, and click controls can each be added to more than one map without conflicts.

### Maps v4.2.7

**February 2026**

-   `NEW` You can now display a route path as a dashed line using `TrimbleMaps.Route(routeOptions)` > `lineOptions`.

![dashed line route path](https://developer.trimblemaps.com/maps-sdk/img/dashed-line.png)

-   `NEW` European customers can now specify a `CO2Class` in the `TrailerCfg` route option to calculate accurate toll costs in countries that use emissions-based pricing. See [toll detail CO2 classes](/restful-apis/routing/route-reports/toll-detail/#co-classes) for configuration details.

-   `NEW` Added a new example of how to retrieve and [display a route path report](../../../examples/pages/route-path-report-as-map-source-and-layer/index.md).

### Maps v4.2.6

**January 2026**

-   `IMPROVED` This version includes internal performance improvements that do not impact how developers and users interact with the SDK.

### Maps v4.2.5

**September 2025**

-   `NEW` Introduced an example for building an [animated walking tracker](../../../examples/pages/walking-tracker/index.md). This sample demonstrates how to display real-time movement on the map to support use cases such as fitness tracking, guided tours, and live delivery updates.

-   `FIXED` Standardized Single Search URLs for location searches in both AWS and Azure environments. This update ensures consistent configuration across cloud providers, and reduces the risk of mismatches.

### Maps v4.2.4

**August 2025**

-   `NEW` Added APIs to enable or disable box zoom interaction on the map: `map.boxZoom.enable()` and `map.boxZoom.disable()`. Box zoom lets users hold the **Shift** button and drag to draw a rectangle, zooming the map to the selected area. This feature is disabled by default.

![Box zoom](https://developer.trimblemaps.com/maps-sdk/img/box-zoom.gif)

-   `NEW` Added a `setCloudProvider` method to dynamically switch the base cloud provider URL (e.g., to Azure). By default, the SDK uses AWS-hosted services.

Example usage:

```js
TrimbleMaps.setCloudProvider(TrimbleMaps.Common.CloudProvider.AZURE);
TrimbleMaps.setCloudProvider(TrimbleMaps.Common.CloudProvider.AWS);
```

-   `IMPROVED` Updated the `setRouteState()` method to enhance route highlighting. When setting a route as inactive (`setRouteState(false)`), both the route line and its stop icons are now visually dimmed. This provides a clearer distinction between active and inactive routes on the map.

![route line state](https://developer.trimblemaps.com/maps-sdk/img/route-line.png)

-   `IMPROVED` Added [examples](../../../examples/pages/index.md) for route dashed-line styling and optimizing markers.

### Custom Places Add-on v2.2.1, Energy Add-on v2.2.1, Route Modifiers Add-on v2.1.1

-   `IMPROVED` Pop-ups now close when the user presses the **Esc** key.

### Draw Tool Add-on v2.2.1

-   `FIXED` The default radius used in DrawCircle mode was fixed to correctly represent the default metric value of 1 km.

### Map Menu Add-on v2.2.1

-   `FIXED` The 3D Buildings layer is now automatically disabled in the **Content Layers** menu when the **Satellite** map style is selected, preventing console errors and improving stability.

-   `FIXED` Resolved an issue where Places remained visible on the map after being disabled by the user in the **Content Layers** menu.

### Draw Tool Add-on v2.2.0

**June 2025**

-   `IMPROVED` Added a new tool to draw circles on the map.

![Draw circle tool](https://developer.trimblemaps.com/maps-sdk/img/draw-circle.png)

### Maps v4.2.3

**June 2025**

-   `IMPROVED` Added support for passing a ZIP code without coordinates to the RoutePath and Report services.
-   `FIXED` Improved handling of API responses with **204 No Content**.
-   `FIXED` Fixed issues with truck restrictions on the map, including the display of turn restrictions on roads that have no turns.

### Maps v4.2.2

**April 2025**

-   `FIXED` Fixed route option region and DataVersion value when no default value is set for the map.
-   `FIXED` Route options default data version fix
-   `FIXED` Fixed issue where active route stops were not highlighted on the map

### Maps v4.2.1

**March 2025**

-   `IMPROVED` Added a new method to log whether content layers have been successfully loaded. A `content.add event` is displayed in the console to verify the layer has been added.

-   `FIXED` Fixed a Points of Interest (POI) console error in the Map Menus add-on.

### Maps v4.2.0

**February 2025**

-   `IMPROVED` Improved the display of details in Places pop-ups.

![Places pop-up](https://developer.trimblemaps.com/maps-sdk/img/release_notes_places_pop_up.png)

-   `IMPROVED` Added turn restrictions to the [Truck Restrictions map layer](../../../developer-guide/pages/map-layers/truck-restrictions/index.md).

![Turn restrictions](https://developer.trimblemaps.com/maps-sdk/img/release_notes_turn_restrictions.png)

-   `IMPROVED` The `PlaceId` parameter can now be included in route path and route reports API calls. This allows for routing to your company’s private (custom) places created in ContentTools or with the [Places API](https://developer.trimblemaps.com/restful-apis/places/creating-a-place/).

-   `FIXED` Fixed the display of traffic flow in the Oceania region so it does not overlap other icons.

-   `FIXED` Fixed console errors when clicking certain truck restriction icons.

### Maps v4.1.0

**November 2024**

-   `IMPROVED` When you drag and drop the route path on the map to create a new stop to a Place (custom or public), the `placeId` of that place is now passed in `routePath` and `routeReport` requests.

![Drag Custom Place](https://developer.trimblemaps.com/maps-sdk/img/release_notes_custom_place_drag.png)

### Maps v4.0.0

**October 2024**

-   `NEW` JavaScript Maps SDK v4 includes a wide range of new features and updates to improve performance, customization, and user interaction with maps embedded in your application.

![Trimble Maps v4 screenshot displaying Live data on a map](https://developer.trimblemaps.com/maps-sdk/img/release_notes_live_data.jpg)

The latest version of the Maps SDK provides better support for features such as drawing real-time data on the map. This example shows a vehicle's route line drawn from GPS tracks.

Key updates for Maps v4 include:

#### Speed and performance

Maps v4 offers high-performance vector tiles with customizable styles and layers. Optimized for performance, including efficient rendering and data management, Maps v4 supports large datasets and smooth interactions. In addition, the new version:

-   `IMPROVED` Implements efficient caching strategies for tiles to avoid reloading and rendering tiles that have already been processed. This reduces redundant work and speeds up map rendering.
-   `IMPROVED` Prioritizes the loading and rendering of tiles based on the current view and zoom level. Tiles that are currently visible or likely to be visible soon are loaded first, enhancing responsiveness.
-   `IMPROVED` Implements throttling techniques to manage high-frequency events more efficiently, ensuring that the map remains responsive under heavy user interaction.
-   `IMPROVED` Employs asynchronous loading of map resources (such as tiles and data) to avoid blocking the main rendering thread and ensure a responsive user interface.
-   `IMPROVED` Uses debounced event listeners to limit the frequency of event handling (e.g., during panning or zooming), reducing the computational load and improving responsiveness.
-   `IMPROVED` Delays the loading of non-essential resources until they are needed, which helps in managing initial load times and improving perceived performance.
-   `IMPROVED` Uses texture atlases to group multiple images into a single texture, reducing the number of texture bindings and state changes during rendering.

#### Customization

The new version provides support for various layer types including vector, raster, and GeoJSON layers. You can control the visibility and styling of these layers. With Maps v4, you can:

-   `IMPROVED` Add custom [markers and icons](../../../examples/pages/data-visualization-icons/index.md), which can be dynamically controlled.
-   `IMPROVED` Define map styles using JSON, similar to Maps v3. This includes detailed control over how map features are rendered.
-   `NEW` Render 3D terrain and building extrusions, adding depth and realism to the map.
-   `NEW` Integrate with other open-source mapping tools and services.

#### User experience

Speed and rendering improvements enhance user experience by limiting any delay before the map appears in the app. In addition, Maps v4:

-   `IMPROVED` Includes interactive capabilities like click and hover events. You can attach custom event handlers to map features.
-   `IMPROVED` Improves support for keyboard navigation and accessibility features.
-   `IMPROVED` Supports [smooth transitions and animations for map features](../../../examples/pages/live-feature-update/index.md) and layers compared to v3 as Maps v4 has WebGL2 support, which is not available in v3.

### Upgrading to v4

While v4 is backward compatible with v3, there are differences that may require [slight changes in your implementation](../../../versioned-guides/v4/v4-overview/index.md).
