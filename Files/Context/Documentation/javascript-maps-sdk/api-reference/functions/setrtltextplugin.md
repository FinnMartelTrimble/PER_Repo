---
title: "setRTLTextPlugin()"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/functions/setrtltextplugin/"
section: "api-reference"
api_category: "functions"
sdk_version: null
fetched_at: "2026-11-03T23:47:50.944Z"
---
# setRTLTextPlugin()

> **setRTLTextPlugin**(`pluginURL`: `string`, `lazy`: `boolean`): `Promise`<`void`\>

Sets the map’s [RTL text plugin](https://www.mapbox.com/mapbox-gl-js/plugins/#mapbox-gl-rtl-text). Necessary for supporting the Arabic and Hebrew languages, which are written right-to-left.

## Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `pluginURL` | `string` | URL pointing to the Mapbox RTL text plugin source. |
| `lazy` | `boolean` | If set to `true`, TrimbelMaps will defer loading the plugin until rtl text is encountered, rtl text will then be rendered only after the plugin finishes loading. |

## Returns

`Promise`<`void`\>

## Example

```ts
setRTLTextPlugin('https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.2.3/mapbox-gl-rtl-text.js', false);
```
