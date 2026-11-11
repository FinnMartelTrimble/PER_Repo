---
title: "Release Notes"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/release-notes/"
section: "release-notes"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:48:21.051Z"
---
# Release Notes

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../versioned-guides/v4/v4-overview/index.md).

#### Oct. 1, 2020

-   `IMPROVED` The weather radar coverage area for our [JavaScript maps](../../../../developer-guide/pages/getting-started/index.md) and [Mapping APIs](/restful-apis/mapping/) has been expanded to show more detail in regions throughout the world.

#### July 8, 2020

-   `NEW` New parameters were added to the Routing Layer of our JavaScript Maps that allow you to:

    -   Choose whether toll roads should be avoided when generating a route. Options for the new `tollRoads` parameter include use, avoid if possible, and always avoid.

    -   Choose to avoid or favor specific states or countries when generating a route. The new parameters are: `avoidCountry`, `avoidState`, `favorCountry`, and `favorState`.

-   `IMPROVED` The `hazMatType` and `tunnelCategory` parameters can now accept an array of values.

-   `IMPROVED` The `emiType` parameter used in Toll Detail Reports in Europe supports two additional emissions types: **EURO 0** and **EURO EEV**.

#### Jan. 29, 2020

-   `IMPROVED` New options were added for the [WeatherRadar Layer](../../../../developer-guide/pages/1.2/docs/weather/index.md), including wind and temperature forecasts and severe weather conditions.

#### Nov. 21, 2019

-   `IMPROVED` The region parameter in the [Base Map layer](../../../../developer-guide/pages/1.2/docs/layers/base-layer/index.md) no longer defaults to North America (NA). This allows customers licensed for Worldwide data to access the full data set without setting the region.

#### Oct. 7, 2019

-   `NEW` Added a [TruckRestrictions layer](../../../../unclassified/pages/1.2/leaflet/layers/index.md) to the Leaflet Plugin.

-   `IMPROVED` Enhanced the language options available in the [TrafficIncidents layer](../../../../developer-guide/pages/1.2/docs/layers/trafficincidents/index.md) of the Leaflet Plugin.

#### Sept. 19, 2019

-   `NEW` New hazmat types and tunnel categories for the European Region have been added to enhance routing in our JavaScript and Leaflet Plugin.

#### Sept. 5, 2019

-   `NEW` Added a [TrafficIncidents layer](../../../../unclassified/pages/1.2/leaflet/layers/index.md) to the Leaflet Plugin, as well as the ability to set a desired language in the [TrafficIncidents layer](../../../../developer-guide/pages/1.2/docs/layers/trafficincidents/index.md) of our JavaScript.

#### June 11, 2019

-   `IMPROVED` Added the ability to use [Trimble Maps curated premium satellite imagery](../../../../unclassified/pages/1.2/leaflet/layers/basemap-layer/index.md#map-styles) to the Leaflet Plugin.

-   `IMPROVED` Added the ability to control what data is overlaid on map tiles to the Leaflet Plugin.

-   `NOTE` Updated map tiles to show the new Trimble Maps logo.
