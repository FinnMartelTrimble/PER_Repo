---
title: "Map Styles Marker"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/map-styles-marker/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:41:58.530Z"
---
# Map Styles Marker

With TrimbleMaps.Marker objects on the map, change map styles by calling the `setStyle` method.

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
            <input id="transportation" type="radio" name="rtoggle" value="TRANSPORTATION" checked="checked" />
            <label for="transportation">transportation</label>
            <input id="basic" type="radio" name="rtoggle" value="BASIC" />
            <label for="basic">basic</label>
            <input id="datalight" type="radio" name="rtoggle" value="DATALIGHT" />
            <label for="datalight">datalight</label>
            <input id="datadark" type="radio" name="rtoggle" value="DATADARK" />
            <label for="datadark">datadark</label>
            <input id="terrain" type="radio" name="rtoggle" value="TERRAIN" />
            <label for="terrain">terrain</label>
            <input id="satellite" type="radio" name="rtoggle" value="SATELLITE" />
            <label for="satellite">satellite</label>
        </div>

        <script>
            // This example shows how to switch map style while a marker is on the map.

            TrimbleMaps.setAPIKey('YOUR_API_KEY_HERE');
            const map = new TrimbleMaps.Map({
                container: 'map', // container id
                style: TrimbleMaps.Common.Style.TRANSPORTATION, // hosted style id
                center: [-74.60018, 40.36144], // starting position
                zoom: 12 // starting zoom
            });

            const layerList = document.getElementById('menu');
            const inputs = layerList.getElementsByTagName('input');

            function switchLayer (elem) {
                const styleId = elem.target.value;

                // Check if map is loaded and style is different from current
                if (map.isStyleLoaded()) {
                    try {
                        map.setStyle(TrimbleMaps.Common.Style[styleId]);
                    } catch (error) {
                        // Handle AbortError that can occur in SDK v4 when switching styles rapidly
                        if (error.name !== 'AbortError') {
                            console.error('Error switching map style:', error);
                        }
                    }
                } else {
                    // If map is not loaded, wait for it to load first
                    map.on('load', function() {
                        try {
                            map.setStyle(TrimbleMaps.Common.Style[styleId]);
                        } catch (error) {
                            if (error.name !== 'AbortError') {
                                console.error('Error switching map style:', error);
                            }
                        }
                    });
                }
            }

            for (let i = 0; i < inputs.length; i++) {
                inputs[i].onclick = switchLayer;
            }

            // Add marker after map loads to ensure proper rendering
            map.on('load', function() {
                const marker = new TrimbleMaps.Marker().setLngLat([-74.60018, 40.36144]).addTo(map);
            });
        </script>
    </body>
</html>
```
