---
title: "All-in-One UI"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/react-native-navigation-sdk/all-in-one"
fetched_at: "2026-11-03T23:38:10.711Z"
---

# All-in-One UI

`AllInOneView` embeds the native All-in-One experience: place search, trip planning, preview, and turn-by-turn navigation in one component. Use it when you want a full workflow without building separate search and preview screens.

Prerequisites: [Getting started](../getting-started/index.md) (install, license, permissions).

## Example

```tsx
import { useState } from "react";
import { AllInOneView } from "@trimblemaps/navigation-react-native";

export function AllInOneScreen() {
  const [status, setStatus] = useState("Search or add stops to plan a route");

  return (
    <>
      <AllInOneView
        style={{ flex: 1 }}
        shouldSimulateRoute
        enableVanishingRouteLine
        tripPreviewEnabled
        onNavigationRunning={() => setStatus("Navigation running")}
        onNavigationFinished={() => setStatus("Navigation finished")}
        onCancelNavigation={() => setStatus("Navigation cancelled")}
      />
    </>
  );
}
```

## Props and callbacks

| Prop / callback | Description |
| --- | --- |
| `tripPreviewEnabled` | Allow trip preview before guidance |
| `shouldSimulateRoute` | Simulate route progress (testing) |
| `enableVanishingRouteLine` | Vanishing route line during guidance |
| `onNavigationRunning` | Guidance started |
| `onNavigationFinished` | Session completed |
| `onCancelNavigation` | User cancelled navigation |

For custom layouts (your own search UI or preview only), use `TripPreviewView` and `NavigationView` separately. See [Trip preview](../trip-preview/index.md) and [Turn-by-turn navigation](../turn-by-turn-navigation/index.md).
