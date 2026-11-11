---
title: "Interface CompassEngine"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/CompassEngine.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:25.199Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface CompassEngine

* * *

public interface CompassEngine

Interface defining the source of compass heading data that is consumed by the [`LocationComponent`](../LocationComponent/index.md) when in compass related [`RenderMode`](../modes/RenderMode/index.md) or [`CameraMode`](../modes/CameraMode/index.md)s.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[addCompassListener](./index.md#addCompassListener\(com.trimblemaps.mapsdk.location.CompassListener\))([CompassListener](../CompassListener/index.md) compassListener)` |
    Adds a [`CompassListener`](../CompassListener/index.md) that can be used to receive heading and state changes.

     |
    | `int` | `[getLastAccuracySensorStatus](./index.md#getLastAccuracySensorStatus\(\))()` |

    Provides the last know accuracy status from the sensor manager.

     |
    | `float` | `[getLastHeading](./index.md#getLastHeading\(\))()` |

    Returns the last heading value produced and pushed via a compass listener.

     |
    | `void` | `[removeCompassListener](./index.md#removeCompassListener\(com.trimblemaps.mapsdk.location.CompassListener\))([CompassListener](../CompassListener/index.md) compassListener)` |

    Removes a [`CompassListener`](../CompassListener/index.md) that can be used to receive heading and state changes.

     |

-   ## Method Details

    -   ### addCompassListener

        ```
        void addCompassListener(@NonNull CompassListener compassListener)
        ```

        Adds a [`CompassListener`](../CompassListener/index.md) that can be used to receive heading and state changes.

        -   **Parameters:** `compassListener` - to be added

    -   ### removeCompassListener

        ```
        void removeCompassListener(@NonNull CompassListener compassListener)
        ```

        Removes a [`CompassListener`](../CompassListener/index.md) that can be used to receive heading and state changes.

        -   **Parameters:** `compassListener` - to be removed

    -   ### getLastHeading

        ```
        float getLastHeading()
        ```

        Returns the last heading value produced and pushed via a compass listener.

        -   **Returns:** last heading value

    -   ### getLastAccuracySensorStatus

        ```
        int getLastAccuracySensorStatus()
        ```

        Provides the last know accuracy status from the sensor manager.

        An integer value which is identical to the `SensorManager` class constants:

        -   `SensorManager.SENSOR_STATUS_NO_CONTACT`
        -   `SensorManager.SENSOR_STATUS_UNRELIABLE`
        -   `SensorManager.SENSOR_STATUS_ACCURACY_LOW`
        -   `SensorManager.SENSOR_STATUS_ACCURACY_MEDIUM`
        -   `SensorManager.SENSOR_STATUS_ACCURACY_HIGH`

        -   **Returns:** last accuracy status
