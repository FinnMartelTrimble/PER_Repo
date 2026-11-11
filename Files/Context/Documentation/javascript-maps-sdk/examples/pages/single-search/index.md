---
title: "Single Search Add-on"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/single-search/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:44:21.160Z"
---
# Single Search Add-on

Initialize a map with a Single Search control. Single Search allows the user to geocode a location entered as a single string of text. [Learn more about the Single Search add-on](../../../developer-guide/pages/add-ons/single-search/index.md).

 Example Code▶

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css" />
        <script src="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.js"></script>
        <script src="https://maps-sdk.trimblemaps.com/addon/trimblemaps-singlesearch-2.1.0.js"></script>
        <link rel="stylesheet" href="https://maps-sdk.trimblemaps.com/addon/trimblemaps-singlesearch-2.1.0.css" />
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
                center: [-74.2, 40.5],
                zoom: 7
            });
            var ctrl = new TrimbleMapsControl.SingleSearch({
                placeholderText: "Search here",
                doneTypingInterval: 700,
                hideResults: true,
                minSearchTextLength: 3,
                locationRelevance: "mapCenter",
                searchOption: {
                  region: TrimbleMaps.Common.Region.WW,
                  maxResults: 30
                },
                markerStyle: {
                    graphicHeight: 26,
                    graphicWidth: 26,
                    graphicXOffset: -13,
                    graphicYOffset: -13
                },
                markerConfig: {
                    exclusive: true,
                    centerOnMap: true,
                    zoomLevel: 12
                },
                popupConfig: {
                    offset: 15,
                    show: true,
                    className: "single-search",
                    closeBox: true
                }
            });

            // Map#addControl takes an optional second argument to set the position of the control.
            // If no position is specified the control defaults to `top-right`.

            map.addControl(ctrl, "top-left");
        </script>
    </body>
</html>
```
