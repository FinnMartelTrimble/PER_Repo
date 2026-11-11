---
title: "Simulate navigation"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/android-sdk/guides/simulate-navigation"
fetched_at: "2026-11-03T23:37:49.780Z"
---

# Simulate navigation

The CoPilot Native Nav SDK allows you to simulate a route, often for testing purposes. When simulation is turned on, the navigation will mimic positional information being passed into the navigation, moving the chevron along the route. Voice instructions will play, speed alerts will fire; effectively providing the same functionality a user would see.

The [Quick Navigation](../../tutorials/quick-navigation/index.md) tutorial demonstrates how to create a route and to navigate it. In that guide, you will see how the `NavigationViewOptions` object is created. This class has a method called `shouldSimulateRoute()`. When that method is given `true` as a parameter, the route will simulate. Below is an example using the Quick Navigation tutorial as a foundation:

**Java**

```java
@Override
public void onNavigationReady(boolean isRunning) {
  NavigationViewOptions navigationViewOptions = NavigationViewOptions.builder(this)
          .trip(TrimbleMapsTripProvider.retrieve())
          .shouldSimulateRoute(true)
          .navigationListener(this)
          .build();
  navigationView.startNavigation(navigationViewOptions);
}
```

**Kotlin**

```kotlin
override fun onNavigationReady(isRunning: Boolean) {
	val navigationViewOptions = NavigationViewOptions.builder(this)
		.trip(retrieve())
		.navigationListener(this)
		.shouldSimulateRoute(true)
		.build()

	navigationView!!.startNavigation(navigationViewOptions)
}
```
