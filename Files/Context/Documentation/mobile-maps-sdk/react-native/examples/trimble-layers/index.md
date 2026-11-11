---
title: "Trimble Layers"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/react-native-maps/trimble-layers/"
platform: "react-native"
content_type: "examples"
fetched_at: "2026-11-03T23:34:38.783Z"
---
# Trimble Layers

Add specialized layers to the map, ranging from weather alerts to 3D buildings.

![Trimble Layers](https://developer.trimblemaps.com/mobile-maps-sdk/img/mobile-maps-trimble-layers.png)

### Sample code

```tsx
import { Camera, Map, TrimbleMaps } from "@trimblemaps/maps-react-native";

<Map
  mapStyle={TrimbleMaps.StyleURL.MobileDay}
  style={{ flex: 1 }}
  showsTraffic
  showsWeatherRadar
  shows3dBuildings
  showsPoi
  showsTruckRestrictions
  truckRestrictionsFilter={{ categories: ["hazmat"] }}
>
  <Camera initialViewState={{ center: [-74.006, 40.7128], zoom: 14, pitch: 45 }} />
</Map>
```

See [Trimble layers](../../guides/trimble-layers/index.md) for the full list of layer props and imperative methods.
