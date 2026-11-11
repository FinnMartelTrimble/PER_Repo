---
title: "NavigationTrimbleMapsMap 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/map/NavigationTrimbleMapsMap.html"
fetched_at: "2026-11-03T23:57:56.730Z"
---

Package [com.trimblemaps.navigation.ui.map](./package-summary.md)

## Class NavigationTrimbleMapsMap

-   **All Implemented Interfaces:**

    `androidx.lifecycle.LifecycleObserver`

    * * *

    ```
    @UiThread()
    public class NavigationTrimbleMapsMap
     implements LifecycleObserver

    ```

    Wrapper class for TrimbleMapsMap.

    This class initializes various map-related components and plugins that are useful for providing a navigation-driven map experience.

    These APIs include drawing a route line, camera animations, and more.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public class` | `[NavigationTrimbleMapsMap.Builder](./NavigationTrimbleMapsMap.Builder.md)` | Creates [NavigationTrimbleMapsMap](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/map/com/trimblemaps/navigation/ui/map/NavigationTrimbleMapsMap.html) object. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[TRIMBLEMAPS_NAVIGATION_FEEDBACK_MARKER_NAME](./NavigationTrimbleMapsMap.md#TRIMBLEMAPS_NAVIGATION_FEEDBACK_MARKER_NAME)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `void` | `[addDestinationMarker](./NavigationTrimbleMapsMap.md#addDestinationMarker\(com.trimblemaps.geojson.Point\))(Point position)` | Adds a marker icon on the map at the given position. |
        | `Symbol` | `[addCustomMarker](./NavigationTrimbleMapsMap.md#addCustomMarker\(com.trimblemaps.mapsdk.plugins.annotation.SymbolOptions\))(SymbolOptions options)` | Adds a custom marker to the map based on the options provided. |
        | `void` | `[clearMarkerWithId](./NavigationTrimbleMapsMap.md#clearMarkerWithId\(long\))(long markerId)` | Clears marker with the specified marker id. |
        | `void` | `[clearMarkersWithIconImageProperty](./NavigationTrimbleMapsMap.md#clearMarkersWithIconImageProperty\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) markerIconImageProperty)` | Clears all markers with the specified icon image. |
        | `void` | `[clearMarkers](./NavigationTrimbleMapsMap.md#clearMarkers\(\))()` | Clears all markers on the map that have been added by this class. |
        | `void` | `[updateLocation](./NavigationTrimbleMapsMap.md#updateLocation\(android.location.Location\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location)` | Updates the location icon on the map and way name data (if found) for the given [Location](https://developer.android.com/reference/kotlin/android/location/Location.html). |
        | `void` | `[updateLocation](./NavigationTrimbleMapsMap.md#updateLocation\(android.location.Location,java.lang.Long\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location, @[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) animationDuration)` | Updates the location icon on the map and way name data (if found) for the given [Location](https://developer.android.com/reference/kotlin/android/location/Location.html). |
        | `void` | `[updateLocation](./NavigationTrimbleMapsMap.md#updateLocation\(java.util.List\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Location](https://developer.android.com/reference/kotlin/android/location/Location.html)> locations)` | This method can be used to provide the list of locations where the last one is the target and the rest are intermediate points used as the animation path. |
        | `void` | `[updateLocation](./NavigationTrimbleMapsMap.md#updateLocation\(java.util.List,java.lang.Long\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Location](https://developer.android.com/reference/kotlin/android/location/Location.html)> locations, @[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) animationDuration)` | This method can be used to provide the list of locations where the last one is the target and the rest are intermediate points used as the animation path. |
        | `void` | `[updateLocation](./NavigationTrimbleMapsMap.md#updateLocation\(android.location.Location,java.util.List,java.lang.Long\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Location](https://developer.android.com/reference/kotlin/android/location/Location.html)> intermediateLocations, @[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) animationDuration)` | This method can be used to provide the target location and a list of intermediate points used as the animation path. |
        | `void` | `[updateMapFpsThrottle](./NavigationTrimbleMapsMap.md#updateMapFpsThrottle\(int\))(int maxFpsThreshold)` | The maximum preferred frames per second at which to render the map. |
        | `void` | `[updateMapFpsThrottleEnabled](./NavigationTrimbleMapsMap.md#updateMapFpsThrottleEnabled\(boolean\))(boolean isEnabled)` | Enabled by default, the navigation map will throttle frames per second when the application has limited resources, such as when the device is running on battery power. |
        | `void` | `[updateLocationFpsThrottleEnabled](./NavigationTrimbleMapsMap.md#updateLocationFpsThrottleEnabled\(boolean\))(boolean isEnabled)` | Enabled by default, the navigation map will throttle frames per second of the location icon based on the map zoom level. |
        | `void` | `[updateLocationLayerRenderMode](./NavigationTrimbleMapsMap.md#updateLocationLayerRenderMode\(int\))(int renderMode)` | Updates how the user location is shown on the map. |
        | `void` | `[addProgressChangeListener](./NavigationTrimbleMapsMap.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() TrimbleMapsNavigation navigation)` | Can be used to automatically drive the map camera, puck and route updates when STARTED. |
        | `void` | `[removeProgressChangeListener](./NavigationTrimbleMapsMap.md#removeProgressChangeListener\(\))()` | Removes the previously registered progress change listener. |
        | `void` | `[saveStateWith](./NavigationTrimbleMapsMap.md#saveStateWith\(android.os.Bundle\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) outState)` | Can be used to store the current state of the map in [onSaveInstanceState](https://developer.android.com/reference/kotlin/androidx/fragment/app/Fragment.html#onsaveinstancestate). |
        | `void` | `[restoreStateFrom](./NavigationTrimbleMapsMap.md#restoreStateFrom\(android.os.Bundle\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Bundle](https://developer.android.com/reference/kotlin/android/os/Bundle.html) inState)` | Can be used to restore a [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) after it has been initialized. |
        | `void` | `[drawRoute](./NavigationTrimbleMapsMap.md#drawRoute\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() DirectionsRoute route)` | Will draw the given DirectionsRoute on the map using the colors defined in your given style. |
        | `void` | `[clearRoute](./NavigationTrimbleMapsMap.md#clearRoute\(\))()` |  |
        | `void` | `[drawRoutes](./NavigationTrimbleMapsMap.md#drawRoutes\(java.util.List,com.trimblemaps.navigation.core.TrimbleMapsTrip,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [List](https://developer.android.com/reference/kotlin/java/util/List.html)<out DirectionsRoute> routes, TrimbleMapsTrip trimbleMapsTrip, int stopNumberOffset)` | Will draw the given list of DirectionsRoute on the map using the colors defined in your given style. |
        | `void` | `[drawIdentifiableRoute](./NavigationTrimbleMapsMap.md#drawIdentifiableRoute\(com.trimblemaps.navigation.ui.route.IdentifiableRoute\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [IdentifiableRoute](../route/IdentifiableRoute.md) route)` |  |
        | `void` | `[drawIdentifiableRoutes](./NavigationTrimbleMapsMap.md#drawIdentifiableRoutes\(java.util.List\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[IdentifiableRoute](../route/IdentifiableRoute.md)> routes)` |  |
        | `void` | `[onNewRouteProgress](./NavigationTrimbleMapsMap.md#onNewRouteProgress\(com.trimblemaps.navigation.base.trip.model.RouteProgress\))(RouteProgress routeProgress)` | Can be used to manually update the route progress. |
        | `void` | `[setOnRouteSelectionChangeListener](./NavigationTrimbleMapsMap.md#setOnRouteSelectionChangeListener\(com.trimblemaps.navigation.ui.route.OnRouteSelectionChangeListener\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [OnRouteSelectionChangeListener](../route/OnRouteSelectionChangeListener.md) listener)` | Set a [OnRouteSelectionChangeListener](../route/OnRouteSelectionChangeListener.md) to know which route the user has currently selected as their primary route. |
        | `void` | `[showAlternativeRoutes](./NavigationTrimbleMapsMap.md#showAlternativeRoutes\(boolean\))(boolean alternativesVisible)` | Toggle whether or not you'd like the map to display the alternative routes. |
        | `void` | `[hideRoute](./NavigationTrimbleMapsMap.md#hideRoute\(\))()` | Will hide the drawn route displayed on the map. |
        | `void` | `[showRoute](./NavigationTrimbleMapsMap.md#showRoute\(\))()` | Will show the drawn route displayed on the map. |
        | `[NavigationCamera](../camera/NavigationCamera.md)` | `[retrieveCamera](./NavigationTrimbleMapsMap.md#retrieveCamera\(\))()` | Provides the camera being used to animate the map camera positions along the route, driven by the progress change listener. |
        | `[NavigationMapRoute](../route/NavigationMapRoute.md)` | `[retrieveMapRoute](./NavigationTrimbleMapsMap.md#retrieveMapRoute\(\))()` | Provides the object being used to draw the route line. |
        | `void` | `[updateCameraTrackingMode](./NavigationTrimbleMapsMap.md#updateCameraTrackingMode\(int\))(int trackingMode)` | Updates the [NavigationCamera.TrackingMode](../camera/NavigationCamera.TrackingMode.md) that will be used when camera tracking is enabled. |
        | `void` | `[startCamera](./NavigationTrimbleMapsMap.md#startCamera\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() DirectionsRoute directionsRoute)` | Centers the map camera to the beginning of the provided DirectionsRoute. |
        | `void` | `[resumeCamera](./NavigationTrimbleMapsMap.md#resumeCamera\(android.location.Location\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location)` | Centers the map camera around the provided [Location](https://developer.android.com/reference/kotlin/android/location/Location.html). |
        | `void` | `[resetCameraPositionWith](./NavigationTrimbleMapsMap.md#resetCameraPositionWith\(int\))(int trackingCameraMode)` | Resets the map camera / padding to the last known camera position. |
        | `void` | `[resetPadding](./NavigationTrimbleMapsMap.md#resetPadding\(\))()` | This method resets the map padding to the default padding that is generated when navigation begins (location icon moved to lower half of the screen) or the custom padding that was last passed via [adjustLocationIconWith](./NavigationTrimbleMapsMap.md#adjustLocationIconWith\(kotlin.Array\)). |
        | `boolean` | `[showRouteGeometryOverview](./NavigationTrimbleMapsMap.md#showRouteGeometryOverview\(kotlin.Array\))([Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int> padding)` | Adjusts the map camera to DirectionsRoute being traveled along. |
        | `void` | `[updateWaynameQueryMap](./NavigationTrimbleMapsMap.md#updateWaynameQueryMap\(boolean\))(boolean isEnabled)` | Enables or disables the way name chip underneath the location icon. |
        | `void` | `[updateLocationVisibilityTo](./NavigationTrimbleMapsMap.md#updateLocationVisibilityTo\(boolean\))(boolean isVisible)` | Hide or show the location icon on the map. |
        | `TrimbleMapsMap` | `[retrieveMap](./NavigationTrimbleMapsMap.md#retrieveMap\(\))()` | Provides the TrimbleMapsMap originally given in the constructor. |
        | `void` | `[updateTrafficVisibility](./NavigationTrimbleMapsMap.md#updateTrafficVisibility\(boolean\))(boolean isVisible)` | Updates the visibility of traffic layers on the map (if any exist). |
        | `void` | `[updateTruckRestrictionsVisibility](./NavigationTrimbleMapsMap.md#updateTruckRestrictionsVisibility\(boolean\))(boolean isVisible)` | Updates the visibility of truck restrictions layers on the map (if any exist). |
        | `boolean` | `[isTrafficVisible](./NavigationTrimbleMapsMap.md#isTrafficVisible\(\))()` | Returns true if the map has traffic layers and they are visible and will return false otherwise. |
        | `boolean` | `[isTruckRestrictionsVisible](./NavigationTrimbleMapsMap.md#isTruckRestrictionsVisible\(\))()` | Returns true if the map has truck restrictions layers and they are visible and will return false otherwise. |
        | `void` | `[addOnCameraTrackingChangedListener](./NavigationTrimbleMapsMap.md#addOnCameraTrackingChangedListener\(com.trimblemaps.mapsdk.location.OnCameraTrackingChangedListener\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() OnCameraTrackingChangedListener listener)` | Add a OnCameraTrackingChangedListener to the LocationComponent that is wrapped within this class. |
        | `void` | `[removeOnCameraTrackingChangedListener](./NavigationTrimbleMapsMap.md#removeOnCameraTrackingChangedListener\(com.trimblemaps.mapsdk.location.OnCameraTrackingChangedListener\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() OnCameraTrackingChangedListener listener)` | Remove a OnCameraTrackingChangedListener from the LocationComponent that is wrapped within this class. |
        | `boolean` | `[addOnWayNameChangedListener](./NavigationTrimbleMapsMap.md#addOnWayNameChangedListener\(com.trimblemaps.navigation.ui.map.OnWayNameChangedListener\))([OnWayNameChangedListener](./OnWayNameChangedListener.md) listener)` | Add a [OnWayNameChangedListener](./OnWayNameChangedListener.md) for listening to updates to the way name shown on the map below the location icon. |
        | `boolean` | `[removeOnWayNameChangedListener](./NavigationTrimbleMapsMap.md#removeOnWayNameChangedListener\(com.trimblemaps.navigation.ui.map.OnWayNameChangedListener\))([OnWayNameChangedListener](./OnWayNameChangedListener.md) listener)` | Remove a [OnWayNameChangedListener](./OnWayNameChangedListener.md) for listening to updates to the way name shown on the map below the location icon. |
        | `void` | `[adjustLocationIconWith](./NavigationTrimbleMapsMap.md#adjustLocationIconWith\(kotlin.Array\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<int> customPadding)` | Use this method to position the location icon on the map. |
        | `void` | `[setCamera](./NavigationTrimbleMapsMap.md#setCamera\(com.trimblemaps.navigation.ui.camera.Camera\))([Camera](../camera/Camera.md) camera)` | Set [Camera](../camera/Camera.md) which allows you to perform operations like zoom, tilt etc. |
        | `void` | `[setArriving](./NavigationTrimbleMapsMap.md#setArriving\(boolean\))(boolean arriving)` |  |
        | `void` | `[setPuckDrawableSupplier](./NavigationTrimbleMapsMap.md#setPuckDrawableSupplier\(com.trimblemaps.navigation.ui.puck.PuckDrawableSupplier\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [PuckDrawableSupplier](../puck/PuckDrawableSupplier.md) supplier)` | Allows to pass in a custom implementation of [PuckDrawableSupplier](../puck/PuckDrawableSupplier.md) |
        | `void` | `[takeScreenshot](./NavigationTrimbleMapsMap.md#takeScreenshot\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.SnapshotReadyCallback\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() TrimbleMapsMap.SnapshotReadyCallback snapshotReadyCallback)` | Used to take the snapshot of the current state of the map. |
        | `void` | `[enableVanishingRouteLine](./NavigationTrimbleMapsMap.md#enableVanishingRouteLine\(\))()` | This will enable the feature to change the appearance of the route line behind the puck as it moves across the map. |
        | `void` | `[disableVanishingRouteLine](./NavigationTrimbleMapsMap.md#disableVanishingRouteLine\(\))()` | This will disable the feature to change the appearance of the route line behind the puck as it moves across the map. |
        | `void` | `[enableDrawingOnboardMapData](./NavigationTrimbleMapsMap.md#enableDrawingOnboardMapData\(\))()` |  |
        | `void` | `[disableDrawingOnboardMapData](./NavigationTrimbleMapsMap.md#disableDrawingOnboardMapData\(\))()` |  |
        | `void` | `[initializeStreetsSource](./NavigationTrimbleMapsMap.md#initializeStreetsSource\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() TrimbleMapsMap tmMap)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### addDestinationMarker

            ```
             void addDestinationMarker(Point position)
            ```

            Adds a marker icon on the map at the given position.

            The icon used for this method can be defined in your theme with the attribute navigationViewDestinationMarker.

            **Parameters:**

            `position` - the point at which the marker will be placed

        -   #### addCustomMarker

            ```
             Symbol addCustomMarker(SymbolOptions options)
            ```

            Adds a custom marker to the map based on the options provided.

            Please note, the map will manage all markers added. Calling [clearMarkers](./NavigationTrimbleMapsMap.md#clearMarkers\(\)) will clear all destination / custom markers that have been added to the map.

            **Parameters:**

            `options` - for the custom com.trimblemaps.mapsdk.plugins.annotation.Symbol

        -   #### clearMarkerWithId

            ```
             void clearMarkerWithId(long markerId)
            ```

            Clears marker with the specified marker id.

            Please note, this only clears the marker added by [addCustomMarker](./NavigationTrimbleMapsMap.md#addCustomMarker\(com.trimblemaps.mapsdk.plugins.annotation.SymbolOptions\))

            **Parameters:**

            `markerId` - of the com.trimblemaps.mapsdk.plugins.annotation.Symbol

        -   #### clearMarkersWithIconImageProperty

            ```
             void clearMarkersWithIconImageProperty(String markerIconImageProperty)
            ```

            Clears all markers with the specified icon image.

            Please note, this only clears the markers added by [addCustomMarker](./NavigationTrimbleMapsMap.md#addCustomMarker\(com.trimblemaps.mapsdk.plugins.annotation.SymbolOptions\))

            **Parameters:**

            `markerIconImageProperty` - of the com.trimblemaps.mapsdk.plugins.annotation.Symbol

        -   #### clearMarkers

            ```
             void clearMarkers()
            ```

            Clears all markers on the map that have been added by this class.

            This will not clear all markers from the map entirely. Does nothing if no markers have been added.

        -   #### updateLocation

            ```
             void updateLocation(@Nullable() Location location)
            ```

            Updates the location icon on the map and way name data (if found) for the given [Location](https://developer.android.com/reference/kotlin/android/location/Location.html).

            [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) automatically listens to onNewMapMatcherResult when a progress observer is subscribed with [addProgressChangeListener](./NavigationTrimbleMapsMap.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) and invoking this method in that scenario will lead to competing updates.

            **Parameters:**

            `location` - to update the icon and query the map

        -   #### updateLocation

            ```
             void updateLocation(@Nullable() Location location, @Nullable() Long animationDuration)
            ```

            Updates the location icon on the map and way name data (if found) for the given [Location](https://developer.android.com/reference/kotlin/android/location/Location.html).

            [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) automatically listens to onNewMapMatcherResult when a progress observer is subscribed with [addProgressChangeListener](./NavigationTrimbleMapsMap.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) and invoking this method in that scenario will lead to competing updates.

            **Parameters:**

            `location` - to update the icon and query the map

            `animationDuration` - specifies the duration of the transition animation.

        -   #### updateLocation

            ```
             void updateLocation(@NonNull() List<Location> locations)
            ```

            This method can be used to provide the list of locations where the last one is the target and the rest are intermediate points used as the animation path. The puck and the camera will be animated between each of the points linearly until reaching the target.

            [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) automatically listens to onNewMapMatcherResult when a progress observer is subscribed with [addProgressChangeListener](./NavigationTrimbleMapsMap.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) and invoking this method in that scenario will lead to competing updates.

            **Parameters:**

            `locations` - the path to update the location icon

        -   #### updateLocation

            ```
             void updateLocation(@NonNull() List<Location> locations, @Nullable() Long animationDuration)
            ```

            This method can be used to provide the list of locations where the last one is the target and the rest are intermediate points used as the animation path. The puck and the camera will be animated between each of the points linearly until reaching the target.

            [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) automatically listens to onNewMapMatcherResult when a progress observer is subscribed with [addProgressChangeListener](./NavigationTrimbleMapsMap.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) and invoking this method in that scenario will lead to competing updates.

            **Parameters:**

            `locations` - the path to update the location icon

            `animationDuration` - specifies the duration of the transition animation.

        -   #### updateLocation

            ```
             void updateLocation(@NonNull() Location location, @NonNull() List<Location> intermediateLocations, @Nullable() Long animationDuration)
            ```

            This method can be used to provide the target location and a list of intermediate points used as the animation path. The puck and the camera will be animated between each of the points linearly until reaching the target.

            [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) automatically listens to onNewMapMatcherResult when a progress observer is subscribed with [addProgressChangeListener](./NavigationTrimbleMapsMap.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) and invoking this method in that scenario will lead to competing updates.

            **Parameters:**

            `location` - the target position

            `intermediateLocations` - points that lead up to the target position for animation purposes

            `animationDuration` - specifies the duration of the transition animation.

        -   #### updateMapFpsThrottle

            ```
             void updateMapFpsThrottle(int maxFpsThreshold)
            ```

            The maximum preferred frames per second at which to render the map.

            This property only takes effect when the application has limited resources, such as when the device is running on battery power. By default, this is set to 20fps.

            Throttling will also only take effect when the camera is currently tracking the user location.

            **Parameters:**

            `maxFpsThreshold` - to be used to limit map frames per second

        -   #### updateMapFpsThrottleEnabled

            ```
             void updateMapFpsThrottleEnabled(boolean isEnabled)
            ```

            Enabled by default, the navigation map will throttle frames per second when the application has limited resources, such as when the device is running on battery power.

            Throttling will also only take effect when the camera is currently tracking the user location.

            **Parameters:**

            `isEnabled` - true to enable (default), false to render at device ability

        -   #### updateLocationFpsThrottleEnabled

            ```
             void updateLocationFpsThrottleEnabled(boolean isEnabled)
            ```

            Enabled by default, the navigation map will throttle frames per second of the location icon based on the map zoom level.

            **Parameters:**

            `isEnabled` - true to enable (default), false to render at device ability

        -   #### updateLocationLayerRenderMode

            ```
             void updateLocationLayerRenderMode(int renderMode)
            ```

            Updates how the user location is shown on the map.

            -   NORMAL: Shows user location, bearing ignored
            -   COMPASS: Shows user location with bearing considered from compass
            -   GPS: Shows user location with bearing considered from location

            **Parameters:**

            `renderMode` - GPS, NORMAL, or COMPASS

        -   #### addProgressChangeListener

            ```
             void addProgressChangeListener(@NonNull() TrimbleMapsNavigation navigation)
            ```

            Can be used to automatically drive the map camera, puck and route updates when STARTED.

            Use [removeProgressChangeListener](./NavigationTrimbleMapsMap.md#removeProgressChangeListener\(\)) when the session is finished to avoid leaks.

            **Parameters:**

            `navigation` - to add the progress listeners

        -   #### removeProgressChangeListener

            ```
             void removeProgressChangeListener()
            ```

            Removes the previously registered progress change listener.

        -   #### saveStateWith

            ```
             void saveStateWith(@NonNull() Bundle outState)
            ```

            Can be used to store the current state of the map in [onSaveInstanceState](https://developer.android.com/reference/kotlin/androidx/fragment/app/Fragment.html#onsaveinstancestate).

            **Parameters:**

            `outState` - to store state variables

        -   #### restoreStateFrom

            ```
             void restoreStateFrom(@NonNull() Bundle inState)
            ```

            Can be used to restore a [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) after it has been initialized.

            This cannot be called in [onViewStateRestored](https://developer.android.com/reference/kotlin/androidx/fragment/app/Fragment.html#onviewstaterestored) because we cannot guarantee the map is re-initialized at that point.

            **Parameters:**

            `inState` - to store state variables

        -   #### drawRoute

            ```
             void drawRoute(@NonNull() DirectionsRoute route)
            ```

            Will draw the given DirectionsRoute on the map using the colors defined in your given style.

            In most of the scenarios, this call can be wired to the onRoutesChanged to display the route that TrimbleMapsNavigation uses to compute the route progress.

            **Parameters:**

            `route` - to be drawn

        -   #### clearRoute

            ```
             void clearRoute()
            ```

        -   #### drawRoutes

            ```
             void drawRoutes(@NonNull() List<out DirectionsRoute> routes, TrimbleMapsTrip trimbleMapsTrip, int stopNumberOffset)
            ```

            Will draw the given list of DirectionsRoute on the map using the colors defined in your given style.

            The primary route will default to the first route in the directions route list. All other routes in the list will be drawn on the map using the alternative route style.

            In most of the scenarios, this call can be wired to the onRoutesChanged to display the route that TrimbleMapsNavigation uses to compute the route progress.

            **Parameters:**

            `routes` - to be drawn

        -   #### drawIdentifiableRoute

            ```
             void drawIdentifiableRoute(@NonNull() IdentifiableRoute route)
            ```

        -   #### drawIdentifiableRoutes

            ```
             void drawIdentifiableRoutes(@NonNull() List<IdentifiableRoute> routes)
            ```

        -   #### onNewRouteProgress

            ```
             void onNewRouteProgress(RouteProgress routeProgress)
            ```

            Can be used to manually update the route progress.

            [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) automatically listens to onRouteProgressChanged when a progress observer is subscribed with [addProgressChangeListener](./NavigationTrimbleMapsMap.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) and invoking this method in that scenario will lead to competing updates.

            **Parameters:**

            `routeProgress` - current progress

        -   #### setOnRouteSelectionChangeListener

            ```
             void setOnRouteSelectionChangeListener(@NonNull() OnRouteSelectionChangeListener listener)
            ```

            Set a [OnRouteSelectionChangeListener](../route/OnRouteSelectionChangeListener.md) to know which route the user has currently selected as their primary route.

            **Parameters:**

            `listener` - a listener which lets you know when the user has changed the primary route and provides the current direction route which the user has selected

        -   #### showAlternativeRoutes

            ```
             void showAlternativeRoutes(boolean alternativesVisible)
            ```

            Toggle whether or not you'd like the map to display the alternative routes. This option can be used for when the user actually begins the navigation session and alternative routes aren't needed anymore.

            **Parameters:**

            `alternativesVisible` - true if you'd like alternative routes to be displayed on the map, else false

        -   #### hideRoute

            ```
             void hideRoute()
            ```

            Will hide the drawn route displayed on the map. Does nothing if no route is drawn.

        -   #### showRoute

            ```
             void showRoute()
            ```

            Will show the drawn route displayed on the map.

        -   #### retrieveCamera

            ```
             NavigationCamera retrieveCamera()
            ```

            Provides the camera being used to animate the map camera positions along the route, driven by the progress change listener.

        -   #### retrieveMapRoute

            ```
             NavigationMapRoute retrieveMapRoute()
            ```

            Provides the object being used to draw the route line.

        -   #### updateCameraTrackingMode

            ```
             void updateCameraTrackingMode(int trackingMode)
            ```

            Updates the [NavigationCamera.TrackingMode](../camera/NavigationCamera.TrackingMode.md) that will be used when camera tracking is enabled.

            **Parameters:**

            `trackingMode` - the tracking mode

        -   #### startCamera

            ```
             void startCamera(@NonNull() DirectionsRoute directionsRoute)
            ```

            Centers the map camera to the beginning of the provided DirectionsRoute.

            **Parameters:**

            `directionsRoute` - to update the camera position

        -   #### resumeCamera

            ```
             void resumeCamera(@NonNull() Location location)
            ```

            Centers the map camera around the provided [Location](https://developer.android.com/reference/kotlin/android/location/Location.html).

            **Parameters:**

            `location` - to update the camera position

        -   #### resetCameraPositionWith

            ```
             void resetCameraPositionWith(int trackingCameraMode)
            ```

            Resets the map camera / padding to the last known camera position.

            You can also specify a tracking mode to reset with. For example if you would like to reset the camera and continue tracking, you would use [NAVIGATION\_TRACKING\_MODE\_GPS](../camera/NavigationCamera.md#NAVIGATION_TRACKING_MODE_GPS).

            **Parameters:**

            `trackingCameraMode` - the tracking mode

        -   #### resetPadding

            ```
             void resetPadding()
            ```

            This method resets the map padding to the default padding that is generated when navigation begins (location icon moved to lower half of the screen) or the custom padding that was last passed via [adjustLocationIconWith](./NavigationTrimbleMapsMap.md#adjustLocationIconWith\(kotlin.Array\)).

            The custom padding will be used if it exists, otherwise the default will be used.

        -   #### showRouteGeometryOverview

            ```
             boolean showRouteGeometryOverview(Array<int> padding)
            ```

            Adjusts the map camera to DirectionsRoute being traveled along.

            Also includes the given padding.

            **Parameters:**

            `padding` - for creating the overview camera position

        -   #### updateWaynameQueryMap

            ```
             void updateWaynameQueryMap(boolean isEnabled)
            ```

            Enables or disables the way name chip underneath the location icon.

            **Parameters:**

            `isEnabled` - true to enable, false to disable

        -   #### updateLocationVisibilityTo

            ```
             void updateLocationVisibilityTo(boolean isVisible)
            ```

            Hide or show the location icon on the map.

            **Parameters:**

            `isVisible` - true to show, false to hide

        -   #### retrieveMap

            ```
            @NonNull() TrimbleMapsMap retrieveMap()
            ```

            Provides the TrimbleMapsMap originally given in the constructor.

            This method gives access to all map-related APIs.

        -   #### updateTrafficVisibility

            ```
             void updateTrafficVisibility(boolean isVisible)
            ```

            Updates the visibility of traffic layers on the map (if any exist).

            **Parameters:**

            `isVisible` - true if traffic should be visible, false otherwise

        -   #### updateTruckRestrictionsVisibility

            ```
             void updateTruckRestrictionsVisibility(boolean isVisible)
            ```

            Updates the visibility of truck restrictions layers on the map (if any exist).

            **Parameters:**

            `isVisible` - true if restrictions should be visible, false otherwise

        -   #### isTrafficVisible

            ```
             boolean isTrafficVisible()
            ```

            Returns true if the map has traffic layers and they are visible and will return false otherwise.

        -   #### isTruckRestrictionsVisible

            ```
             boolean isTruckRestrictionsVisible()
            ```

            Returns true if the map has truck restrictions layers and they are visible and will return false otherwise.

        -   #### addOnCameraTrackingChangedListener

            ```
             void addOnCameraTrackingChangedListener(@NonNull() OnCameraTrackingChangedListener listener)
            ```

            Add a OnCameraTrackingChangedListener to the LocationComponent that is wrapped within this class.

            This listener will fire any time camera tracking is dismissed or the camera mode is updated.

            **Parameters:**

            `listener` - to be added

        -   #### removeOnCameraTrackingChangedListener

            ```
             void removeOnCameraTrackingChangedListener(@NonNull() OnCameraTrackingChangedListener listener)
            ```

            Remove a OnCameraTrackingChangedListener from the LocationComponent that is wrapped within this class.

            **Parameters:**

            `listener` - to be removed

        -   #### addOnWayNameChangedListener

            ```
             boolean addOnWayNameChangedListener(OnWayNameChangedListener listener)
            ```

            Add a [OnWayNameChangedListener](./OnWayNameChangedListener.md) for listening to updates to the way name shown on the map below the location icon.

            **Parameters:**

            `listener` - to be added

        -   #### removeOnWayNameChangedListener

            ```
             boolean removeOnWayNameChangedListener(OnWayNameChangedListener listener)
            ```

            Remove a [OnWayNameChangedListener](./OnWayNameChangedListener.md) for listening to updates to the way name shown on the map below the location icon.

            **Parameters:**

            `listener` - to be removed

        -   #### adjustLocationIconWith

            ```
             void adjustLocationIconWith(@NonNull() Array<int> customPadding)
            ```

            Use this method to position the location icon on the map.

            For example, to position the icon in the center of the map, you can pass {0, 0, 0, 0} which eliminates the default padding we provide when navigation begins.

            **Parameters:**

            `customPadding` - true if should be centered on the map, false to position above the bottom view

        -   #### setCamera

            ```
             void setCamera(Camera camera)
            ```

            Set [Camera](../camera/Camera.md) which allows you to perform operations like zoom, tilt etc.

            **Parameters:**

            `camera` - Camera

        -   #### setArriving

            ```
             void setArriving(boolean arriving)
            ```

        -   #### setPuckDrawableSupplier

            ```
             void setPuckDrawableSupplier(@NonNull() PuckDrawableSupplier supplier)
            ```

            Allows to pass in a custom implementation of [PuckDrawableSupplier](../puck/PuckDrawableSupplier.md)

            **Parameters:**

            `supplier` - PuckDrawableSupplier

        -   #### takeScreenshot

            ```
             void takeScreenshot(@NonNull() TrimbleMapsMap.SnapshotReadyCallback snapshotReadyCallback)
            ```

            Used to take the snapshot of the current state of the map.

        -   #### enableVanishingRouteLine

            ```
             void enableVanishingRouteLine()
            ```

            This will enable the feature to change the appearance of the route line behind the puck as it moves across the map.

        -   #### disableVanishingRouteLine

            ```
             void disableVanishingRouteLine()
            ```

            This will disable the feature to change the appearance of the route line behind the puck as it moves across the map.

        -   #### enableDrawingOnboardMapData

            ```
             void enableDrawingOnboardMapData()
            ```

        -   #### disableDrawingOnboardMapData

            ```
             void disableDrawingOnboardMapData()
            ```

        -   #### initializeStreetsSource

            ```
             void initializeStreetsSource(@NonNull() TrimbleMapsMap tmMap)
            ```
