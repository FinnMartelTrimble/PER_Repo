---
title: "v2 upgrade guide"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/upgrading/"
section: "versioned-guides"
api_category: null
sdk_version: "v2"
fetched_at: "2026-11-03T23:31:23.764Z"
---
# v2 upgrade guide

The latest version of the JavaScript Maps SDK uses vector map tiles, which provide a [wide range of additional features and benefits](/features-guide/map-visualization/) compared with our traditional JavaScript maps [(formerly ALK Maps)](../../../developer-guide/pages/1.2/docs/getting-started/index.md), which use raster tiles. In almost all cases, we recommend new Trimble Maps customers take advantage of the vector tile offering. This guide is meant to help existing raster customers understand how to upgrade to vector maps, as an upgrade requires client-side changes.

Whichever option you choose, we will continue to update all of our maps with the latest data designed specifically for commercial vehicles.

## Upgrade steps

#### 1\. Test your browser

If you haven’t already, please use our [test page](../../../developer-guide/pages/browser-compatibility/index.md) to check that the browser you are using is compatible with vector maps. Most modern browsers are able to render vector graphics but older browsers, or browsers built for specific hardware, may not.

#### 2\. Consider features and requirements

While both our raster and vector maps platforms support map rendering, routing, geocoding and many other features, they operate very differently. As a result some features may not be directly applicable in vector as they are in raster. We recommend:

1.  Create a checklist of the features you are currently using with raster maps.
2.  Compare how those features work in vector maps versus your current raster implementation. Our guides and examples cover many of the most common use cases. If you don’t find what you are looking for, please don’t hesitate to contact our [support team](https://maps.trimble.com/contact/). They are more than happy to help you. The table below may help get you started.

| Use Case | Examples |
| --- | --- |
| Map Initialization | [Raster](../../../developer-guide/pages/1.2/docs/getting-started/index.md#a-basic-map)/[Vector](../../../developer-guide/pages/getting-started/index.md#quickstart) |
| Context Menu | [Raster](../../../unclassified/pages/1.2/examples/contextmenu-control/index.md)/[Vector](../../../examples/pages/context-menu/index.md) |
| Change Map Style | [Raster](../../../unclassified/pages/1.2/examples/change-map-style/index.md)/[Vector](../../../examples/pages/map-styles/index.md) |
| Cluster | [Raster](../../../unclassified/pages/1.2/examples/cluster/index.md)/[Vector](../../../examples/pages/cluster-points/index.md) |
| Custom Panel | [Raster](../../../unclassified/pages/1.2/examples/custom-panel/index.md)/[Vector](../../../examples/pages/cluster-points/index.md) |
| EU Toll Detail Report | [Raster](../../../unclassified/pages/1.2/examples/eu-toll-detail-report/index.md)/[Vector](../../../examples/pages/toll-detail-report/index.md) |
| Feature Popup | [Raster](../../../unclassified/pages/1.2/examples/feature-popup/index.md)/[Vector](../../../examples/pages/marker-and-popup/index.md) |
| Feature Visibility | [Raster](../../../unclassified/pages/1.2/examples/feature-visibility/index.md)/[Vector](../../../examples/pages/hide-show-markers/index.md) |
| Geocoding Results | [Raster](../../../unclassified/pages/1.2/examples/geocoding-results/index.md)/[Vector](../../../developer-guide/pages/geocoding/index.md) |
| Layer Visibility | [Raster](../../../unclassified/pages/1.2/examples/layer-visibility/index.md)/[Vector](https://developer.trimblemaps.com/maps-sdk/guide/map-layers/) |
| POI Layer | [Raster](../../../unclassified/pages/1.2/examples/poi-layer/index.md)/[Vector](https://developer.trimblemaps.com/maps-sdk/guide/map-layers/#points-of-interest-poi) |
| Road Surface Layer | [Raster](../../../unclassified/pages/1.2/examples/road-surface-layer/index.md)/[Vector](../../../examples/pages/road-surface/index.md) |
| Route Report | [Raster](../../../unclassified/pages/1.2/examples/route-report/index.md)/[Vector](../../../developer-guide/pages/routing/index.md#reports) |

#### 3\. Consider your current software architecture

Does your existing application with raster maps make direct calls to Trimble Maps objects and functions throughout the code? If so, you may first want to consider creating your own mapping interface to provide a degree of separation between the map library and the rest of the application. That way, when switching from raster to vector, you will only have to update that mapping interface, not the entire application.

For raster users who already have this map abstraction in place, the switch to vector maps is more straightforward.
