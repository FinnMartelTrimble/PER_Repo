---
title: "Road Surface"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/road-surface/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:42:52.324Z"
---
# Road Surface

The road surface layer allows you to display road surface conditions as a map tile overlay. (North America only) Once this layer is added, it will display a road surface data overlay that is color-coded to indicate the condition of the roads currently visible on the map.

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
                style: TrimbleMaps.Common.Style.DATALIGHT, // hosted style id
                center: [-98.38, 38.69], // starting position
                zoom: 3 // starting zoom
            });

            const roadSurfaceLayer = new TrimbleMaps.RoadSurface();

            map.on('load', function() {
                roadSurfaceLayer.addTo(map);
            });
        </script>
    </body>
</html>
```

The color legend for Road Surface map is as follows:

-   Not in range
-   Dry road
-   Wet road
-   Ice/snow
-   Mix water/snow
-   Dew
-   Melting snow
-   Frost
-   Icing rain
