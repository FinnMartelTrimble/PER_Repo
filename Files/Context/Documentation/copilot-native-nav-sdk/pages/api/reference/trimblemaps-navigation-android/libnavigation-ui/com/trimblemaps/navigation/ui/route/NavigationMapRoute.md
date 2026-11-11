---
title: "NavigationMapRoute 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/NavigationMapRoute.html"
fetched_at: "2026-11-03T23:57:58.589Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Class NavigationMapRoute

-   **All Implemented Interfaces:**

    `androidx.lifecycle.LifecycleObserver`

    * * *

    ```
    @UiThread()
    public class NavigationMapRoute
     implements LifecycleObserver

    ```

    Provide a route using [addRoutes](./NavigationMapRoute.md#addRoutes\(java.util.List,com.trimblemaps.navigation.core.TrimbleMapsTrip,int\)) and a route will be drawn using runtime styling. The route will automatically be placed below all labels independent of specific style. If the map styles changed when a routes drawn on the map, the route will automatically be redrawn onto the new map style.

    You are given the option when first constructing an instance of this class to pass in a style resource. This allows for custom colorizing and line scaling of the route. Inside your applications `style.xml` file, you extend `<style name="NavigationMapRoute">` and change some or all the options currently offered. If no style files provided in the constructor, the default style will be used.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public class` | `[NavigationMapRoute.Builder](./NavigationMapRoute.Builder.md)` | The Builder of [NavigationMapRoute](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/com/trimblemaps/navigation/ui/route/NavigationMapRoute.html). |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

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
        | `void` | `[addRoute](./NavigationMapRoute.md#addRoute\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(DirectionsRoute directionsRoute)` | Allows adding a single primary route for the user to traverse along. |
        | `void` | `[addRoutes](./NavigationMapRoute.md#addRoutes\(java.util.List,com.trimblemaps.navigation.core.TrimbleMapsTrip,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [List](https://developer.android.com/reference/kotlin/java/util/List.html)<out DirectionsRoute> directionsRoutes, TrimbleMapsTrip trimbleMapsTrip, int stopNumberOffset)` | Provide a list of DirectionsRoutes, the primary route will default to the first route in the directions route list. |
        | `void` | `[addIdentifiableRoute](./NavigationMapRoute.md#addIdentifiableRoute\(com.trimblemaps.navigation.ui.route.IdentifiableRoute\))([IdentifiableRoute](./IdentifiableRoute.md) directionsRoute)` |  |
        | `void` | `[addIdentifiableRoutes](./NavigationMapRoute.md#addIdentifiableRoutes\(java.util.List\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() @[Size](https://developer.android.com/reference/kotlin/androidx/annotation/Size.html)(min = 1) [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[IdentifiableRoute](./IdentifiableRoute.md)> directionsRoutes)` |  |
        | `void` | `[updateRouteVisibilityTo](./NavigationMapRoute.md#updateRouteVisibilityTo\(boolean\))(boolean isVisible)` | Hides all routes on the map drawn by this class. |
        | `void` | `[updateRouteArrowVisibilityTo](./NavigationMapRoute.md#updateRouteArrowVisibilityTo\(boolean\))(boolean isVisible)` | Hides the progress arrow on the map drawn by this class. |
        | `void` | `[showAlternativeRoutes](./NavigationMapRoute.md#showAlternativeRoutes\(boolean\))(boolean alternativesVisible)` | Toggle whether or not you'd like the map to display the alternative routes. |
        | `void` | `[addProgressChangeListener](./NavigationMapRoute.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() TrimbleMapsNavigation navigation)` | This method will allow this class to listen to route progress and adapt the route line whenever STARTED. |
        | `void` | `[removeProgressChangeListener](./NavigationMapRoute.md#removeProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() TrimbleMapsNavigation navigation)` | Should be called if [addProgressChangeListener](./NavigationMapRoute.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) was called to prevent leaking. |
        | `void` | `[onNewRouteProgress](./NavigationMapRoute.md#onNewRouteProgress\(com.trimblemaps.navigation.base.trip.model.RouteProgress\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() RouteProgress routeProgress)` | Can be used to manually update the route progress. |
        | `void` | `[setOnRouteSelectionChangeListener](./NavigationMapRoute.md#setOnRouteSelectionChangeListener\(com.trimblemaps.navigation.ui.route.OnRouteSelectionChangeListener\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [OnRouteSelectionChangeListener](./OnRouteSelectionChangeListener.md) onRouteSelectionChangeListener)` | Add a [OnRouteSelectionChangeListener](./OnRouteSelectionChangeListener.md) to know which route the user has currently selected as their primary route. |
        | `void` | `[setVanishRouteLineEnabled](./NavigationMapRoute.md#setVanishRouteLineEnabled\(boolean\))(boolean enabled)` | Determines whether or not the vanishing route line feature is enabled. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### addRoute

            ```
             void addRoute(DirectionsRoute directionsRoute)
            ```

            Allows adding a single primary route for the user to traverse along. No alternative routes will be drawn on top of the map. The route added will replace any previously added route(s).

            **Parameters:**

            `directionsRoute` - the directions route which you'd like to display on the map

        -   #### addRoutes

            ```
             void addRoutes(@NonNull() List<out DirectionsRoute> directionsRoutes, TrimbleMapsTrip trimbleMapsTrip, int stopNumberOffset)
            ```

            Provide a list of DirectionsRoutes, the primary route will default to the first route in the directions route list. All other routes in the list will be drawn on the map using the alternative route style. The routes passed to this method will replace any previously added routes. Passing an empty list will clear the routes.

            **Parameters:**

            `directionsRoutes` - a list of direction routes, first one being the primary and the rest of the routes are considered alternatives.

            `stopNumberOffset` - offset to add to the waypoint index when drawing the stop number icons

        -   #### addIdentifiableRoute

            ```
             void addIdentifiableRoute(IdentifiableRoute directionsRoute)
            ```

        -   #### addIdentifiableRoutes

            ```
             void addIdentifiableRoutes(@NonNull() @Size(min = 1) List<IdentifiableRoute> directionsRoutes)
            ```

        -   #### updateRouteVisibilityTo

            ```
             void updateRouteVisibilityTo(boolean isVisible)
            ```

            Hides all routes on the map drawn by this class.

            **Parameters:**

            `isVisible` - true to show routes, false to hide

        -   #### updateRouteArrowVisibilityTo

            ```
             void updateRouteArrowVisibilityTo(boolean isVisible)
            ```

            Hides the progress arrow on the map drawn by this class.

            **Parameters:**

            `isVisible` - true to show routes, false to hide

        -   #### showAlternativeRoutes

            ```
             void showAlternativeRoutes(boolean alternativesVisible)
            ```

            Toggle whether or not you'd like the map to display the alternative routes. This options great for when the user actually begins the navigation session and alternative routes aren't needed anymore.

            **Parameters:**

            `alternativesVisible` - true if you'd like alternative routes to be displayed on the map, else false

        -   #### addProgressChangeListener

            ```
             void addProgressChangeListener(@NonNull() TrimbleMapsNavigation navigation)
            ```

            This method will allow this class to listen to route progress and adapt the route line whenever STARTED. In order to use the vanishing route line feature be sure to enable the feature before calling this method.

            **Parameters:**

            `navigation` - to add the progress change listener

        -   #### removeProgressChangeListener

            ```
             void removeProgressChangeListener(@Nullable() TrimbleMapsNavigation navigation)
            ```

            Should be called if [addProgressChangeListener](./NavigationMapRoute.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) was called to prevent leaking.

            **Parameters:**

            `navigation` - to remove the progress change listener

        -   #### onNewRouteProgress

            ```
             void onNewRouteProgress(@NonNull() RouteProgress routeProgress)
            ```

            Can be used to manually update the route progress.

            [NavigationMapRoute](./NavigationMapRoute.md) automatically listens to onRouteProgressChanged when a progress observer is subscribed with [addProgressChangeListener](./NavigationMapRoute.md#addProgressChangeListener\(com.trimblemaps.navigation.core.TrimbleMapsNavigation\)) and invoking this method in that scenario will lead to competing updates.

            **Parameters:**

            `routeProgress` - current progress

        -   #### setOnRouteSelectionChangeListener

            ```
             void setOnRouteSelectionChangeListener(@Nullable() OnRouteSelectionChangeListener onRouteSelectionChangeListener)
            ```

            Add a [OnRouteSelectionChangeListener](./OnRouteSelectionChangeListener.md) to know which route the user has currently selected as their primary route.

            **Parameters:**

            `onRouteSelectionChangeListener` - a listener which lets you know when the user has changed the primary route and provides the current direction route which the user has selected

        -   #### setVanishRouteLineEnabled

            ```
             void setVanishRouteLineEnabled(boolean enabled)
            ```

            Determines whether or not the vanishing route line feature is enabled. This should be called prior to adding a ProgressChangeListener if this feature wasn't enabled via the builder.
