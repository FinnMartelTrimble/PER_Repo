---
title: "Truck Restrictions (Europe)"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/truck-restrictions-europe/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:44:51.995Z"
---
# Truck Restrictions (Europe)

The truck restrictions layer allows you to display truck restrictions on the map. By adding the `TruckRestrictionClickControl`, a pop-up message appears after clicking on a restriction. `TruckRestrictionFilterControl` allows you to filter restriction categories by general, dimension and hazmat. Requires [Trimble Maps v3.1.0](https://developer.trimblemaps.com/maps-sdk/release-notes/) or later.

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
            const myMap = new TrimbleMaps.Map({
                container: 'map', // container id
                style: TrimbleMaps.Common.Style.TRANSPORTATION, // hosted style id
                center: [-3.6944658469219442, 40.41492846161693], // Paris
                region: TrimbleMaps.Common.Region.EU,
                zoom: 15 // starting zoom
            });
            const truckRestriction = new TrimbleMaps.TruckRestriction();
            const ctrlClick = new TrimbleMaps.TruckRestrictionClickControl();
            myMap.addControl(ctrlClick);

            ctrlFilter = new TrimbleMaps.TruckRestrictionFilterControl({
                isVisible: true,
                category: "All",
                vehicleOptions: {
                    trkWeight: 13000,
                    trkWidth: 70,
                    trkLength: 40,
                    vehicleType: TrimbleMaps.Common.VehicleType.TRUCK
                }
            });

            myMap.addControl(ctrlFilter, 'top-left');
            myMap.on('load', function() {
                truckRestriction.addTo(myMap);
            });
            myMap.on('truckrestriction', () => {
                truckRestriction.setVisibility(true);
                ctrlFilter.filter();
            })
        </script>
    </body>
</html>
```
