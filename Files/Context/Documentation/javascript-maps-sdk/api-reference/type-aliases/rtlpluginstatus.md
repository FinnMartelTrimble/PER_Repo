---
title: "RTLPluginStatus"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/rtlpluginstatus/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:54.314Z"
---
# RTLPluginStatus

> **RTLPluginStatus**: `"unavailable"` | `"deferred"` | `"requested"` | `"loading"` | `"loaded"` | `"error"`

The possible option of the plugin’s status

`unavailable`: Not loaded.

`deferred`: The plugin URL has been specified, but loading has been deferred.

`requested`: at least one tile needs RTL to render, but the plugin has not been set

`loading`: RTL is in the process of being loaded by worker.

`loaded`: The plugin is now loaded

`error`: The plugin failed to load
