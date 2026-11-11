---
title: "Release Notes"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/release-notes/"
platform: "shared"
content_type: "guides"
fetched_at: "2026-11-03T23:26:47.231Z"
---
# Release Notes

**IMPORTANT:** To support devices running iOS 27, you must also update the following dependent libraries:

-   Turf 1.1.0
-   TrimbleMapsWebservicesClient 2.2.0
-   Plugins 2.2.0

### Android v2.4.2

**October 2026**

-   `FIXED` Updated workflow to clear API and asset credentials that are incorrectly persisting between sessions.

### iOS v2.1.1

**April 20, 2026**

-   `FIXED` Fixed an issue where the asset licensing response could return nil, and enhanced logging for better asset login troubleshooting.

### iOS v2.1

**March 2026**

-   `NEW` You can now display [Route Modifiers (Avoids and Favors)](../../../ios/examples/avoid-favors-layer/index.md) as a map layer for better visibility during route planning and navigation. A company’s available modifiers are linked to its API key. Use an [array of `setIDs` to specifically choose](../../../ios/guides/trimble-layers/index.md#avoidfavors-layer) which of a company’s modifier sets to display at any time.

-   `IMPROVED` Restricted zone voice alerts are now issued only once at the start of each trip leg, preventing repeated notifications until the user exits and re-enters the zone.

-   `FIXED` Fixed a bug where the default **My Profiles** tab was visible even when an asset had a Configuration Profile with the **Routing Profile Creating & Editing** setting disabled.

-   `FIXED` Resolved memory crashes in TrimbleMapsAccounts that could occur under specific conditions.

**IMPORTANT UPGRADE NOTE**
With this release, the naming convention for map style URLs has changed to `TMGLTrimbleMobileStyle.{STYLE NAME}URL`. Please update all style references in your code to the new format when upgrading to v2.1 to ensure compatibility. In addition, the following styles have been deprecated: `TERRAIN`, `TRANSPORTATION`, `BASIC`, `DATALIGHT`, `DATADARK`, `DEFAULT`, `SATELLITE`.

### .NET MAUI v2.0.1

**February 2026**

-   `IMPROVED` The .NET MAUI SDK now includes all updates through Android v2.4.1, featuring an enhanced mapping layer built on a MapLibre Native fork with contributions from Trimble Inc.

**IMPORTANT UPGRADE NOTE**
With this release, the naming convention for map styles has changed from `Style.NAME` to `Style.TrimbleMobileStyle.NAME`. Please update all style references in your code to the new format when upgrading to v2.2 to ensure compatibility. In addition, the following styles have been deprecated: `Style.TERRAIN`, `Style.TRANSPORTATION`, `Style.BASIC`, `Style.DATALIGHT`, `Style.DATADARK`, `Style.DEFAULT`, `Style.SATELLITE`.

### Android v2.4.1

**February 2026**

-   `NEW` You can now display [Route Modifiers (Avoids and Favors)](../../../android/examples/avoid-favors-layer/index.md) as a map layer for better visibility during route planning and navigation. A company’s available modifiers are linked to its API key. Use an [array of `setIDs` to specifically choose](../../../android/guides/trimble-layers/index.md#toggle-and-filter-avoidfavors-layer) which of a company’s modifier sets to display at any time.

### React Native v0.3

**January 2026**

-   `IMPROVED` The React Native version of the SDK now includes all updates from Android v2.3 and iOS 2.0, as well as all prior updates listed for these platforms.

### .NET MAUI v1.1

**January 2026**

-   `IMPROVED` The .NET MAUI version of the SDK has been updated to .NET 10.

### Android v2.3

**January 2026**

-   `IMPROVED` Restricted zone voice alerts are now issued only once at the start of each trip leg, preventing repeated notifications until the user exits and re-enters the zone.
-   `FIXED` Fixed a bug where the default **My Profiles** tab was visible even when an asset had a Configuration Profile with the **Routing Profile Creating & Editing** setting disabled.

### Android v2.2

**October 2025**

-   `NEW` The SDK now supports 16 KB memory page sizes for performance enhancements including faster app launches and improved battery usage. (Requires devices that support and have enabled 16 KB page sizes.)

**IMPORTANT UPGRADE NOTE**
With this release, the naming convention for map styles has changed from `Style.NAME` to `Style.TrimbleMobileStyle.NAME`. Please update all style references in your code to the new format when upgrading to v2.2 to ensure compatibility. In addition, the following styles have been deprecated: `Style.TERRAIN`, `Style.TRANSPORTATION`, `Style.BASIC`, `Style.DATALIGHT`, `Style.DATADARK`, `Style.DEFAULT`, `Style.SATELLITE`.

### Android v2.1.2

**September 2025**

-   `NEW` The SDK now uses a fork of MapLibre Native for mapping, with additional contributions made by Trimble Inc.
-   `FIXED` Fixed an issue where the opening hours for POIs were sometimes not being displayed.
-   `FIXED` Resolved a bug with location permission handling caused by a dependency in Google Play Services.
-   `FIXED` Upgraded SQLite-related libraries to resolve a dependency issue and address a related security warning.

### iOS SDK 2.0

**August 2025**

-   `NEW` Added a truck restrictions layer to display restrictions on the map.
-   `FIXED` Resolved a memory leak reported by a customer, improving resource management.
-   `FIXED` Corrected the rendering of the line gradient following the puck.
-   `FIXED` Improved tile rendering performance in the EU region, addressing slow load times.

### Android SDK v1.5

**May 2025**

-   `IMPROVED` Added the option to enter a location as an address plus GPS coordinates. This improves the accuracy of aligning (“snapping”) the location to the nearest road segment. This is especially useful when the address does not exactly match the location.
-   `IMPROVED` Increased the default timeout to 20 seconds (20,000 milliseconds) to give the application more time to calculate longer routes. Also added an optional **timeout()** parameter to the **RouteOptions** and **PoisOnRouteOptions** builders. This allows you to set your own timeout value, entered in milliseconds. If the timeout is set in the RouteOptions, the PoisOnRouteOptions will also use this RouteOptions timeout.
-   `FIXED` Fixed an issue with searches using POI buttons such as Gas Stations or Weigh Stations.

### iOS SDK v1.2

**May 2025**

-   `IMPROVED` Added the option to enter a location as an address plus GPS coordinates. This improves the accuracy of aligning (“snapping”) the location to the nearest road segment. This is especially useful when the address does not exactly match the location.

-   `IMPROVED` Added the ability to search for Points of Interest (POIs)—gas stations, truck stops, weigh stations, and more—along the route.

-   `IMPROVED` Added support for sending trip information to [RouteReporter](https://www.youtube.com/watch?v=edm5T25wQJQ), a Trimble web tool for post-trip analysis to improve driver safety and route compliance.

-   `IMPROVED` The SDK can now call information from the Trimble Places database using the **TrimblePlacesPlugin**. The Places database includes details ranging from entrances and exits to dwell times for millions of commercial locations across North America and Europe that serve the transportation industry, enabling developers to integrate precise location data into their applications.

-   `IMPROVED` Added RouteProfile routeOptions including:

    -   `options.useAvoidsAndFavors`: Enables the use of avoids and favors for route customization.
    -   `options.useCustomRoadSpeeds`: Allows the use of custom road speeds for route calculations.
    -   `options.sideOfStreetAdherenceLevel`: Specifies the level of adherence to the side of the street for stops.
    -   `options.includeTollData`: Includes toll data in the route cost calculation.
    -   `options.highwayOnly`: Restricts the route to highways only.
    -   `options.overrideRestrict`: Overrides restrictions for specific road segments.
-   `IMPROVED` Updated the logging around attempting to access unlicensed features to give the user appropriate feedback when the failure is due to licensing, not the code.

-   `FIXED` Fixed the error message on authorization to clearly inform the user that an Internet connection is required to proceed.

-   `FIXED` Fixed an issue that caused logging to be reported after navigation ended.

-   `FIXED` Fixed the design and placement of the Trimble Maps logo on the map.

-   `FIXED` Fixed the reported ETA for a trip to take into consideration the local time zone of the destination.

-   `FIXED` Fixed issues related to adding stops to a trip, including an issue where newly added stops were incorrectly placed at the beginning of the trip instead of being appended in the correct order after previously scheduled stops.

-   `FIXED` Fixed an issue with the inconsistent application of metric and imperial units.

### iOS SDK v1.0.1

**December 2023**

-   `IMPROVED` Removed external dependency on **JWTDecode** version 3.0.1.
-   `IMPROVED` Added an overload to the `awaitInitialization` method that includes a timeout parameter (data type: long).
