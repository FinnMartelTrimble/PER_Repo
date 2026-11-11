---
title: "NavigationOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/NavigationOptions.html"
fetched_at: "2026-11-03T23:56:04.847Z"
---

Package [com.trimblemaps.navigation.base.options](./package-summary.md)

## Class NavigationOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class NavigationOptions

    ```

    This value will be used to offset the time at which the current location was calculated in such a way as to project the location forward along the current trajectory so as to appear more in sync with the users ground-truth location

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[NavigationOptions.Builder](./NavigationOptions.Builder.md)` | Build a new [NavigationOptions](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/com/trimblemaps/navigation/base/options/NavigationOptions.html) |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[DEFAULT_NAVIGATOR_PREDICTION_MILLIS](./NavigationOptions.md#DEFAULT_NAVIGATOR_PREDICTION_MILLIS)` |  |
        | `public final static [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[DEFAULT_OFF_ROUTE_THRESHOLD](./NavigationOptions.md#DEFAULT_OFF_ROUTE_THRESHOLD)` |  |
        | `public final static [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[DEFAULT_ARRIVAL_THRESHOLD](./NavigationOptions.md#DEFAULT_ARRIVAL_THRESHOLD)` |  |
        | `public final static [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[DEFAULT_LOOKAHEAD_THRESHOLD](./NavigationOptions.md#DEFAULT_LOOKAHEAD_THRESHOLD)` |  |
        | `public final static [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[DEFAULT_MAX_LOOKAHEAD_DISTANCE](./NavigationOptions.md#DEFAULT_MAX_LOOKAHEAD_DISTANCE)` |  |
        | `public final static [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[DEFAULT_MAX_BEARING_DELTA](./NavigationOptions.md#DEFAULT_MAX_BEARING_DELTA)` |  |
        | `private final [Context](https://developer.android.com/reference/kotlin/android/content/Context.html)` | `[applicationContext](./NavigationOptions.md#applicationContext)` |  |
        | `private final LocationEngine` | `[locationEngine](./NavigationOptions.md#locationEngine)` |  |
        | `private final LocationEngineRequest` | `[locationEngineRequest](./NavigationOptions.md#locationEngineRequest)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[timeFormatType](./NavigationOptions.md#timeFormatType)` |  |
        | `private final [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[navigatorPredictionMillis](./NavigationOptions.md#navigatorPredictionMillis)` |  |
        | `private final [DistanceFormatter](../formatter/DistanceFormatter.md)` | `[distanceFormatter](./NavigationOptions.md#distanceFormatter)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isFromNavigationUi](./NavigationOptions.md#isFromNavigationUi\(\))` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isDebugLoggingEnabled](./NavigationOptions.md#isDebugLoggingEnabled\(\))` |  |
        | `private final [DeviceProfile](./DeviceProfile.md)` | `[deviceProfile](./NavigationOptions.md#deviceProfile)` |  |
        | `private final [EHorizonOptions](./EHorizonOptions.md)` | `[eHorizonOptions](./NavigationOptions.md#eHorizonOptions)` |  |
        | `private final [RouteRefreshOptions](./RouteRefreshOptions.md)` | `[routeRefreshOptions](./NavigationOptions.md#routeRefreshOptions)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[offRouteThreshold](./NavigationOptions.md#offRouteThreshold)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[arrivalThreshold](./NavigationOptions.md#arrivalThreshold)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[lookaheadThreshold](./NavigationOptions.md#lookaheadThreshold)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[maxLookaheadDistance](./NavigationOptions.md#maxLookaheadDistance)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[maxBearingDelta](./NavigationOptions.md#maxBearingDelta)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[downloadOnboardMapData](./NavigationOptions.md#downloadOnboardMapData)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[downloadOnboardMapDataOnCellular](./NavigationOptions.md#downloadOnboardMapDataOnCellular)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[wifiBlacklist](./NavigationOptions.md#wifiBlacklist)` |  |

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
        | `final [Context](https://developer.android.com/reference/kotlin/android/content/Context.html)` | `[getApplicationContext](./NavigationOptions.md#getApplicationContext\(\))()` |  |
        | `final LocationEngine` | `[getLocationEngine](./NavigationOptions.md#getLocationEngine\(\))()` |  |
        | `final LocationEngineRequest` | `[getLocationEngineRequest](./NavigationOptions.md#getLocationEngineRequest\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getTimeFormatType](./NavigationOptions.md#getTimeFormatType\(\))()` |  |
        | `final [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[getNavigatorPredictionMillis](./NavigationOptions.md#getNavigatorPredictionMillis\(\))()` |  |
        | `final [DistanceFormatter](../formatter/DistanceFormatter.md)` | `[getDistanceFormatter](./NavigationOptions.md#getDistanceFormatter\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isFromNavigationUi](./NavigationOptions.md#isFromNavigationUi\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isDebugLoggingEnabled](./NavigationOptions.md#isDebugLoggingEnabled\(\))()` |  |
        | `final [DeviceProfile](./DeviceProfile.md)` | `[getDeviceProfile](./NavigationOptions.md#getDeviceProfile\(\))()` |  |
        | `final [EHorizonOptions](./EHorizonOptions.md)` | `[getEHorizonOptions](./NavigationOptions.md#getEHorizonOptions\(\))()` |  |
        | `final [RouteRefreshOptions](./RouteRefreshOptions.md)` | `[getRouteRefreshOptions](./NavigationOptions.md#getRouteRefreshOptions\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getOffRouteThreshold](./NavigationOptions.md#getOffRouteThreshold\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getArrivalThreshold](./NavigationOptions.md#getArrivalThreshold\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getLookaheadThreshold](./NavigationOptions.md#getLookaheadThreshold\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getMaxLookaheadDistance](./NavigationOptions.md#getMaxLookaheadDistance\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getMaxBearingDelta](./NavigationOptions.md#getMaxBearingDelta\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getDownloadOnboardMapData](./NavigationOptions.md#getDownloadOnboardMapData\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getDownloadOnboardMapDataOnCellular](./NavigationOptions.md#getDownloadOnboardMapDataOnCellular\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getWifiBlacklist](./NavigationOptions.md#getWifiBlacklist\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getAvailableStorageMB](./NavigationOptions.md#getAvailableStorageMB\(\))()` | Returns the amount of free space in the internal storage for the application |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[toBuilder](./NavigationOptions.md#toBuilder\(\))()` | Get a builder to customize a subset of current options. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./NavigationOptions.md#toString\(\))()` | Returns a string representation of the object. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./NavigationOptions.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./NavigationOptions.md#hashCode\(\))()` | Regenerate whenever a change is made |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getApplicationContext

            ```
             final Context getApplicationContext()
            ```

        -   #### getLocationEngine

            ```
             final LocationEngine getLocationEngine()
            ```

        -   #### getLocationEngineRequest

            ```
             final LocationEngineRequest getLocationEngineRequest()
            ```

        -   #### getTimeFormatType

            ```
             final Integer getTimeFormatType()
            ```

        -   #### getNavigatorPredictionMillis

            ```
             final Long getNavigatorPredictionMillis()
            ```

        -   #### getDistanceFormatter

            ```
             final DistanceFormatter getDistanceFormatter()
            ```

        -   #### isFromNavigationUi

            ```
             final Boolean isFromNavigationUi()
            ```

        -   #### isDebugLoggingEnabled

            ```
             final Boolean isDebugLoggingEnabled()
            ```

        -   #### getDeviceProfile

            ```
             final DeviceProfile getDeviceProfile()
            ```

        -   #### getEHorizonOptions

            ```
             final EHorizonOptions getEHorizonOptions()
            ```

        -   #### getRouteRefreshOptions

            ```
             final RouteRefreshOptions getRouteRefreshOptions()
            ```

        -   #### getOffRouteThreshold

            ```
             final Double getOffRouteThreshold()
            ```

        -   #### getArrivalThreshold

            ```
             final Double getArrivalThreshold()
            ```

        -   #### getLookaheadThreshold

            ```
             final Double getLookaheadThreshold()
            ```

        -   #### getMaxLookaheadDistance

            ```
             final Double getMaxLookaheadDistance()
            ```

        -   #### getMaxBearingDelta

            ```
             final Double getMaxBearingDelta()
            ```

        -   #### getDownloadOnboardMapData

            ```
             final Boolean getDownloadOnboardMapData()
            ```

        -   #### getDownloadOnboardMapDataOnCellular

            ```
             final Boolean getDownloadOnboardMapDataOnCellular()
            ```

        -   #### getWifiBlacklist

            ```
             final String getWifiBlacklist()
            ```

        -   #### getAvailableStorageMB

            ```
             final Double getAvailableStorageMB()
            ```

            Returns the amount of free space in the internal storage for the application

        -   #### toBuilder

            ```
             final NavigationOptions.Builder toBuilder()
            ```

            Get a builder to customize a subset of current options.

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made
