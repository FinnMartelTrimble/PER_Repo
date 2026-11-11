---
title: "Display a Map (Europe)"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/display-a-map-europe/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:37.289Z"
---
# Display a Map (Europe)

Initialize a European map in an HTML element with the Trimble Maps JavaScript SDK. The `Region` parameter is optional. If region is not set, it will default to the appropriate region based on your map data licensing.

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

            html,body,#map {
                height: 100%;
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
                center: [2.341319, 48.857108], // Paris
                region: TrimbleMaps.Common.Region.EU,
                zoom: 14 // starting zoom
            });
        </script>
    </body>
</html>
```
