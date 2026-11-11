---
title: "Release Notes"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/release-notes"
fetched_at: "2026-11-03T23:30:39.853Z"
---

# Release Notes

Contents

-   -   [Android v2.2.1](#android-v221)
    -   [iOS v2.2.0](#ios-v220)
    -   [iOS v2.0.1 and v2.1.1](#ios-v201-and-v211)
    -   [iOS v2.1](#ios-v21)
    -   [Android v2.2](#android-v22)
    -   [Android v2.1](#android-v21)
    -   [Android v2.0](#android-v20)
    -   [Android v1.6.2](#android-v162)
    -   [iOS v2.0](#ios-v20)

### Android v2.2.1

**October 2026**

-   `FIXED` Updated workflow to clear API and asset credentials that are incorrectly persisting between sessions.

### iOS v2.2.0

**October 2026**

-   `IMPROVED` The SDK now supports iOS 27. When updating to v2.2.0, you must also update the following dependent libraries:
    -   Turf 1.1.0
    -   TrimbleMapsWebservicesClient 2.2.0
    -   Plugins 2.2.0

### iOS v2.0.1 and v2.1.1

**NOTE:** This fix was released in v2.1.1 on **April 20,2026**, and added to v2.0.1 on **May 8, 2026** for customers who did not previously upgrade to version 2.1.

-   `FIXED` Fixed an issue where the asset licensing response could return nil, and enhanced logging for better asset login troubleshooting.

### iOS v2.1

**March 2026**

-   `IMPROVED` Changed the default route refresh interval to 10 minutes to reduce the frequency of route requests.
-   `FIXED` Fixed issues that caused errors in how stops and routes are displayed in RouteReporter.
-   `FIXED` Fixed an issue in the sample app where the user’s location immediately jumps to the destination point.

**IMPORTANT UPGRADE NOTE**
With this release, the naming convention for map style URLs has changed to `TMGLTrimbleMobileStyle.{STYLE NAME}URL`. Please update all style references in your code to the new format when upgrading to v2.1 to ensure compatibility. In addition, the following styles have been deprecated: `TERRAIN`, `TRANSPORTATION`, `BASIC`, `DATALIGHT`, `DATADARK`, `DEFAULT`, `SATELLITE`.

### Android v2.2

**March 2026**

-   `IMPROVED` Increased the size of the icon a driver taps to view the complete trip list on the **Trip Preview** screen to improve usability.
-   `IMPROVED` Changed the default route refresh interval to 10 minutes to reduce the frequency of route requests.

### Android v2.1

**January 2026**

-   `IMPROVED` Restricted zone voice alerts are now issued only once at the start of each trip leg, preventing repeated notifications until the user exits and re-enters the zone.
-   `FIXED` Fixed a bug where the default **My Profiles** tab was visible even when an asset had a Configuration Profile with the **Routing Profile Creating & Editing** setting disabled.

### Android v2.0

**October 2025**

-   `NEW` CoPilot now supports 16 KB memory page sizes for performance enhancements including faster app launches and improved battery usage. (Requires devices that support and have enabled 16 KB page sizes.)
-   `FIXED` Addressed a problem with map data downloads and offline routing. Previously, downloaded maps were not rendered until the app was restarted, and users experienced continuous rerouting messages during offline navigation.

### Android v1.6.2

**September 2025**

-   `NEW` The SDK now uses a fork of MapLibre Native for mapping, with additional contributions made by Trimble Inc.
-   `FIXED` Fixed an issue where the opening hours for POIs were sometimes not being displayed.

### iOS v2.0

**August 2025**

-   `NEW` Added a truck restrictions layer to display restrictions on the map.
-   `FIXED` Fixed an issue where addresses were not displayed correctly in RouteReporter.
-   `FIXED` Fixed a bug that prevented map buttons from hiding when the bottom drawer was expanded.
-   `FIXED` Resolved a memory leak reported by a customer, improving resource management.
-   `FIXED` Resolved repeated notifications when entering and turning onto restricted roads.
-   `FIXED` Resolved a compatibility issue reported by a customer when running both the Nav SDK and CPIK Libraries simultaneously.
