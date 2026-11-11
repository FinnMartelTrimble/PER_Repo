---
title: "TrimbleMapsNativeNavigator"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigation/navigator/internal/TrimbleMapsNativeNavigator.html"
fetched_at: "2026-11-04T00:00:52.912Z"
---

Package [com.trimblemaps.navigation.navigator.internal](./package-summary.md)

## Interface TrimbleMapsNativeNavigator

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface TrimbleMapsNativeNavigator

    ```

    Provides API to work with native Navigator class. Exposed for internal usage only.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public class` | `[TrimbleMapsNativeNavigator.Companion](./TrimbleMapsNativeNavigator.Companion.md)` |  |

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
        | `abstract [TrimbleMapsNativeNavigator](./TrimbleMapsNativeNavigator.md)` | `[create](./TrimbleMapsNativeNavigator.md#create\(com.trimblemaps.navigation.base.options.DeviceProfile,com.trimblemaps.navigator.NavigatorConfig\))(DeviceProfile deviceProfile, [NavigatorConfig](../../../navigator/NavigatorConfig.md) navigatorConfig)` | Initialize the navigator with a device profile |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[resetRideSession](./TrimbleMapsNativeNavigator.md#resetRideSession\(\))()` | Reset the navigator state with the same configuration. |
        | `abstract [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[updateLocation](./TrimbleMapsNativeNavigator.md#updateLocation\(android.location.Location\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) rawLocation)` | Passes in the current raw location of the user. |
        | `abstract [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[updateSensorData](./TrimbleMapsNativeNavigator.md#updateSensorData\(com.trimblemaps.navigator.SensorData\))([SensorData](../../../navigator/SensorData.md) sensorData)` | Passes in the current sensor data of the user. |
        | `abstract [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[checkInDataGrid](./TrimbleMapsNativeNavigator.md#checkInDataGrid\(android.location.Location\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) rawLocation)` |  |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNetworkStatusChanged](./TrimbleMapsNativeNavigator.md#onNetworkStatusChanged\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) network)` |  |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[retryMapDownload](./TrimbleMapsNativeNavigator.md#retryMapDownload\(\))()` |  |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setRetryMapDownload](./TrimbleMapsNativeNavigator.md#setRetryMapDownload\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) retry)` |  |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setAvailableStorageMB](./TrimbleMapsNativeNavigator.md#setAvailableStorageMB\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) storageSpaceMB)` |  |
        | `abstract [TripStatus](./TripStatus.md)` | `[getStatus](./TrimbleMapsNativeNavigator.md#getStatus\(java.lang.Long\))([Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) navigatorPredictionMillis)` | Gets the status as an offset in time from the last fixed location. |
        | `abstract [RouteInitInfo](./RouteInitInfo.md)` | `[setRoute](./TrimbleMapsNativeNavigator.md#setRoute\(com.trimblemaps.api.directions.v1.models.DirectionsRoute,java.lang.Integer\))(DirectionsRoute route, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex)` | Sets the route path for the navigator to process. |
        | `abstract [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[updateAnnotations](./TrimbleMapsNativeNavigator.md#updateAnnotations\(java.lang.String,java.lang.Integer,java.lang.Integer,java.lang.Integer,kotlin.collections.ArrayList,com.trimblemaps.nativelib.NavigatorCallback\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) legAnnotationJson, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) routeIndex, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) geometryStartIndex, [ArrayList](https://developer.android.com/reference/kotlin/java/util/ArrayList.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)> fasterAlternates, NavigatorCallback cb)` | Updates annotations so that subsequent calls to getStatus will reflect the most current annotations for the route. |
        | `abstract [BannerInstruction](../../../navigator/BannerInstruction.md)` | `[getBannerInstruction](./TrimbleMapsNativeNavigator.md#getBannerInstruction\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) index)` | Gets the banner at a specific step index in the route. |
        | `abstract [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getRouteGeometryWithBuffer](./TrimbleMapsNativeNavigator.md#getRouteGeometryWithBuffer\(java.lang.Float,java.lang.Short\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) gridSize, [Short](https://developer.android.com/reference/kotlin/java/lang/Short.html) bufferDilation)` | Gets a polygon around the currently loaded route. |
        | `abstract [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[updateLegIndex](./TrimbleMapsNativeNavigator.md#updateLegIndex\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex)` | Follows a new leg of the already loaded directions. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cacheLastRoute](./TrimbleMapsNativeNavigator.md#cacheLastRoute\(\))()` | Caches tiles around the last set route |
        | `abstract [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[unpackTiles](./TrimbleMapsNativeNavigator.md#unpackTiles\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) tarPath, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) destinationPath)` | Passes in an input path to the tar file and output path. |
        | `abstract [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[removeTiles](./TrimbleMapsNativeNavigator.md#removeTiles\(java.lang.String,com.trimblemaps.geojson.Point,com.trimblemaps.geojson.Point\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) tilePath, Point southwest, Point northeast)` | Removes tiles wholly within the supplied bounding box. |
        | `abstract [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getHistory](./TrimbleMapsNativeNavigator.md#getHistory\(\))()` | Gets the history of state-changing calls to the navigator. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[toggleHistory](./TrimbleMapsNativeNavigator.md#toggleHistory\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isEnabled)` | Toggles the recording of history on or off. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[addHistoryEvent](./TrimbleMapsNativeNavigator.md#addHistoryEvent\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) eventType, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) eventJsonProperties)` | Adds a custom event to the navigator's history. |
        | `abstract [VoiceInstruction](../../../navigator/VoiceInstruction.md)` | `[getVoiceInstruction](./TrimbleMapsNativeNavigator.md#getVoiceInstruction\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) index)` | Gets the voice instruction at a specific step index in the route. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setElectronicHorizonObserver](./TrimbleMapsNativeNavigator.md#setElectronicHorizonObserver\(com.trimblemaps.navigator.ElectronicHorizonObserver\))([ElectronicHorizonObserver](../../../navigator/ElectronicHorizonObserver.md) eHorizonObserver)` | Sets the Electronic Horizon observer |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### create

            ```
             abstract TrimbleMapsNativeNavigator create(DeviceProfile deviceProfile, NavigatorConfig navigatorConfig)
            ```

            Initialize the navigator with a device profile

        -   #### resetRideSession

            ```
             abstract Unit resetRideSession()
            ```

            Reset the navigator state with the same configuration. The location becomes unknown, but the [NavigatorConfig](../../../navigator/NavigatorConfig.md) stays the same. This can be used to transport the navigator to a new location.

        -   #### updateLocation

            ```
             abstract Boolean updateLocation(Location rawLocation)
            ```

            Passes in the current raw location of the user.

            **Parameters:**

            `rawLocation` - The current raw [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) of user.

        -   #### updateSensorData

            ```
             abstract Boolean updateSensorData(SensorData sensorData)
            ```

            Passes in the current sensor data of the user.

            **Parameters:**

            `sensorData` - The current sensor data of user.

        -   #### checkInDataGrid

            ```
             abstract Boolean checkInDataGrid(Location rawLocation)
            ```

        -   #### onNetworkStatusChanged

            ```
             abstract Unit onNetworkStatusChanged(Boolean network)
            ```

        -   #### retryMapDownload

            ```
             abstract Unit retryMapDownload()
            ```

        -   #### setRetryMapDownload

            ```
             abstract Unit setRetryMapDownload(Boolean retry)
            ```

        -   #### setAvailableStorageMB

            ```
             abstract Unit setAvailableStorageMB(Double storageSpaceMB)
            ```

        -   #### getStatus

            ```
             abstract TripStatus getStatus(Long navigatorPredictionMillis)
            ```

            Gets the status as an offset in time from the last fixed location. This allows the caller to get predicted statuses in the future along the route if the device is unable to get fixed locations. Poor reception would be one reason.

            This method uses previous fixes to snap the user's location to the route and verify that the user is still on the route. This method also determines if an instruction needs to be called out for the user.

            **Parameters:**

            `navigatorPredictionMillis` - millis for navigation status predictions.

        -   #### setRoute

            ```
             abstract RouteInitInfo setRoute(DirectionsRoute route, Integer legIndex)
            ```

            Sets the route path for the navigator to process. Returns initialized route state if no errors occurred. Otherwise, it returns a invalid route state.

            **Parameters:**

            `route` - DirectionsRoute to follow.

            `legIndex` - Which leg to follow

        -   #### updateAnnotations

            ```
             abstract Boolean updateAnnotations(String legAnnotationJson, Integer routeIndex, Integer legIndex, Integer geometryStartIndex, ArrayList<String> fasterAlternates, NavigatorCallback cb)
            ```

            Updates annotations so that subsequent calls to getStatus will reflect the most current annotations for the route.

            **Parameters:**

            `legAnnotationJson` - A string containing the json/pbf annotations

            `routeIndex` - Which route to apply the annotation update to

            `legIndex` - Which leg to apply the annotation update to

        -   #### getBannerInstruction

            ```
             abstract BannerInstruction getBannerInstruction(Integer index)
            ```

            Gets the banner at a specific step index in the route. If there is no banner at the specified index method return *null*.

            **Parameters:**

            `index` - Which step you want to get [BannerInstruction](../../../navigator/BannerInstruction.md) for

        -   #### getRouteGeometryWithBuffer

            ```
             abstract String getRouteGeometryWithBuffer(Float gridSize, Short bufferDilation)
            ```

            Gets a polygon around the currently loaded route. The method uses a bitmap approach in which you specify a grid size (pixel size) and a dilation (how many pixels) to expand the initial grid cells that are intersected by the route.

            **Parameters:**

            `gridSize` - the size of the individual grid cells

            `bufferDilation` - the number of pixels to dilate the initial intersection by it can be thought of as controlling the halo thickness around the route

        -   #### updateLegIndex

            ```
             abstract Boolean updateLegIndex(Integer legIndex)
            ```

            Follows a new leg of the already loaded directions. Returns an initialized navigation status if no errors occurred otherwise, it returns an invalid navigation status state.

            **Parameters:**

            `legIndex` - new leg index

        -   #### cacheLastRoute

            ```
             abstract Unit cacheLastRoute()
            ```

            Caches tiles around the last set route

        -   #### unpackTiles

            ```
             abstract Long unpackTiles(String tarPath, String destinationPath)
            ```

            Passes in an input path to the tar file and output path.

            **Parameters:**

            `tarPath` - The path to the packed tiles.

            `destinationPath` - The path to the unpacked files.

        -   #### removeTiles

            ```
             abstract Long removeTiles(String tilePath, Point southwest, Point northeast)
            ```

            Removes tiles wholly within the supplied bounding box. If the tile is not contained completely within the bounding box, it will remain in the cache. After removing files from the cache, any routers should be reconfigured to synchronize their in-memory cache with the disk.

            **Parameters:**

            `tilePath` - The path to the tiles.

            `southwest` - The lower left coord of the bounding box.

            `northeast` - The upper right coord of the bounding box.

        -   #### getHistory

            ```
             abstract String getHistory()
            ```

            Gets the history of state-changing calls to the navigator. This can be used to replay a sequence of events for the purpose of bug fixing.

        -   #### toggleHistory

            ```
             abstract Unit toggleHistory(Boolean isEnabled)
            ```

            Toggles the recording of history on or off. Toggling will reset all history calls [getHistory](./TrimbleMapsNativeNavigator.md#getHistory\(\)) first before toggling to retain a copy.

            **Parameters:**

            `isEnabled` - set this to true to turn on history recording and false to turn it off

        -   #### addHistoryEvent

            ```
             abstract Unit addHistoryEvent(String eventType, String eventJsonProperties)
            ```

            Adds a custom event to the navigator's history. This can be useful to log things that happen during navigation that are specific to your application.

            **Parameters:**

            `eventType` - the event type in the events log for your custom event

            `eventJsonProperties` - the json to attach to the "properties" key of the event

        -   #### getVoiceInstruction

            ```
             abstract VoiceInstruction getVoiceInstruction(Integer index)
            ```

            Gets the voice instruction at a specific step index in the route. If there is no voice instruction at the specified index, *null* is returned.

            **Parameters:**

            `index` - Which step you want to get [VoiceInstruction](../../../navigator/VoiceInstruction.md) for

        -   #### setElectronicHorizonObserver

            ```
             abstract Unit setElectronicHorizonObserver(ElectronicHorizonObserver eHorizonObserver)
            ```

            Sets the Electronic Horizon observer
