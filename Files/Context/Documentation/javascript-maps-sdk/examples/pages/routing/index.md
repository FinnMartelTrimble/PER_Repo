---
title: "Routing"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/routing/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:43:52.870Z"
---
# Routing

Display a route on the map. [Learn more about Routing.](../../../developer-guide/pages/routing/index.md).

 Example Code▶

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css">
        <script src="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.js"></script>
        <style>
            body {
                margin: 0;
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
                container: 'map',
                style: TrimbleMaps.Common.Style.TRANSPORTATION,
                center: new TrimbleMaps.LngLat(-74.566234, 40.49944),
                zoom: 8
            });
            const myRoute = new TrimbleMaps.Route({
            routeId: "myRoute",
            stops: [
              new TrimbleMaps.LngLat(-74.566234, 40.49944),
              new TrimbleMaps.LngLat(-74.629749, 40.26118)
            ]
            });
            map.on('load', function() {
              myRoute.addTo(map);
            });
        </script>
    </body>
</html>
```
