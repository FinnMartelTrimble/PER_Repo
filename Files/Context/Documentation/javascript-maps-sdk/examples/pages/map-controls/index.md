---
title: "Map Controls"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/map-controls/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:46:28.515Z"
---
# Map Controls

Add navigation, scale, and full-screen controls to the map.

 Example Code▶

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css" />
        <script src="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.js"></script>
        <style>
            body {
                margin: 0;
                padding: 0;
            }

            #map {
                position: absolute;
                top: 0;
                bottom: 0;
                width: 100%;
            }
        </style>
    </head>
    <body>
        <div id="map"></div>

        <script>
            TrimbleMaps.setAPIKey('YOUR_API_KEY_HERE');
            const map = new TrimbleMaps.Map({
              container: 'map', // container id
                style: TrimbleMaps.Common.Style.TRANSPORTATION, //hosted style id
                center: [-77.38, 39], // starting position
                zoom: 3 // starting zoom
            });

            map.addControl(new TrimbleMaps.NavigationControl());
            map.addControl(new TrimbleMaps.FullscreenControl());

            const scale = new TrimbleMaps.ScaleControl({
              maxWidth: 80,
              unit: 'imperial'
            });
            map.addControl(scale);
        </script>
    </body>
</html>
```
