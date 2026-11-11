---
title: "The camera"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/ios-sdk/the-camera/"
platform: "ios"
content_type: "guides"
fetched_at: "2026-11-03T23:34:53.622Z"
---
# The camera

The camera is how the user views the map. It can be centered on a location, zoomed, tilted, rotated and moved. The camera can be set programmatically but also controlled through user interaction with gestures.

The camera is typically set using the `TMGLMapCamera` class which is made up of `center`, `altitude`, `pitch` and `heading` parameters.

| Attribute | Type | Description | Default Setting |
| --- | --- | --- | --- |
| center | CLLocationCoordinate2D | The map coordinate that will represent the center of the viewport. | nil |
| altitude | CLLocationDistance | The altitude (measured in meters) above the map at which the camera should be situated. | nil |
| pitch | CGFloat | The viewing angle of the camera, measured in degrees | 0 |
| heading | CLLocationDistance | The camera’s heading, measured in degrees clockwise from true north. | nil |

### Setting the TMGLMapCamera

The code below sets the camera’s target/center to be a coordinate in New York City. Once the `TMGLMapCamera` is defined, the map is updated with the new position.

```swift
// Center the map camera over New York City.
let centerCoordinate = CLLocationCoordinate2D(
latitude: 40.7128, longitude: -74.0060)

let camera = TMGLMapCamera(
                lookingAtCenter:centerCoordinate,
                                altitude: 500,
                                pitch: 15,
                                heading: 180)

self.mapView.camera = camera
```

### Animating the CameraPosition

In addition to setting the map’s camera position, you can also animate a “flight” for the new camera position information, gliding into it. An example of this is below:

```swift
mapView.setCamera(
                    camera,
                    withDuration: 5,
                    animationTimingFunction: CAMediaTimingFunction(name: CAMediaTimingFunctionName.easeInEaseOut))
```

### Framing the view to a set of locations

The camera functions on iOS can be used to adjust the map view to encompass a set of locations, such as coordinates, addresses, or places. These functions ensure that all specified points are visible within the map’s viewport.

You can use the `setVisibleCoordinateBounds()` method to generate the necessary camera position to fit the specified points within the view. This method takes a list of coordinates from the set of locations and adjusts the camera view accordingly, ensuring that all points are visible within the map’s viewport.

A full example of how to frame the view to the boundaries of a set of locations can be found [here](../../examples/framing-to-a-set-of-locations/index.md).
