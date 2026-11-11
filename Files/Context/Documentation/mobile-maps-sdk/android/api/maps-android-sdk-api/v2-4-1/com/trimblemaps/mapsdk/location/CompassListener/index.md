---
title: "Interface CompassListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/CompassListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:25.546Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Interface CompassListener

* * *

public interface CompassListener

Callbacks related to the compass

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onCompassAccuracyChange](./index.md#onCompassAccuracyChange\(int\))(int compassStatus)` |
    This gets invoked when the compass accuracy status changes from one value to another.

     |
    | `void` | `[onCompassChanged](./index.md#onCompassChanged\(float\))(float userHeading)` |

    Callback's invoked when a new compass update occurs.

     |

-   ## Method Details

    -   ### onCompassChanged

        ```
        void onCompassChanged(float userHeading)
        ```

        Callback's invoked when a new compass update occurs. You can listen into the compass updates using [`CompassEngine.addCompassListener(CompassListener)`](../CompassEngine/index.md#addCompassListener\(com.trimblemaps.mapsdk.location.CompassListener\)) and implementing these callbacks. Note that this interface is also used internally to update the UI chevron/arrow.

        -   **Parameters:** `userHeading` - the new compass heading

    -   ### onCompassAccuracyChange

        ```
        void onCompassAccuracyChange(int compassStatus)
        ```

        This gets invoked when the compass accuracy status changes from one value to another. It provides an integer value which is identical to the `SensorManager` class constants:

        -   `SensorManager.SENSOR_STATUS_NO_CONTACT`
        -   `SensorManager.SENSOR_STATUS_UNRELIABLE`
        -   `SensorManager.SENSOR_STATUS_ACCURACY_LOW`
        -   `SensorManager.SENSOR_STATUS_ACCURACY_MEDIUM`
        -   `SensorManager.SENSOR_STATUS_ACCURACY_HIGH`

        -   **Parameters:** `compassStatus` - the new accuracy of this sensor, one of `SensorManager.SENSOR_STATUS_*`
