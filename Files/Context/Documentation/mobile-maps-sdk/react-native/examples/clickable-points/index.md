---
title: "Clickable Points"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/react-native-maps/clickable-points/"
platform: "react-native"
content_type: "examples"
fetched_at: "2026-11-03T23:34:20.040Z"
---
# Clickable Points

Display the longitude and latitude of the point the user taps on the map.

![Clickable Points](https://developer.trimblemaps.com/mobile-maps-sdk/img/mobile-maps-clickable-points.png)

### Sample code

```tsx
import { useState } from "react";
import { Map, TrimbleMaps, type PressEvent } from "@trimblemaps/maps-react-native";

function ClickableMap() {
  const [press, setPress] = useState<PressEvent | null>(null);

  return (
    <Map
      mapStyle={TrimbleMaps.StyleURL.MobileDay}
      style={{ flex: 1 }}
      onPress={(event) => setPress(event.nativeEvent)}
    />
  );
}
```

Access coordinates with `press.lngLat[0]` (longitude) and `press.lngLat[1]` (latitude).
