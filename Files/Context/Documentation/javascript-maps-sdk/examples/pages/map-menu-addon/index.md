---
title: "MapMenu Add-on"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/map-menu-addon/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:41:49.644Z"
---
# MapMenu Add-on

Initialize a map with a Map Menu control. [Learn more about the MapMenu add-on](../../../developer-guide/pages/add-ons/map-menus/index.md).

 Example Code▶

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css" />
        <script src="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.js"></script>
        <script src="https://maps-sdk.trimblemaps.com/addon/trimblemaps-mapmenus-2.2.2.js"></script>
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/addon/trimblemaps-mapmenus-2.2.2.css" />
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
                center: [-74.2, 40.5],
                zoom: 7
            });
            mapMenusOptions = {
                showContentLayers: true,
                showBaseStyles: true,
                showCustomStyles: false,
                showMobileStyles: false,
                hideStyles: ['Accessible Dark', 'Accessible Light', 'Basic'],
                hideLayers: ['3D Buildings'],
            };

            var ctrl = new TrimbleMapsControl.MapMenus(mapMenusOptions);

            // Map#addControl takes an optional second argument to set the position of the control.
            // If no position is specified the control defaults to `top-right`.
            map.addControl(ctrl, "top-left");
        </script>
    </body>
</html>
```
