---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/NavigationOptions.Builder.html"
fetched_at: "2026-11-03T23:55:45.456Z"
---

Package [com.trimblemaps.navigation.base.options](./package-summary.md)

## Class NavigationOptions.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class NavigationOptions.Builder

    ```

    Build a new [NavigationOptions](./NavigationOptions.md)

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
        | `[NavigationOptions.Builder](#NavigationOptions.Builder\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) applicationContext)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[locationEngine](./NavigationOptions.Builder.md#locationEngine\(com.trimblemaps.android.core.location.LocationEngine\))(LocationEngine locationEngine)` | Override the mechanism responsible for providing location approximations to navigation |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[locationEngineRequest](./NavigationOptions.Builder.md#locationEngineRequest\(com.trimblemaps.android.core.location.LocationEngineRequest\))(LocationEngineRequest locationEngineRequest)` | Override the rate to request locations from the location engine. |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[deviceProfile](./NavigationOptions.Builder.md#deviceProfile\(com.trimblemaps.navigation.base.options.DeviceProfile\))([DeviceProfile](./DeviceProfile.md) deviceProfile)` | Defines the type of device creating localization data |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[timeFormatType](./NavigationOptions.Builder.md#timeFormatType\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) type)` | Defines time format for calculation remaining trip time |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[navigatorPredictionMillis](./NavigationOptions.Builder.md#navigatorPredictionMillis\(java.lang.Long\))([Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) predictionMillis)` | Defines approximate navigator prediction in milliseconds |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[distanceFormatter](./NavigationOptions.Builder.md#distanceFormatter\(com.trimblemaps.navigation.base.formatter.DistanceFormatter\))([DistanceFormatter](../formatter/DistanceFormatter.md) distanceFormatter)` | Defines format distances showing in notification during navigation |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[isFromNavigationUi](./NavigationOptions.Builder.md#isFromNavigationUi\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) flag)` | Defines if the builder instance is created from the Navigation UI |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[isDebugLoggingEnabled](./NavigationOptions.Builder.md#isDebugLoggingEnabled\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) flag)` | Defines if debug logging is enabled |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[eHorizonOptions](./NavigationOptions.Builder.md#eHorizonOptions\(com.trimblemaps.navigation.base.options.EHorizonOptions\))([EHorizonOptions](./EHorizonOptions.md) eHorizonOptions)` | Defines configuration for the Electronic Horizon |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[routeRefreshOptions](./NavigationOptions.Builder.md#routeRefreshOptions\(com.trimblemaps.navigation.base.options.RouteRefreshOptions\))([RouteRefreshOptions](./RouteRefreshOptions.md) value)` |  |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[offRouteThreshold](./NavigationOptions.Builder.md#offRouteThreshold\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) value)` |  |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[arrivalThreshold](./NavigationOptions.Builder.md#arrivalThreshold\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) value)` |  |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[lookaheadThreshold](./NavigationOptions.Builder.md#lookaheadThreshold\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) value)` |  |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[maxLookaheadDistance](./NavigationOptions.Builder.md#maxLookaheadDistance\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) value)` |  |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[maxBearingDelta](./NavigationOptions.Builder.md#maxBearingDelta\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) value)` |  |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[downloadOnboardMapData](./NavigationOptions.Builder.md#downloadOnboardMapData\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) value)` |  |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[downloadOnboardMapDataOnCellular](./NavigationOptions.Builder.md#downloadOnboardMapDataOnCellular\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) value)` |  |
        | `final [NavigationOptions.Builder](./NavigationOptions.Builder.md)` | `[wifiBlacklist](./NavigationOptions.Builder.md#wifiBlacklist\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) value)` |  |
        | `final [NavigationOptions](./NavigationOptions.md)` | `[build](./NavigationOptions.Builder.md#build\(\))()` | Build a new instance of [NavigationOptions](./NavigationOptions.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationOptions.Builder

            ```
            NavigationOptions.Builder(Context applicationContext)
            ```

    -   ### Method Detail

        -   #### locationEngine

            ```
             final NavigationOptions.Builder locationEngine(LocationEngine locationEngine)
            ```

            Override the mechanism responsible for providing location approximations to navigation

        -   #### locationEngineRequest

            ```
             final NavigationOptions.Builder locationEngineRequest(LocationEngineRequest locationEngineRequest)
            ```

            Override the rate to request locations from the location engine.

        -   #### deviceProfile

            ```
             final NavigationOptions.Builder deviceProfile(DeviceProfile deviceProfile)
            ```

            Defines the type of device creating localization data

        -   #### timeFormatType

            ```
             final NavigationOptions.Builder timeFormatType(Integer type)
            ```

            Defines time format for calculation remaining trip time

        -   #### navigatorPredictionMillis

            ```
             final NavigationOptions.Builder navigatorPredictionMillis(Long predictionMillis)
            ```

            Defines approximate navigator prediction in milliseconds

        -   #### distanceFormatter

            ```
             final NavigationOptions.Builder distanceFormatter(DistanceFormatter distanceFormatter)
            ```

            Defines format distances showing in notification during navigation

        -   #### isFromNavigationUi

            ```
             final NavigationOptions.Builder isFromNavigationUi(Boolean flag)
            ```

            Defines if the builder instance is created from the Navigation UI

        -   #### isDebugLoggingEnabled

            ```
             final NavigationOptions.Builder isDebugLoggingEnabled(Boolean flag)
            ```

            Defines if debug logging is enabled

        -   #### eHorizonOptions

            ```
             final NavigationOptions.Builder eHorizonOptions(EHorizonOptions eHorizonOptions)
            ```

            Defines configuration for the Electronic Horizon

        -   #### routeRefreshOptions

            ```
             final NavigationOptions.Builder routeRefreshOptions(RouteRefreshOptions value)
            ```

        -   #### offRouteThreshold

            ```
             final NavigationOptions.Builder offRouteThreshold(Double value)
            ```

        -   #### arrivalThreshold

            ```
             final NavigationOptions.Builder arrivalThreshold(Double value)
            ```

        -   #### lookaheadThreshold

            ```
             final NavigationOptions.Builder lookaheadThreshold(Double value)
            ```

        -   #### maxLookaheadDistance

            ```
             final NavigationOptions.Builder maxLookaheadDistance(Double value)
            ```

        -   #### maxBearingDelta

            ```
             final NavigationOptions.Builder maxBearingDelta(Double value)
            ```

        -   #### downloadOnboardMapData

            ```
             final NavigationOptions.Builder downloadOnboardMapData(Boolean value)
            ```

        -   #### downloadOnboardMapDataOnCellular

            ```
             final NavigationOptions.Builder downloadOnboardMapDataOnCellular(Boolean value)
            ```

        -   #### wifiBlacklist

            ```
             final NavigationOptions.Builder wifiBlacklist(String value)
            ```

        -   #### build

            ```
             final NavigationOptions build()
            ```

            Build a new instance of [NavigationOptions](./NavigationOptions.md)
