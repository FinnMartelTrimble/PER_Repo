---
title: "Basic map"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/react-native-maps/basic-map/"
platform: "react-native"
content_type: "examples"
fetched_at: "2026-11-03T23:34:19.009Z"
---
# Basic map

Add a map to your application. Right out of the box, the map displays geographic boundaries, street names, road data, and more.

![Basic Map](https://developer.trimblemaps.com/mobile-maps-sdk/img/mobile-maps-basic-map.png)

### Sample code

```tsx
import { Map, Camera, TrimbleMaps } from "@trimblemaps/maps-react-native";

export function BasicMap() {
  return (
    <Map mapStyle={TrimbleMaps.StyleURL.MobileDay} style={{ flex: 1 }}>
      <Camera initialViewState={{ center: [-74.006, 40.7128], zoom: 12 }} />
    </Map>
  );
}
```

Initialize the TrimbleMaps account before rendering the map. See [Getting started](../../guides/getting-started/index.md#authentication).
