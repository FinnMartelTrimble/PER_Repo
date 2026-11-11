---
title: "Weather"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/weather/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:45:56.241Z"
---
# Weather

Weather layers allow you to dislay weather radar and satellite clouds data overlayed on the current map.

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

            #menu {
                position: absolute;
                background: #fff;
                padding: 10px;
                font-family: 'Open Sans', sans-serif;
            }
        </style>
    </head>
    <body>
        <div id="map"></div>
        <div id="menu">
            <input id="weather_radar" type="radio" name="rtoggle" value="weather_radar" checked="checked" />
            <label for="weather_radar">radar</label>
            <input id="weather_cloud" type="radio" name="rtoggle" value="weather_cloud" />
            <label for="weather_cloud">clouds</label>
        </div>

        <script>
            TrimbleMaps.setAPIKey('YOUR_API_KEY_HERE');
            const map = new TrimbleMaps.Map({
                container: 'map', // container id
                style: TrimbleMaps.Common.Style.TRANSPORTATION, // hosted style id
                center: [-98.38, 38.69], // starting position
                zoom: 3 // starting zoom
            });

            // Create weather layer instances
            const weatherRadar = new TrimbleMaps.WeatherRadar();
            const weatherCloud = new TrimbleMaps.WeatherCloud();

            function switchLayer(layerId) {
                if (layerId === 'weather_radar') {
                    weatherRadar.setVisibility(true);
                    weatherCloud.setVisibility(false);
                } else if (layerId === 'weather_cloud') {
                    weatherCloud.setVisibility(true);
                    weatherRadar.setVisibility(false);
                }
            }

            function clickHandler(elem) {
                switchLayer(elem.target.value);
            }

            const layerList = document.getElementById('menu');
            const inputs = layerList.getElementsByTagName('input');

            map.on('load', function() {
                // Add weather layers to the map
                weatherRadar.addTo(map);
                weatherCloud.addTo(map);

                // Set up event handlers
                for (const element of inputs) {
                    element.onclick = clickHandler;
                    if(element.checked === true) {
                        switchLayer(element.id);
                    }
                }
            });

        </script>
    </body>
</html>
```
