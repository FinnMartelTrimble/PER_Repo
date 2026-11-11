---
title: "Location Cycling"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/react-native-maps/location-cycling/"
platform: "react-native"
content_type: "examples"
fetched_at: "2026-11-03T23:34:30.296Z"
---
# Location Cycling

Cycle the camera between preset locations using `Camera` ref `flyTo` animations.

### Sample code

```tsx
import { useRef } from "react";
import { Camera, Map, TrimbleMaps } from "@trimblemaps/maps-react-native";

const LOCATIONS = [
  { name: "Princeton", center: [-74.6672, 40.3573] as [number, number] },
  { name: "Richmond", center: [-77.436, 37.5407] as [number, number] },
  { name: "Pittsburgh", center: [-79.9959, 40.4406] as [number, number] },
];

cameraRef.current?.flyTo({
  center: LOCATIONS[index].center,
  zoom: 12,
  duration: 600,
});
```

Tap a button to advance to the next location in the list.
