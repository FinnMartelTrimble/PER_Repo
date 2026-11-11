---
title: "AttributionControlOptions"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/attributioncontroloptions/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:25.327Z"
---
# AttributionControlOptions

> **AttributionControlOptions**: `object`

The [AttributionControl](../classes/attributioncontrol.md) options object

## Type declaration

### compact?

> `optional` **compact**: `boolean`

If `true`, the attribution control will always collapse when moving the map. If `false`, force the expanded attribution control. The default is a responsive attribution that collapses when the user moves the map on maps less than 640 pixels wide. **Attribution should not be collapsed if it can comfortably fit on the map. `compact` should only be used to modify default attribution when map size makes it impossible to fit default attribution and when the automatic compact resizing for default settings are not sufficient.**

### customAttribution?

> `optional` **customAttribution**: `string` | `string`\[\]

Attributions to show in addition to any other attributions.
