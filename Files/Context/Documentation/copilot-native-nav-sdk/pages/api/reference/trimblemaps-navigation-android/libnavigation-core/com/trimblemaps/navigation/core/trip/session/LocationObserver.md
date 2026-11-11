---
title: "LocationObserver 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/session/LocationObserver.html"
fetched_at: "2026-11-03T23:54:29.342Z"
---

Package [com.trimblemaps.navigation.core.trip.session](./package-summary.md)

## Interface LocationObserver

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface LocationObserver

    ```

    An interface which enables listening to location updates

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onRawLocationChanged](./LocationObserver.md#onRawLocationChanged\(android.location.Location\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) rawLocation)` | Invoked as soon as a new [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) has been received. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onEnhancedLocationChanged](./LocationObserver.md#onEnhancedLocationChanged\(android.location.Location,java.util.List\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) enhancedLocation, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Location](https://developer.android.com/reference/kotlin/android/location/Location.html)> keyPoints)` | Provides the best possible location update, snapped to the route or map-matched to the road if possible. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onRawLocationChanged

            ```
             abstract Unit onRawLocationChanged(Location rawLocation)
            ```

            Invoked as soon as a new [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) has been received.

            **Parameters:**

            `rawLocation` - un-snapped update

        -   #### onEnhancedLocationChanged

            ```
             abstract Unit onEnhancedLocationChanged(Location enhancedLocation, List<Location> keyPoints)
            ```

            Provides the best possible location update, snapped to the route or map-matched to the road if possible.

            **Parameters:**

            `enhancedLocation` - the best possible location update

            `keyPoints` - a list (can be empty) of predicted location points leading up to the target update.
