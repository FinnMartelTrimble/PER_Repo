---
title: "Datasets and Versions"
source_url: "https://developer.trimblemaps.com/restful-apis/appendix/datasets-and-versions/"
topic_slug: "datasets-and-versions"
last_updated: "September 24, 2026"
table_count: 0
fetched_at: "2026-11-03T23:38:33.396Z"
---

# Datasets and Versions

**Source:** https://developer.trimblemaps.com/restful-apis/appendix/datasets-and-versions/

**Structured tables:** none

Depending on your licensing, you may have multiple datasets and software versions available for use in routing and route reports. These sets are selected in API calls by using the `dataVersion` or `dataset` parameters. `Current` is the default value for all APIs.

### dataVersion Options

-   **PCMXX**: These values use the data and software as it was at the time that version “XX” of PC\*Miler was released. For example, `PCM24` or `PCM32`. ([Older versions that end in .1](#1-versions) are not supported in Web Services.)
    
-   **PCM\_WW** (Worldwide): Uses data from the latest [PC\*Miler Worldwide release](#worldwide-notes). **Note:** PCM\_WW is designed primarily for calculating distances between locations for freight rating and billing. If you require driving directions with PCM\_WW, contact your sales representative to ensure your API key is configured to always use the most current map data for each region.
    
-   **PCM\_NA** (North America), **PCM\_EU** (Europe), **PCM\_OC** (Oceania), **PCM\_SA** (South America), **PCM\_ME** (Middle East), **PCM\_AS** (Asia), **PCM\_AF** (Africa), **PCM\_GT** (GeoTrack): These values use the most current software and data for the region selected. [View list of countries by region](./country-code.md).
    
-   **Current** (Default): Uses the most current software and data for any regions you have available based on your licensing.
    
-   **Baseline**: Uses the original data and software for the most current version release of PC\*Miler.
    

### dataset Options

For [Location (Geocoding) APIs](https://developer.trimblemaps.com/restful-apis/location/), and the [Route Path API](https://developer.trimblemaps.com/restful-apis/mapping/route-geometry/route-path/), the `dataset` parameter accepts the same values as `dataVersion`.

For other Mapping APIs, `dataset` options include:

-   **PCM\_WW** (Worldwide): Uses data from the [latest PC\*Miler Worldwide release](#worldwide-notes). **Note:** PCM\_WW is designed primarily for calculating distances between locations for freight rating and billing. If you require driving directions with PCM\_WW, contact your sales representative to ensure your API key is configured to always use the most current map data for each region.
    
-   **PCM\_NA** (North America), **PCM\_EU** (Europe), **PCM\_OC** (Oceania), **PCM\_SA** (South America), **PCM\_ME** (Middle East), **PCM\_AS** (Asia), **PCM\_AF** (Africa), **PCM\_GT** (GeoTrack): These values use the most current software and data for the region selected. [View list of countries by region](./country-code.md).
    
-   **Current** (Default): Uses the most current software and data for any regions you have available based on your licensing.
    

### About PC\*\\Miler version releases

A new version of PC\*Miler is released each year. It incorporates all of the most current data and routing enhancements at the time of release. In Routing APIs, the version release is used by setting the `dataVersion` to `PCMXX`, with `XX` being the version number.

Those same routing and data enhancements in each version release are released throughout the year in the Routing APIs, as detailed in [our release notes](https://developer.trimblemaps.com/restful-apis/release-notes/location-routing-mapping-apis/). You can take advantage of them at any time by using the default `dataVersion` of `Current`.

The standardized “numbered” annual version releases are mostly used by shippers and carriers when generating distances for freight rating and billing. It helps ensure they are generating the same PC\*Miler distances for the same trucking lanes, and that distances match those returned by our [installed “on-premises” versions of PC\*Miler](https://learn.transportation.trimble.com/discover/drill-down/?cl=s&q=3160).

#### Building truck routes

`Current` is the recommended setting for generating truck route paths and driving directions because it takes into account new road construction. However, updates to the map data may cause a `Current` route to differ in mileage from the same route generated with a numbered PC\*Miler version.

If you do not need data from older versions of PC\*Miler, [contact us](https://learn.transportation.trimble.com/contact-maps-support/) to have your API key set to **always** use `Current` data (Commercial Routing Only).

### .1 versions

Ending with version 27 in 2013, PC\*Miler included .1 numbered versions of on-premises map data. These .1 versions **are not available in Web Services**. The .1 releases, also known as the Carrier Version, were only distributed to Official Military Haulers to be compliant with the Department of Defense requirement to bill using the Defense Table of Official Distances (DTOD). Subsequent versions replaced .1 data with annual PC\*Miler Worldwide dataset releases. As a result, some distance mismatches may occur when comparing Web Services results to on-premises .1 versions.

### Worldwide notes

If your API key is licensed for PC\*Miler WorldWide data, the following behavior applies based on your `dataset` or `dataVersion` parameter:

-   `PCM_WW` - Uses the latest `Current` version software with data from the most recent annual PC\*Miler Worldwide release.
-   A numbered PC\*Miler version (e.g. `PCM39`) - Uses the software from that PC\*Miler version release with data from that same numbered PC\*Miler Worldwide release.
-   If your key also includes the `Use NA version for Rating` add-on and you specify a numbered PC\*Miler version - Uses both the data and software from that specific PC\*Miler version.

*Last updated September 24, 2026.*
