---
title: "Simulate navigation"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/react-native-navigation-sdk/simulate-navigation"
fetched_at: "2026-11-03T23:38:13.768Z"
---

# Simulate navigation

Route simulation moves the user along the route, plays voice prompts, and triggers reroute logic as if the device were driving. Use it in development and QA, not in production end-user builds.

Concepts align with [Simulate navigation on Android](../../android-sdk/guides/simulate-navigation/index.md) and [iOS simulate navigation](../../ios-sdk/guides/simulate-navigation/index.md) for the native SDKs.

## Enable simulation

Set `shouldSimulateRoute` on the view and pass the same flag when you start navigation:

```tsx
<NavigationView
  ref={navigationRef}
  style={{ flex: 1 }}
  shouldSimulateRoute
  onNavigationReady={() => {
    navigationRef.current?.startNavigation(trip, {
      shouldSimulateRoute: true,
    });
  }}
/>
```

`TripPreviewView` and `AllInOneView` also accept `shouldSimulateRoute`.

## Headless sessions

```tsx
await session.startNavigation(trip, { shouldSimulateRoute: true });
```

## Production builds

Omit `shouldSimulateRoute` (or set it to `false`) so guidance uses live GPS. Ensure [location permissions](../permissions-and-location/index.md) are granted before starting real navigation.
