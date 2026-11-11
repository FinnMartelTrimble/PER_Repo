---
title: "Reverse Geocoding"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/react-native-maps/reverse-geocoding/"
platform: "react-native"
content_type: "examples"
fetched_at: "2026-11-03T23:34:32.988Z"
---
# Reverse Geocoding

Retrieve the nearest address for given longitude and latitude coordinates.

![Reverse Geocoding](https://developer.trimblemaps.com/mobile-maps-sdk/img/mobile-maps-reverse-geocoding.png)

### Sample code

```tsx
import { reverseGeocode } from "@trimblemaps/services-react-native";

const LAT = 40.3573;
const LON = -74.6672;

const response = await reverseGeocode(LAT, LON, { maxResults: 1 });
const location = response.locations?.[0];
```

On iOS, you can fall back to coordinate-string forward geocoding if reverse geocode returns empty results. See [Geocoding](../../guides/geocoding/index.md).
