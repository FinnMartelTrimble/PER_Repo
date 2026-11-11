---
title: "Export Map Addon"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/export-map-addon/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:39:29.440Z"
---
# Export Map Addon

The Export Map addon allows is used to print a copy of the map. [Learn more about the Export Map add-on](../../../developer-guide/pages/add-ons/export-map/index.md).

 Example Code▶

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css" />
        <script src="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.js"></script>
        <script src="https://maps-sdk.trimblemaps.com/addon/trimblemaps-exportmap-2.1.0.js"></script>
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/addon/trimblemaps-exportmap-2.1.0.css" />
        <style>
            body { margin: 0; padding: 0; }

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
                style: TrimbleMaps.Common.Style.TRANSPORTATION, // hosted style id
                center: [-77.38, 39], // starting position
                zoom: 3, // starting zoom
                //printing requires that the renderer preserve the drawing buffer
                preserveDrawingBuffer: true
            });

            const clientHeight = document.getElementById('map').clientHeight;
            const clientWidth = document.getElementById('map').clientWidth;

            const exportMap = new TrimbleMapsControl.ExportMap(
            {
                pageTitle: 'Printed Map',
                top: 0,
                left: 0,
                height: clientHeight*4,
                width: clientWidth*4,
                addButton: true,
                // attributionPosition: 'bottom-right', // default 'bottom-right' // 'bottom-left' // 'top-right' // 'top-left'
            });

            map.addControl(exportMap);

        </script>
    </body>
</html>
```
