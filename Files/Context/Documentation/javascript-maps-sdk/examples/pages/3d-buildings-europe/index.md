---
title: "3D Buildings (Europe)"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/3d-buildings-europe/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:31:18.379Z"
---
# 3D Buildings (Europe)

Displays 3D buildings on the map with Europe region maps. Requires [Trimble Maps v3.0.0](https://developer.trimblemaps.com/maps-sdk/release-notes/) or later. [Learn more about the 3D Buildings layer](../../../developer-guide/pages/map-layers/3d-buildings/index.md).

 Example Code▶

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css" />
    <script src="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.js"></script>
    <style>
      body { margin: 0; padding: 0; }
      #map {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 100%;
      }
      .note {
        position: absolute;
        top: 20px;
        left: 20px;
        background-color: rgba(255, 255, 255, 0.8);
        font-family: system-ui, sans-serif;
        font-weight: bold;
        padding: 4px 8px;
        color: maroon;
      }
    </style>
  </head>
  <body>
    <div id="map"></div>
    <div class="note">Right-click drag to rotate</div>
    <script>
      TrimbleMaps.setAPIKey('YOUR_API_KEY_HERE');
      const map = new TrimbleMaps.Map({
        container: 'map',
        style: TrimbleMaps.Common.Style.TRANSPORTATION,
        zoom: 16,
        center: [2.341319, 48.857108], // Paris
        region: TrimbleMaps.Common.Region.EU,
        pitch: 90,
      });

  map.on('load', () => {
    if (map.getLayer('building_3d')) {
        map.setLayoutProperty(
            'building_3d',
            'visibility',
            'visible'
        );
    }
  });
    </script>
  </body>
</html>
```
