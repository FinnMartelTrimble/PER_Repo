---
title: "Navigate the map with game-like controls"
source_url: "https://developer.trimblemaps.com/maps-sdk/examples/navigate-the-map-with-game-like-controls/"
section: "examples"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:48:33.225Z"
---
# Navigate the map with game-like controls

Use the keyboard’s arrow keys to move around the map with game-like controls. Requires [Trimble Maps v4.0.0](../../../release-notes/pages/v4/index.md) or later.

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
      html,
      body,
      #map {
        height: 100%;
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
        center: [-87.6298, 41.8781],
        zoom: 17,
        bearing: -12,
        pitch: 60,
        interactive: false,
      });

      // pixels the map pans when the up or down arrow is clicked
      const deltaDistance = 100;

      // degrees the map rotates when the left or right arrow is clicked
      const deltaDegrees = 25;

      function easing(t) {
        return t * (2 - t);
      }

      map.on('load', () => {
        map.getCanvas().focus();

        map.getCanvas().addEventListener(
          'keydown',
          (e) => {
            e.preventDefault();
            if (e.which === 38) {
              // up
              map.panBy([0, -deltaDistance], {
                easing,
              });
            } else if (e.which === 40) {
              // down
              map.panBy([0, deltaDistance], {
                easing,
              });
            } else if (e.which === 37) {
              // left
              map.easeTo({
                bearing: map.getBearing() - deltaDegrees,
                easing,
              });
            } else if (e.which === 39) {
              // right
              map.easeTo({
                bearing: map.getBearing() + deltaDegrees,
                easing,
              });
            }
          },
          true
        );
      });
    </script>
  </body>
</html>
```
