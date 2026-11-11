---
title: "Strategy"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/strategy/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:42:23.956Z"
---
# Strategy

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../versioned-guides/v4/v4-overview/index.md).

Strategies deal with when to make requests for data and determine how to prepare features before they add into a layer.

### BBOX

BBox is a simple strategy that requests new features whenever the map bounds are outside the bounds of the previously requested set of features. This strategy will only fetch data for the desired area.

### Fixed

A simple strategy that requests features once and never requests new data.

### Cluster

Before rendering new features to the Vector layer, the cluster strategy can group the features together in clusters based on proximity to other features. Please visit the [Strategy](../layers/vectors/index.md#strategy) section in Vector layer guide page to see how it works.

### Marker Cluster

Similar to Cluster strategy in Vector Layer, the Marker Cluster strategy is used in [Marker](../layers/markers/index.md) Layer to group markers together before adding to layer.
