---
title: "Custom Places"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/custom-places/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:07.871Z"
---
# Custom Places

Add your own places to a map. [Learn more about the Custom Places add-on](../../../developer-guide/pages/add-ons/custom-places/index.md).

 Example Code▶

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css" />
        <script src="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.js"></script>
        <script src="https://maps-sdk.trimblemaps.com/addon/trimblemaps-customplaces-2.2.1.js"></script>
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/addon/trimblemaps-customplaces-2.2.1.css" />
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
                style: TrimbleMaps.Common.Style.TRANSPORTATION, //hosted style id
                center: [-84.5, 39.1],
                zoom: 8
            });
            var ctrl = new TrimbleMapsControl.CustomPlaces();

            // Map#addControl takes an optional second argument to set the position of the control.
            // If no position is specified the control defaults to `top-right`.

            map.addControl(ctrl, "top-left");
        </script>
    </body>
</html>
```
