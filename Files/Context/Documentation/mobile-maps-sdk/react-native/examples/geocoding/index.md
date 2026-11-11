---
title: "Geocoding"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/react-native-maps/geocoding/"
platform: "react-native"
content_type: "examples"
fetched_at: "2026-11-03T23:34:27.713Z"
---
# Geocoding

Geocode an address from a search query and zoom to that location on the map.

![Geocoding](https://developer.trimblemaps.com/mobile-maps-sdk/img/mobile-maps-geocoding.png)

### Sample code

```tsx
import { Camera, Map, TrimbleMaps } from "@trimblemaps/maps-react-native";
import { geocode } from "@trimblemaps/services-react-native";

const response = await geocode("1 Independence Way Princeton NJ 08540");
const location = response.locations?.[0];

if (location?.coords) {
  const { lat, lon } = location.coords;
  cameraRef.current?.flyTo({
    center: [lon, lat],
    zoom: 13,
    duration: 500,
  });
}
```

Requires `@trimblemaps/services-react-native` and an initialized account.
