---
title: "Routing plugin"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/android-sdk/routing-plugin/"
platform: "android"
content_type: "guides"
fetched_at: "2026-11-03T23:32:42.704Z"
---
# Routing plugin

The routing plugin allows you to generate safe and legal routes for commercial vehicles and display those routes on the map. ([See example](../../examples/simple-routing/index.md).) To use the plugin, add the dependencies in module-level `build.gradle` file in the following format:

```java
implementation("com.trimblemaps.mapsdk:maps-android-plugin-route:2.2.2")
```

When initializing the `RoutePlugin`, you can customize the stop icons and the text color used to draw routes. The code below depicts how you can do this:

| Setting | Description |
| --- | --- |
| `mapView` | The MapView to apply the route plugin to. |
| `trimbleMapsMap` | The TrimbleMapsMap to apply route plugin with. |
| `belowLayer` | The layer id where you’d like the route to display below. |
| `stopStartIconDrawable` | Custom Drawable to use for the first stop (origin). |
| `stopEndIconDrawable` | Custom Drawable to use for the last stop (destination). |
| `stopIconDrawable` | Custom Drawable to use for the intermediate stops. |
| `stopIconTextColor` | Custom color to use for the stop numbers on the intermediate stop icons. |

**Java**

```java
 import com.trimblemaps.mapsdk.plugins.route.RoutePlugin;

routePlugin = new RoutePlugin(mapView , trimbleMapsMap , belowLayer ,
	stopStartIconDrawable,
	stopEndIconDrawable,
	bitmapDrawableFromVectorResource(R.drawable.ic_stop_blue),
	Color.parseColor("#FFFFFF"))
```

**Kotlin**

```Kotlin
import com.trimblemaps.mapsdk.plugins.route.RoutePlugin

routePlugin = RoutePlugin(mapView , trimbleMapsMap , belowLayer ,
	stopStartIconDrawable,
	stopEndIconDrawable,
	bitmapDrawableFromVectorResource(R.drawable.ic_stop_blue),
	Color.parseColor("#FFFFFF"))
```

Once we have a valid route, we can pass that route into the RoutePlugin and it will draw the route on the map.

**Java**

```java
routePlugin.addRoute(Route)
```

**Kotlin**

```Kotlin
routePlugin.addRoute(route)
```

If you want to clear the route via the RoutePlugin, you just use `clearRoutes()`

**Java**

```java
routePlugin.clearRoutes()
```

**Kotlin**

```Kotlin
routePlugin.clearRoutes()
```

You can also frame the route passed with the `frameRoutes()` method. You have the option to set custom padding to the frame if you wish to zoom out or zoom in to the route drawn.

**Java**

```java
routePlugin.frameRoutes(PaddingLeft, PaddingTop, PaddingRight, PaddingBottom)
```

**Kotlin**

```Kotlin
routePlugin.frameRoutes(paddingLeft, paddingTop, paddingRight, paddingBottom)
```

### How to generate a route

In order to use the route plugin, you must first create a route to pass in. To generate a route, you need to define and initiate the `RouteOptions`. If there are only two stops in a trip, then the `coordinates` origin and destination should be defined and the intermediate stops can be null. If a trip has more than one stop, then you need to define the origin and destination, and put all the other stops in `listOfMiddlePoints`.

**Java**

```java
RouteOptions.Builder builder = RouteOptions.builder();
builder.applyDefaultParams()
    .coordinates(originPoint, listOfMiddlePoints, destinationPoint)
    .language(Settings.language.get(MainApplication.sharedPreferences()))
    .voiceUnits(Settings.distanceUnits.get(MainApplication.sharedPreferences()))
    .routeProfile(profile)
    .build();
```

**Kotlin**

```Kotlin
val builder = RouteOptions.builder()
builder.applyDefaultParams()
    .coordinates(originPoint, listOfMiddlePoints, destinationPoint)
    .language(Settings.language.get(MainApplication.sharedPreferences()))
.voiceUnits(Settings.distanceUnits.get(MainApplication.sharedPreferences()))
    .routeProfile(profile)
val routeOptions = builder.build()
```

Now we can pass the `routeOptions` to a `Route` object.

**Java**

```java
Route.Builder builder = Route.builder();
builder.routeOptions(routeOptions)
	...
	...
    .build();
```

**Kotlin**

```Kotlin
val builder = Route.builder()
builder.routeOptions(routeOptions)
	...
	...
val route = builder.build()
```

And the `route` can be added to the `routePlugin`:

**Java**

```java
routePlugin.addRoute(route)
```

**Kotlin**

```Kotlin
routePlugin.addRoute(route)
```
