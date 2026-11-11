---
title: "Custom Layers"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/custom-layers/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:04.294Z"
---
# Custom Layers

Add your own layers to display custom data. [Learn more about Map Layers](../../../developer-guide/pages/map-layers/custom-layers/index.md).

 Example Code▶

```html
<!doctype html>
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
                zoom: 9 // starting zoom
            });
            var point = {
                type: 'FeatureCollection',
                features: [
                    {
                        type: 'Feature',
                        properties: {},
                        geometry: {
                            type: 'Point',
                            coordinates: [-77.38, 39]
                        }
                    }
                ]
            };
            // Wait for the map to load before adding layers and data sources
            map.on('load', function () {
                map.addSource('point', {
                    type: 'geojson',
                    data: point
                });
                map.addLayer({
                    'id': 'point',
                    'source': 'point',
                    'type': 'circle',
                    'paint': {
                    'circle-color': "blue",
                    'circle-radius': 10
                    }
                });
            });

        </script>
    </body>
</html>
```
