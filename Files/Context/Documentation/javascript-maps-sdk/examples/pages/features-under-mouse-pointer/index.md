---
title: "Features Under Mouse Pointer"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/features-under-mouse-pointer/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:39:42.652Z"
---
# Features Under Mouse Pointer

Get the features under a mouse pointer.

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
      width: 50%;
  }

  #features {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 50%;
      overflow: auto;
      background: rgba(255, 255, 255, 0.8);
  }
  </style>
</head>
<body>
  <div id="map"></div>
  <pre id="features"></pre>
    <script>
            TrimbleMaps.setAPIKey('YOUR_API_KEY_HERE');
            const map = new TrimbleMaps.Map({
            container: 'map', // container id
            style: TrimbleMaps.Common.Style.TRANSPORTATION, //hosted style id
            center: [-80.00633,40.44888], // starting position
            zoom: 14 // starting zoom
            });

            map.on('mousemove', (e) => {
                const features = map.queryRenderedFeatures(e.point);

                const displayProperties = [
                    'type',
                    'properties',
                    'id',
                    'layer',
                    'source',
                    'sourceLayer',
                    'state'
                ];

                const displayFeatures = features.map((feat) => {
                    const displayFeat = {};
                    displayProperties.forEach((prop) => {
                        displayFeat[prop] = feat[prop];
                    });
                    return displayFeat;
                });

                document.getElementById('features').innerHTML = JSON.stringify(
                    displayFeatures,
                    null,
                    2
                );
            });
    </script>
  </body>
</html>
```
